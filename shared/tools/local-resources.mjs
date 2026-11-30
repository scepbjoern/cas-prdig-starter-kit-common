import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// Inventar, kein Löschprogramm. Alle Pfade gehören zum gewählten lokalen Gerät.
export function deviceIdentity() {
  let machine;
  if (process.platform === 'win32') {
    const out = execFileSync('reg.exe', ['query','HKLM\\SOFTWARE\\Microsoft\\Cryptography','/v','MachineGuid'], {encoding:'utf8',windowsHide:true});
    machine = out.match(/MachineGuid\s+REG_SZ\s+(\S+)/i)?.[1];
  } else if (process.platform === 'darwin') {
    const out = execFileSync('ioreg',['-rd1','-c','IOPlatformExpertDevice'],{encoding:'utf8'});
    machine = out.match(/"IOPlatformUUID"\s*=\s*"([^"]+)"/)?.[1];
  } else if (fs.existsSync('/etc/machine-id')) machine = fs.readFileSync('/etc/machine-id','utf8').trim();
  if (!machine) throw Error('Gerätekennung nicht ermittelbar; nicht mit einem fremden Register fortfahren.');
  const id = crypto.createHash('sha256').update(process.platform+':'+machine).digest('hex').slice(0,20);
  return {id, label:os.hostname(), platform:process.platform};
}
function noLinks(p) {
  let current=path.resolve(p);
  while (true) {
    try { if (fs.lstatSync(current).isSymbolicLink()) throw Error('Verknüpfung im Registerpfad: '+current); }
    catch (e) { if(e.code!=='ENOENT') throw e; }
    const parent=path.dirname(current); if(parent===current) break; current=parent;
  }
}
function git(root,...args) { return execFileSync('git',['-C',root,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe'],windowsHide:true}).trim(); }
function location(root,device) {
  if(!path.isAbsolute(root)) throw Error('Projektordner muss absolut sein.');
  noLinks(root); root=fs.realpathSync(root);
  if(root===path.parse(root).root || root===os.homedir()) throw Error('Projektordner ist zu weit gefasst.');
  if(!fs.statSync(root).isDirectory()) throw Error('Projektordner fehlt.');
  if(!/^[a-f0-9]{20}$/.test(device.id)) throw Error('Ungültige Gerätekennung.');
  const dir=path.join(root,'.prdig'),file=path.join(dir,`local-resources.${device.id}.json`);
  noLinks(dir);noLinks(file);
  return {root,dir,file,device};
}
function protectGit(loc) {
  let top;
  try {top=git(loc.root,'rev-parse','--show-toplevel');}
  catch(e) {if(String(e.stderr).includes('not a git repository')) return; throw Error('Git-Abgrenzung nicht prüfbar: '+String(e.stderr));}
  const rel=path.relative(top,loc.dir).split(path.sep).join('/');
  if(git(top,'ls-files','--',rel)) throw Error('Registerablage enthält versionierte Dateien; zuerst gezielt aus Git lösen.');
  const exclude=git(top,'rev-parse','--path-format=absolute','--git-path','info/exclude');
  noLinks(exclude);const rule='/'+rel+'/';
  const old=fs.existsSync(exclude)?fs.readFileSync(exclude,'utf8'):'';
  if(!old.split(/\r?\n/).includes(rule)){fs.mkdirSync(path.dirname(exclude),{recursive:true});fs.appendFileSync(exclude,'\n'+rule+'\n');}
  git(top,'check-ignore','--',path.relative(top,loc.file));
}
function read(loc) {
  if(!fs.existsSync(loc.file)) return {schemaVersion:1,device:loc.device,projectRoot:loc.root,resources:[]};
  const data=JSON.parse(fs.readFileSync(loc.file,'utf8'));
  if(data.schemaVersion!==1 || data.device?.id!==loc.device.id || data.projectRoot!==loc.root || !Array.isArray(data.resources))
    throw Error('Register gehört nicht zu diesem Gerät/Projekt oder hat unbekanntes Format.');
  return data;
}
const kinds=['directory','file','repository','worktree','container','volume','installation','setting'];
function validate(entry,root) {
  if(!entry || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(entry.id??'')) throw Error('Stabile Ressourcen-ID fehlt.');
  if(!kinds.includes(entry.kind) || !['created','existing','modified'].includes(entry.origin) || typeof entry.exclusive!=='boolean') throw Error('Typ, Herkunft oder Exklusivität fehlt.');
  for(const field of ['purpose','owner','retention']) if(typeof entry[field]!=='string'||!entry[field].trim()) throw Error(field+' fehlt.');
  if(!['active','retained','removed'].includes(entry.status)) throw Error('Status fehlt.');
  if(['directory','file','repository','worktree'].includes(entry.kind)) {
    if(typeof entry.path!=='string'||!path.isAbsolute(entry.path)) throw Error('Absoluter Ressourcenpfad fehlt.');
    entry.path=path.resolve(entry.path); noLinks(entry.path);
    const rel=path.relative(entry.path,root);
    if(entry.path===root || entry.path===path.parse(entry.path).root || entry.path===os.homedir() || (rel && !rel.startsWith('..')&&!path.isAbsolute(rel))) throw Error('Ressource darf Projekt/Benutzerordner nicht umschliessen.');
    if(entry.path===path.join(root,'.prdig')||entry.path.startsWith(path.join(root,'.prdig')+path.sep)) throw Error('Register nicht als Löschressource eintragen.');
  } else if(typeof entry.resourceId!=='string'||!entry.resourceId.trim()) throw Error('Ressourcenkennung fehlt.');
  if(entry.kind==='setting' && (typeof entry.previousState!=='string'||typeof entry.restoreInstructions!=='string')) throw Error('Änderung braucht vorherigen Zustand und Wiederherstellungsweg.');
  return entry;
}
export async function updateRegistry(root,entry,{device=deviceIdentity()}={}) {
  const loc=location(root,device);fs.mkdirSync(loc.dir,{recursive:true});
  const lock=loc.file+'.lock';noLinks(lock);let fd;
  for(let i=0;i<100;i++) {
    try {fd=fs.openSync(lock,'wx');break;}
    catch(e){if(e.code!=='EEXIST') throw e; await new Promise(resolve=>setTimeout(resolve,50));}
  }
  if(fd===undefined) throw Error('Register belegt; erneut versuchen. Verwaiste Sperre erst nach Prüfung entfernen.');
  const tmp=loc.file+'.'+crypto.randomUUID()+'.tmp';
  try {
    protectGit(loc); const data=read(loc);
    if(entry){const clean=validate(structuredClone(entry),loc.root);const index=data.resources.findIndex(x=>x.id===clean.id);
      if(index>=0){const prior=data.resources[index];if(prior.kind!==clean.kind||prior.path!==clean.path||prior.resourceId!==clean.resourceId) throw Error('Ressourcen-ID darf nicht auf ein anderes Ziel umgebogen werden.');}
      clean.updatedAt=new Date().toISOString();if(index<0)data.resources.push(clean);else data.resources[index]=clean;
    }
    data.updatedAt=new Date().toISOString();fs.writeFileSync(tmp,JSON.stringify(data,null,2)+'\n',{flag:'wx'});fs.renameSync(tmp,loc.file);
    return {file:loc.file,...data};
  } finally {if(fs.existsSync(tmp))fs.unlinkSync(tmp);fs.closeSync(fd);fs.unlinkSync(lock);}
}
export function listRegistry(root,{device=deviceIdentity()}={}) {const loc=location(root,device);return {file:loc.file,...read(loc)};}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const [command,root,input]=process.argv.slice(2);let result;
    if(command==='device') result=deviceIdentity();
    else if(command==='list') result=listRegistry(root);
    else if(command==='init') result=await updateRegistry(root);
    else if(command==='upsert'&&input) result=await updateRegistry(root,JSON.parse(fs.readFileSync(input,'utf8')));
    else throw Error('Aufruf: local-resources.mjs device | init <Projektordner> | list <Projektordner> | upsert <Projektordner> <Eintrag.json>');
    console.log(JSON.stringify(result,null,2));
  } catch(e) {console.error(e.message);process.exitCode=1;}
}
