const fs=require('fs');const d=require('path').join(__dirname,'..','public')+'/';
const html=fs.readFileSync(d+'index.html','utf8');const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
const els={};const mk=()=>({innerHTML:'',textContent:'',style:{setProperty(){}},classList:{add(){},remove(){}},addEventListener(){},scrollIntoView(){},value:'',offsetWidth:0,clientWidth:400,clientHeight:500,getContext(){return new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:10}):(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):()=>{}})}});
global.document={getElementById:id=>els[id]||(els[id]=mk()),addEventListener(){},querySelectorAll(){return[]},createElement(){return mk()}};
global.window={addEventListener(){}};global.location={hash:'',protocol:'file:',hostname:''};global.localStorage={getItem(){return null},setItem(){}};global.requestAnimationFrame=()=>{};global.matchMedia=undefined;
global.window.NEWBOOKS=1;eval(fs.readFileSync(d+'books.js','utf8')+fs.readFileSync(d+'diagrams.js','utf8')+fs.readFileSync(d+'books2.js','utf8')+fs.readFileSync(d+'books3.js','utf8')+fs.readFileSync(d+'trends.js','utf8')+';window.NEWBOOKS=NEWBOOKS;window.TRENDS=TRENDS;'+js+`;
console.log('books',BOOKS.length,'full',BOOKS.filter(b=>b.full).length,'deck',DECK.length);
BOOKS.forEach(b=>{b.tr.forEach(t=>{if(!TROPES[t])throw 'trope '+b.id+t});if(b.full&&!STAGE[b.id])throw 'stage '+b.id;});
Object.keys(RECS).forEach(k=>RECS[k].forEach(r=>{if(!byId[r[0]])throw 'rec '+k+' '+r[0]}));
var ids={};BOOKS.forEach(b=>{if(ids[b.id])throw 'dup '+b.id;ids[b.id]=1});
BOOKS.filter(b=>b.full).forEach(b=>{state.current=b.id;renderBrief();});console.log('ok')`);
// Extra checks: every file is plain ASCII with no em dashes.
['index.html','books.js','books2.js','books3.js','diagrams.js','trends.js'].forEach(function(f){
  var t=fs.readFileSync(d+f,'utf8');
  for(var i=0;i<t.length;i++){ if(t.charCodeAt(i)>127){ throw new Error(f+' has a non-ASCII character near: '+t.slice(Math.max(0,i-30),i+10)); } }
});
console.log('ascii ok');
