import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('launcher skips incompatible Node, handles spaces, warns on missing Node',t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'Prism Mac '));
  t.after(()=>fs.rmSync(dir,{force:true,recursive:true}));
  const file=path.join(dir,'启动 Prism.command');
  const script=fs.readFileSync(new URL('../启动 Prism.command',import.meta.url),'utf8');
  fs.writeFileSync(file,script.replace(/candidates=\([\s\S]*?\)\nfor dir/, 'candidates=()\nfor dir'));
  const paths=['legacy','supported'].map((name,index)=>{
    const bin=path.join(dir,name);fs.mkdirSync(bin);
    fs.writeFileSync(path.join(bin,'node'),'#!/bin/sh\nif [ "$1" = --version ]; then echo v'+(index?22:20)+'.2.0; else echo '+name+'; fi\n',{mode:0o755});
    return bin;
  });
  const run=dirs=>execFileSync('/bin/zsh',['-f',file],{env:{PATH:dirs.join(':'),HOME:dir},encoding:'utf8',stdio:'pipe'});
  assert.equal(run(paths).trim(),'supported');
  assert.throws(()=>run(paths.slice(0,1)),/Node.js 22/);
});
