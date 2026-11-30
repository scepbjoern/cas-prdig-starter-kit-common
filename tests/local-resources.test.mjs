import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync,spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {updateRegistry,listRegistry,deviceIdentity} from '../shared/tools/local-resources.mjs';
const device={id:'a'.repeat(20),label:'test',platform:process.platform};
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
function fixture(t){const root=fs.mkdtempSync(path.join(os.tmpdir(),'prdig-resources-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;}
function resource(root,id){return {id,kind:'directory',path:path.join(root,id),purpose:'Probe',owner:'test',origin:'created',exclusive:true,retention:'Testabschluss',status:'active'};}
test('Geteiltes Register erhält parallele Einträge; fremdes Gerät wird abgewiesen',async t=>{
 const root=fixture(t);await Promise.all(Array.from({length:12},(_,i)=>updateRegistry(root,resource(root,'probe'+i),{device})));
 const data=listRegistry(root,{device});assert.equal(data.resources.length,12);
 const foreign={...data,device:{...device,id:'b'.repeat(20)}};fs.writeFileSync(data.file,JSON.stringify(foreign));
 await assert.rejects(updateRegistry(root,resource(root,'more'),{device}),/nicht zu diesem Gerät/);
 assert.deepEqual(JSON.parse(fs.readFileSync(data.file)).device,foreign.device);
});
test('List ist lesend; vorhandene Daten und sichere Zuordnung bleiben erhalten',async t=>{
 const root=fixture(t);assert.equal(listRegistry(root,{device}).resources.length,0);assert.equal(fs.existsSync(path.join(root,'.prdig')),false);
 const file=path.join(root,'keep.txt');fs.writeFileSync(file,'Eigene Arbeit');
 await updateRegistry(root,resource(root,'probe'),{device});
 await assert.rejects(updateRegistry(root,{...resource(root,'probe'),path:path.join(root,'other')},{device}),/umgebogen/);
 assert.equal(fs.readFileSync(file,'utf8'),'Eigene Arbeit');assert.equal(listRegistry(root,{device}).resources.length,1);
 await assert.rejects(updateRegistry(root,{...resource(root,'bad'),path:root},{device}),/umschliessen/);
});
test('Register bleibt unversioniert auch innerhalb eines Git-Repositories',async t=>{
 const root=fixture(t);git(root,'init');await updateRegistry(root,resource(root,'probe'),{device});
 assert.equal(git(root,'status','--porcelain'), '');
 const file=listRegistry(root,{device}).file;git(root,'add','-f',path.relative(root,file));
 const before=fs.readFileSync(file);await assert.rejects(updateRegistry(root,resource(root,'more'),{device}),/versionierte/);
 assert.deepEqual(fs.readFileSync(file),before);
});
test('Symlink/Junction zum Register oder Ressourcenziel wird nicht verfolgt',async t=>{
 const root=fixture(t),outside=fixture(t);fs.symlinkSync(outside,path.join(root,'.prdig'),process.platform==='win32'?'junction':'dir');
 await assert.rejects(updateRegistry(root,resource(root,'probe'),{device}),/Verknüpfung/);assert.equal(fs.readdirSync(outside).length,0);
 fs.unlinkSync(path.join(root,'.prdig'));fs.symlinkSync(outside,path.join(root,'linked'),process.platform==='win32'?'junction':'dir');
 await assert.rejects(updateRegistry(root,resource(root,'linked'),{device}),/Verknüpfung/);
});
test('Systemänderung braucht vorherigen Zustand und Rückweg, keine automatische Aktion',async t=>{
 const root=fixture(t);const entry={...resource(root,'firewall'),kind:'setting',resourceId:'rule-id'};delete entry.path;
 await assert.rejects(updateRegistry(root,entry,{device}),/vorherigen Zustand/);
 await updateRegistry(root,{...entry,origin:'modified',previousState:'enabled',restoreInstructions:'Erst aktuelle Regel prüfen'},{device});
 assert.equal(listRegistry(root,{device}).resources[0].previousState,'enabled');
});
test('Unabhängige Prozesse ergänzen dasselbe reale Geräteregister ohne Verlust',async t=>{
 const root=fixture(t);const helper=fileURLToPath(new URL('../shared/tools/local-resources.mjs',import.meta.url));
 deviceIdentity();
 const jobs=Array.from({length:5},(_,i)=>{const input=path.join(root,`input-${i}.json`);fs.writeFileSync(input,JSON.stringify(resource(root,`job-${i}`)));
 return new Promise((resolve,reject)=>{const proc=spawn(process.execPath,[helper,'upsert',root,input],{windowsHide:true});let err='';proc.stdout.resume();proc.stderr.on('data',b=>err+=b);proc.on('error',reject);proc.on('exit',code=>code===0?resolve():reject(Error(err)));});});
 await Promise.all(jobs);assert.equal(listRegistry(root).resources.length,5);
});
