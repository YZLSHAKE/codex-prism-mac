// GPL-3.0-only · macOS window lifecycle
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {watch,WINDOW_STATUS} from '../src/daemon/daemon.mjs';
import {readConfig} from '../src/config/store.mjs';
import {compileRuntimeBundle,UPDATE_ACCESS} from '../src/runtime/bundle-compiler.mjs';

const tick=()=>new Promise(resolve=>setImmediate(resolve));
function harness(t) {
  const home=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'prism-'));
  const stop=new AbortController();
  t.mock.timers.enable({apis:['Date','setTimeout'],now:1000});
  const windows=[], version=compileRuntimeBundle(readConfig(home)).version;
  const pipe={
    pages:['main','detached'],outages:0,ready:0,
    async targets() {
      if(this.outages>0){ this.outages--; throw Error('Target.getTargets 超时'); }
      return this.pages.map(id=>({targetId:id,type:'page',url:'app://-/'+(id==='main'?'index':'detached-window')+'.html'}));
    },
    async attach(id,handle) {
      const session={
        id,handle,closed:false,states:0,live:'',
        async prepare(){},async bind(){},
        close(){this.closed=true;},
        async evaluate(code){
          if(code===WINDOW_STATUS)return this.live;
          if(code.startsWith('window.__codexPrismUpdateState?.(')) { this.update=JSON.parse(code.slice(code.indexOf('(')+1,code.lastIndexOf(',')));return; }
          if(code.includes('const VERSION =')) { this.live=version;return; }
          if(code.startsWith('window.__codexPrismApplyHostState')) { this.states++;return true; }
          throw Error('Unexpected evaluation');
        }
      };
      windows.push(session);
      return session;
    }
  };
  const done=watch(pipe,home,()=>pipe.ready++,stop.signal);
  t.after(async()=>{stop.abort();await done;fs.rmSync(home,{recursive:true,force:true});});
  return {home,windows,pipe,stop,done,async advance(ms){t.mock.timers.tick(ms);await tick();}};
}
test('three target timeouts release sessions, back off, then recover once',async t=>{
 const {windows,pipe,advance}=harness(t);
 await tick();assert.equal(pipe.ready,1);
 pipe.outages=3;
 await advance(2500);await advance(1000);await advance(2000);
 assert(windows.every(w=>w.closed));
 await advance(3999);assert.equal(windows.length,2);
 await advance(1);assert.equal(windows.length,4);
 assert(windows.slice(2).every(w=>w.states===1));assert.equal(pipe.ready,1);
});
test('simulated sleep, wake, reload and auxiliary window closure',async t=>{
 const {windows,pipe,advance}=harness(t);
 await tick();
 t.mock.timers.setTime(100000);await advance(2500);
 assert.equal(windows.length,4);assert(windows[0].closed);
 windows[2].live='';pipe.pages=['main'];await advance(2500);
 assert(windows[3].closed);assert.equal(windows[2].states,2);
});
test('settings sync across windows; invalid and retired senders ignored',async t=>{
 const {home,windows,pipe,advance}=harness(t);
 await tick();const [main,aux]=windows;
 const patch=(w,patch)=>w.handle(JSON.stringify({type:'patchConfig',patch}));
 patch(aux,{accent:'mono'});await tick();
 assert.equal(readConfig(home).accent,'mono');assert.equal(main.states,2);
 patch(main,{accent:'amber',wallpaper:[]});
 patch(main,{accent:'amber',unexpected:true});
 pipe.pages=['main'];await advance(2500);
 patch(aux,{accent:'amber'});assert.equal(readConfig(home).accent,'mono');
});
test('abort during launch stops retries and releases sessions',async t=>{
 const {pipe,stop,done,windows}=harness(t);
 pipe.pages=[];await tick();stop.abort();await done;
 assert(windows.every(w=>w.closed));
});
test('auxiliary window can reopen after a failed connection',async t=>{
 const {windows,pipe,advance}=harness(t);
 await tick();
 windows[1].closed=true;
 const attach=pipe.attach;
 pipe.attach=async()=>{throw Error('window changed');};
 await advance(2500);
 pipe.attach=attach;
 await advance(2500);
 assert.equal(windows.length,3);
 assert.equal(windows[2].id,'detached');
 assert.equal(windows[2].states,1);
 assert.equal(windows[0].closed,false);
});
test('Mac update bridge ignores invalid senders, only calls the Mac feed and shares status',async t=>{
  const calls=[];
  t.mock.method(globalThis,'fetch',async url=>{calls.push(url);return new Response(null,{status:404});});
  const {windows,advance,pipe}=harness(t);
  await tick();
  const [main,aux]=windows;
  const check=(w,props)=>w.handle(JSON.stringify({type:'uiUpdate',access:UPDATE_ACCESS,action:'check',...props}));
  check(main,{access:'wrong'});
  check(aux,{url:'https://invalid.example'});
  assert.deepEqual(calls,[]);
  check(main);
  await tick();
  assert.deepEqual(calls,['https://api.github.com/repos/YZLSHAKE/codex-prism-mac/releases/latest']);
  assert.equal(main.update.phase,'unpublished');
  assert.deepEqual(aux.update,main.update);
  pipe.pages=['main'];await advance(2500);
  check(aux);assert.equal(calls.length,1);
});
