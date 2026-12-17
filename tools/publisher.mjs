// Mac adaptation of the upstream offline publisher · GPL-3.0-only · 2026-12-17
import {createPublicKey} from 'node:crypto';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {UI_PARTS,BASE_VERSION,compileRuntimeBundle} from '../src/runtime/bundle-compiler.mjs';
import {ASSET,digest,payloadFor,verifyPackage} from '../src/updates/release.mjs';

function keychain(action,input) {
  const helper=fileURLToPath(new URL('Publisher.swift',import.meta.url));
  return execFileSync('/usr/bin/xcrun',['swift',helper,action],{input,encoding:'utf8',timeout:60000}).trim();
}
const pin=new URL('../src/updates/publisher.pub',import.meta.url);
if(process.argv[2]==='init'){
  if(fs.existsSync(pin))throw Error('Refusing to replace an existing publisher');
  const raw=Buffer.from(keychain('init'),'base64');
  if(raw.length!==65 || raw[0]!==4) throw Error('Invalid P-256 key');
  const jwk={kty:'EC',crv:'P-256',x:raw.subarray(1,33).toString('base64url'),y:raw.subarray(33).toString('base64url')};
  const pem=createPublicKey({key:jwk,format:'jwk'}).export({format:'pem',type:'spki'});
  fs.writeFileSync(pin,pem,{flag:'wx'});
  console.log('Publisher',digest(pem));
}else if(process.argv[2]==='pack'){
  const files=Object.fromEntries(UI_PARTS.map(name=>[name,fs.readFileSync(new URL('../src/runtime/'+name,import.meta.url),'utf8')]));
  const payload=payloadFor(BASE_VERSION,files);
  const raw=JSON.stringify({payload,signature:keychain('sign',payload)});
  compileRuntimeBundle(undefined,verifyPackage(raw,BASE_VERSION));
  const dest=new URL('../outputs/v'+BASE_VERSION+'/',import.meta.url);
  fs.mkdirSync(dest,{recursive:true});
  fs.writeFileSync(new URL(ASSET,dest),raw,{flag:'wx'});
  console.log('Verified locally',BASE_VERSION,ASSET,digest(raw));
}else throw Error('Expected init or pack');
