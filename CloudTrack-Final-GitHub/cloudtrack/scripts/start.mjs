import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
process.chdir(root);
if(!existsSync('server/.env')) {console.error('Create server/.env from server/.env.example and set MONGODB_URI first.');process.exit(1);}
if(!existsSync('server/node_modules/express')||!existsSync('client/node_modules/vite')){console.error('Run npm run setup first.');process.exit(1);}
const children=[];let stopping=false;
function stop(code=0){if(stopping)return;stopping=true;for(const child of children)child.kill();process.exitCode=code;}
function launch(args,cwd){const child=spawn(process.execPath,args,{cwd,stdio:'inherit'});children.push(child);child.on('error',e=>{console.error(e.message);stop(1);});child.on('exit',code=>stop(code??1));}
launch(['index.js'],'server');
launch(['node_modules/vite/bin/vite.js','--host','localhost','--strictPort'],'client');
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
