import {PassThrough} from 'node:stream';
import {EventEmitter} from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';
import {connect} from '../src/cdp/pipe.mjs';
function fixture(){
 const child=new EventEmitter(), input=new PassThrough(), output=new PassThrough();
 child.stdio=[null,null,null,input,output];
 const pipe=connect(child);
 const sent=[];
 input.on('data',b=>sent.push(JSON.parse(b.toString().slice(0,-1))));
 const answer=(id,result)=>output.write(JSON.stringify({id,result})+'\0');
 return {pipe,child,sent,output,answer};
}
test('split UTF8 frames and concurrent out of order replies',async()=>{
 const {pipe,output,answer}=fixture();
 const a=pipe.targets(), b=pipe.targets();
 answer(2,{targetInfos:['B']});
 const buf=Buffer.from(JSON.stringify({id:1,result:{targetInfos:['棱镜']}})+'\0');
 for(const c of buf)output.write(Buffer.from([c]));
 assert.deepEqual(await Promise.all([a,b]),[['棱镜'],['B']]);
});
test('pending request rejected when child exits',async()=>{
 const {pipe,child}=fixture();
 const a=pipe.targets();child.emit('exit',0);
 await assert.rejects(a,/关闭/);assert.equal(pipe.closed,true);
});
test('timeout followed by recovery and ignored late reply',async()=>{
 const f=fixture();
 const {session}=await prepared(f);
 const {answer}=f;
 await assert.rejects(session.evaluate('1',{timeoutMs:20}),/超时/);
 answer(5,{result:{value:'stale'}});
 const b=session.evaluate('2');answer(6,{result:{value:2}});
 assert.equal(await b,2);
});
test('detach arrives before pending attach promise settles',async()=>{
 const {pipe,answer,output}=fixture();
 const a=pipe.attach('A',()=>{});answer(1,{sessionId:'A'});
 const b=pipe.attach('B',()=>{});answer(2,{sessionId:'B'});
 output.write(JSON.stringify({method:'Target.detachedFromTarget',params:{sessionId:'A'}})+'\0');
 assert.equal((await a).closed,true);assert.equal((await b).closed,false);
});
test('detach after both sessions established',async()=>{
 const {pipe,answer,output}=fixture();
 const a=pipe.attach('A',()=>{});answer(1,{sessionId:'A'});
 const b=pipe.attach('B',()=>{});answer(2,{sessionId:'B'});
 await Promise.all([a,b]);
 output.write(JSON.stringify({method:'Target.detachedFromTarget',params:{sessionId:'A'}})+'\0');
 assert.equal((await a).closed,true);assert.equal((await b).closed,false);
});
test('attach response and immediate detach in same input chunk',async()=>{
 const {pipe,output}=fixture();
 const a=pipe.attach('A',()=>{});
 output.write([JSON.stringify({id:1,result:{sessionId:'A'}}),JSON.stringify({method:'Target.detachedFromTarget',params:{sessionId:'A'}}),''].join('\0'));
 assert.equal((await a).closed,true);
});
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function prepared({pipe,answer},received=[]) {
 const connected=pipe.attach('A',msg=>received.push(msg));
 answer(1,{sessionId:'A'});
 const session=await connected;
 const init=session.prepare();
 answer(2,{});await tick();
 answer(3,{frameTree:{frame:{id:'root',url:'app://-/index.html'}}});await tick();
 answer(4,{executionContextId:41});
 await init;
 return {session,received};
}
test('isolated main frame only, stale messages rejected after navigation',async()=>{
 const f=fixture(),{session,received}=await prepared(f);
 assert.equal(f.sent[3].method,'Page.createIsolatedWorld');
 assert.equal(f.sent[3].params.frameId,'root');
 const setup=session.bind();
 assert.equal(f.sent[4].params.executionContextId,41);
 f.answer(5,{});await setup;
 const deliver=(executionContextId,sessionId='A')=>f.output.write(JSON.stringify({sessionId,
   method:'Runtime.bindingCalled',params:{name:'__codexPrismHostCall',executionContextId,payload:'ok'}})+'\0');
 deliver(1);deliver(41,'B');deliver(41);
 assert.deepEqual(received,['ok']);

 const live=session.evaluate('1');
 assert.equal(f.sent[5].params.contextId,41);f.answer(6,{result:{value:1}});await live;
 f.output.write(JSON.stringify({sessionId:'A',method:'Page.frameNavigated',params:{frame:{id:'root'}}})+'\0');
 deliver(41);
 assert.deepEqual(received,['ok']);

 assert(session.closed);
 await assert.rejects(session.evaluate('1'),/关闭/);
 f.pipe.close();
});
test('no binding before verifying app URL and main frame',async()=>{
 for(const frame of [{id:'root',url:'https://example.invalid/'},{id:'sub',parentId:'root',url:'app://-/index.html'},
    {id:'root',url:'app://-/index.html?initialRoute=/avatar-overlay'}]){
   const {pipe,answer,sent}=fixture();
   const init=pipe.attach('A',()=>{});answer(1,{sessionId:'A'});
   const session=await init;
   await assert.rejects(session.bind(),/未验证/);
   const prep=session.prepare();
   answer(2,{});await tick();answer(3,{frameTree:{frame}});
   await assert.rejects(prep,/不匹配/);
   assert.equal(sent.length,3);
 }
});
