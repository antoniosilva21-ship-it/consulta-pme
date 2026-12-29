import {readFileSync,readdirSync} from 'node:fs';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
 if(m[1].includes('application/json')) JSON.parse(m[2]); else if(m[2].trim())new Script(m[2]);
}
new Script(readFileSync(new URL('../sw.js',import.meta.url),'utf8'));
let all=0;const dir=new URL('../geo/',import.meta.url);const files=readdirSync(dir).filter(x=>/^\d{2}\.json$/.test(x));assert.equal(files.length,27);
for(const name of files){const g=JSON.parse(readFileSync(new URL(name,dir),'utf8'));for(const [k,v] of Object.entries(g)){assert.equal(k.slice(0,2),name.slice(0,2));for(const ring of v.split(';').filter(Boolean)){const a=ring.split(',').map(Number);assert.equal(a.length%2,0);assert(a.every(Number.isFinite))}all++}}
assert.equal(all,5570);
const d=JSON.parse(html.match(/<script type="application\/json" id="dados">([\s\S]*?)<\/script>/)[1]);assert.equal(Object.keys(d.M).length,5571);assert(d.AG.BR);
console.log('Sintaxe, snapshot e 5.570 geometrias: OK');
