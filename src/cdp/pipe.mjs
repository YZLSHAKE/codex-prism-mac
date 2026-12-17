// macOS private pipe · GPL-3.0-only · 2026-12-17
import {randomUUID} from 'node:crypto';
import {isEligibleCodexTarget} from './target-filter.mjs';

export const HOST_BINDING_NAME = '__codexPrismHostCall';

export function connect(child) {
  const [, , , input, output] = child.stdio;
  const calls = new Map(), sessions = new Map();
  const worldName = 'prism-' + randomUUID();
  let next = 0, tail = '', closed = false;

  function close() {
    closed = true;
    sessions.clear();
    for (const call of calls.values()) call.reject(Error('应用连接已关闭'));
    calls.clear();
  }
  function detach(id, remote = true) {
    if (!sessions.delete(id)) return;
    for (const call of calls.values()) {
      if (call.sessionId === id) call.reject(Error('窗口已关闭'));
    }
    if (remote) send('Target.detachFromTarget',{sessionId:id}).catch(()=>{});
  }
  function receive(msg) {
    const call = calls.get(msg.id);
    if (call) {
      if (msg.error) call.reject(Error(call.method + ' 失败'));
      else call.resolve(msg.result);
      return;
    }
    const p = msg.params;
    if (msg.method === 'Target.detachedFromTarget') return detach(p.sessionId,false);
    const state = sessions.get(msg.sessionId);
    if (!state) return;
    if ((msg.method === 'Page.frameNavigated' && !p.frame.parentId) ||
        (msg.method === 'Page.frameDetached' && p.frameId === state.frameId) ||
        (msg.method === 'Page.navigatedWithinDocument' && p.frameId === state.frameId &&
          !isEligibleCodexTarget({type:'page',targetId:state.targetId,url:p.url}))) {
      detach(msg.sessionId);
    } else if (msg.method === 'Runtime.bindingCalled' && state.bound &&
               p.name === HOST_BINDING_NAME && p.executionContextId === state.contextId &&
               typeof p.payload === 'string' && p.payload.length <= 210000) {
      state.handle(p.payload);
    }
  }
  input.on('error', close);
  output.on('error', close).on('end', close);
  child.once('exit', close);
  output.setEncoding('utf8').on('data', chunk => {
    const frames = (tail + chunk).split('\0');
    tail = frames.pop();
    for (const frame of frames) {
      if (!frame || closed) continue;
      let msg;
      try { msg = JSON.parse(frame); } catch { close(); return; }
      receive(msg);
    }
  });
  function send(method, params = {}, sessionId, timeout = 8000, onResponse) {
    if (closed || (sessionId && !sessions.has(sessionId))) return Promise.reject(Error('应用连接已关闭'));
    const id = ++next;
    return new Promise((resolve,reject) => {
      const timer = setTimeout(() => fail(Error(method + ' 超时')), timeout);
      function finish() { clearTimeout(timer); calls.delete(id); }
      function fail(error) { finish(); reject(error); }
      calls.set(id, {method,sessionId,reject:fail,resolve(result) {
        finish();
        // Register synchronously: the very next frame may detach this session.
        try { onResponse?.(result); resolve(result); } catch (err) { reject(err); }
      }});
      input.write(JSON.stringify({id,method,params,sessionId}) + '\0');
    });
  }
  return {
    close() { close(); input.destroy(); output.destroy(); },
    get closed() { return closed; },
    async targets() { return (await send('Target.getTargets')).targetInfos; },
    async attach(targetId, handle) {
      const state = {targetId,handle,bound:false};
      const {sessionId} = await send('Target.attachToTarget',{targetId,flatten:true},undefined,8000,result=>{
        if (!result?.sessionId) throw Error('窗口连接失败');
        sessions.set(result.sessionId,state);
      });
      const request = (method,params,timeout) => send(method,params,sessionId,timeout);
      return {
        get closed() { return sessions.get(sessionId) !== state; },
        async prepare() {
          await request('Page.enable');
          const {frameTree:{frame}} = await request('Page.getFrameTree');
          if (!frame.id || frame.parentId || !isEligibleCodexTarget({targetId,type:'page',url:frame.url})) {
            throw Error('窗口来源不匹配');
          }
          state.frameId = frame.id;
          const {executionContextId} = await request('Page.createIsolatedWorld',{frameId:frame.id,worldName});
          if (!Number.isSafeInteger(executionContextId) || executionContextId < 1) throw Error('无法创建独立环境');
          state.contextId = executionContextId;
        },
        async bind() {
          if (!state.contextId) throw Error('未验证窗口');
          if (state.bound) return;
          await request('Runtime.addBinding',{name:HOST_BINDING_NAME,executionContextId:state.contextId});
          state.bound = true;
        },
        async evaluate(expression,{awaitPromise=false,timeoutMs}={}) {
          if (!state.contextId) throw Error('未验证窗口');
          const response = await request('Runtime.evaluate',{expression,awaitPromise,returnByValue:true,silent:true,contextId:state.contextId},timeoutMs);
          if (response.exceptionDetails) throw Error('Prism 界面脚本执行失败');
          return response.result.value;
        },
        close() { detach(sessionId); },
      };
    },
  };
}
