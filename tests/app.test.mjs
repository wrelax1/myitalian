// Lightweight DOM harness for app state and event smoke tests, no browser required.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {buildExercises} from '../engine.mjs';
class ClassList{constructor(){this.s=new Set}add(...a){for(const x of a)this.s.add(x)}remove(...a){for(const x of a)this.s.delete(x)}toggle(x,v){if(v===undefined)v=!this.s.has(x);v?this.s.add(x):this.s.delete(x);return v}}
class E{
 constructor(tag='div',id=''){this.tagName=tag;this.id=id;this.children=[];this.listeners={};this.classList=new ClassList;this.dataset={};this.style={};this.value='';this._text='';this.disabled=false;this.hidden=false}
 set textContent(s){this._text=String(s);this.children=[]}
 get textContent(){return this._text+this.children.map(x=>x.textContent||'').join('')}
 get options(){return this.children}
 append(...a){this.children.push(...a)}
 replaceChildren(...a){this._text='';this.children=a}
 addEventListener(e,f){(this.listeners[e]??=[]).push(f)}
 async emit(e,obj={}){for(const f of this.listeners[e]||[])await f({target:this,...obj})}
 setAttribute(k,v){this[k]=v}
 scrollIntoView(){}focus(){}click(){return this.emit('click')}remove(){}
}
test('app initialization, import, correction, stats, lexicon, backup data',async()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'), ids=new Map;
 for(const m of html.matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"[^>]*>/gi)){const e=new E(m[1],m[2]);e.type=m[0].match(/type="([^"]+)"/)?.[1]||'';ids.set(e.id,e)}
 const screens=['practice','lexicon','stats','settings'].map(id=>ids.get(id));
 const navs=screens.map(s=>{let x=new E('button');x.dataset.screen=s.id;return x});
 globalThis.document={getElementById:id=>ids.get(id),querySelectorAll:s=>s==='.screen'?screens:s==='.nav-item'?navs:[],createElement:t=>new E(t),createTextNode:t=>({textContent:String(t)}),body:new E('body')};
 globalThis.Option=class extends E{constructor(text,value){super('option');this.textContent=text;this.value=value}};
 const storage=()=>{const m=new Map;return{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,String(v))}};
 globalThis.localStorage=storage();globalThis.sessionStorage=storage();globalThis.window={addEventListener(){},scrollTo(){}};globalThis.location={protocol:'file:'};
 const rawSetTimeout=globalThis.setTimeout;globalThis.setTimeout=(...a)=>{let t=rawSetTimeout(...a);t.unref();return t};
 await import('../app.mjs');
 const $=id=>ids.get(id); const state=()=>JSON.parse(localStorage.getItem('myitalian.v1'));
 assert.notEqual($('prompt').textContent,'Chargement…');
 const v={words:[{it:'bere',fr:'boire',categories:['Boissons']},{it:'il caffè',fr:'café',categories:['Boissons']}]};
 const g={concepts:[{title:'Oggi',categories:['Adverbes de temps']}]};
 const file=x=>({size:100,text:async()=>JSON.stringify(x)});
 await $('vocabFile').emit('change',{target:{files:[file(v)]}});await $('grammarFile').emit('change',{target:{files:[file(g)]}});
 assert.equal(state().vocab.words.length,2);assert.equal(state().grammar.concepts.length,1);
 const e=buildExercises(state().vocab,state().grammar).find(e=>e.fr===$('prompt').textContent);
 assert.ok(e);$('answer').value=e.it;await $('correctButton').emit('click');
 assert.equal(state().history.length,1);assert.equal(state().history[0].verdict,'correct');
 await $('nextButton').emit('click');$('answer').value='xyz';await $('correctButton').emit('click');
 assert.equal(state().history.length,2);assert.equal(state().history[1].verdict,'review');assert.equal($('totalAccuracy').textContent,'50 %');
 await $('selfCorrect').emit('click');assert.equal(state().history[1].verdict,'correct');assert.equal(state().history[1].selfAssessed,true);
 $('lexSearch').value='caffè';await $('lexSearch').emit('input');assert.match($('lexList').textContent,/il caffè/);assert.doesNotMatch($('lexList').textContent,/bere/);
 globalThis.setTimeout=rawSetTimeout;
});
