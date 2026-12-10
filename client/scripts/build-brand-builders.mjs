import { cpSync, copyFileSync, existsSync, readFileSync } from 'node:fs';
const base=new URL('../',import.meta.url);
const p=(x)=>new URL(x,base);
if(!existsSync(p('dist/index.html'))) throw new Error('Legacy build missing');
copyFileSync(p('dist/index.html'),p('dist/legacy.html'));
cpSync(p('brand-builders/'),p('dist/'),{recursive:true});
if (!readFileSync(p('dist/index.html'),'utf8').includes('index-cWA7auVp.js')) throw new Error('Brand Builders entry missing');
