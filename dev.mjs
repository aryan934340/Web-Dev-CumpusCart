import {spawn} from 'node:child_process';
const cmd=process.platform==='win32'?'npm.cmd':'npm';
const children=['server','client'].map(p=>spawn(cmd,['run','dev','--prefix',p],{stdio:'inherit',shell:process.platform==='win32'}));
let stopping=false;function stop(){if(stopping)return;stopping=true;children.forEach(c=>c.kill());}children.forEach(c=>c.on('exit',stop));process.on('SIGINT',stop);process.on('SIGTERM',stop);
