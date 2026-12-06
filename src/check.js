// 公開前の簡易チェック: 全画面の描画、問題データの形式、図のはみ出し、ゲーム機能の流れを確認する
// 使い方: node src/check.js（ビルド後に実行）
const fs=require('fs'),vm=require('vm'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const sm=h.match(/<script type="application\/json" id="sample-mock">([\s\S]*?)<\/script>/)[1];
const scripts=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const els={};const mk=()=>({innerHTML:'',textContent:'',style:{},classList:{toggle(){},add(){},remove(){}},dataset:{},setAttribute(){},removeAttribute(){}});
const store={};
const ctx={console,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},Math,JSON,Date,Number,String,Array,Object,Promise,RegExp,Set,Map,Error,
 document:{getElementById:id=>id==='sample-mock'?{textContent:sm}:(els[id]||(els[id]=mk())),querySelector:s=>els[s]||(els[s]=mk()),querySelectorAll:()=>[],addEventListener(){},documentElement:mk(),visibilityState:'visible'},
 window:{addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false})},matchMedia:()=>({matches:false}),location:{hash:'',protocol:'file:'},
 localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=String(v);}},navigator:{onLine:true,userAgent:'node'},__FIGCHK:true,__WARN:[]};
ctx.globalThis=ctx;vm.createContext(ctx);
let fail=0;
scripts.forEach((s,i)=>{try{vm.runInContext(s,ctx,{filename:'script'+i});}catch(e){fail++;console.log('SCRIPT ERROR',i,e.message,e.stack.split('\n')[1]);}});
vm.runInContext('globalThis.T={UNITS,ALLQ,QMAP,TERMS,BOSSTBS,vUnit,vHome,vMap,vPractice,vCareer,vMock,vQuiz,vBoss,vBossIntro,vBossResult,ACT,render,validateMock,V:()=>V,P:()=>P};',ctx);
const T=ctx.T;let svgs=[],total=0;
T.UNITS.forEach(u=>{const html=T.vUnit(u);const n=(u.secs||[]).length;
  const txt=html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'');total+=txt.length;
  const sv=html.match(/<svg[\s\S]*?<\/svg>/g)||[];svgs.push(...sv.map(s=>[u.id,s]));
  console.log(String(u.no).padStart(2),u.id,'Area',u.area.padEnd(3),'secs',n,'qs',String(u.qs.length).padStart(2),'figs',String(sv.length).padStart(2),'chars',txt.length,u.t);
  u.qs.forEach(q=>{if(!q.q||!q.ja||!q.ex||q.c.length!==4||!(q.a>=0&&q.a<4)||new Set(q.c).size!==4){fail++;console.log('  BAD Q',q.id);}});});
const ids=T.ALLQ;if(new Set(ids).size!==ids.length){fail++;console.log('DUPLICATE IDS');}
console.log('units',T.UNITS.length,'total qs',ids.length,'terms',T.TERMS.length,'chars',total);
const dist=[0,0,0,0];ids.forEach(id=>dist[T.QMAP[id].q.a]++);console.log('answer dist',dist);
['I','II','III'].forEach(a=>{const L=T.BOSSTBS[a]||[];console.log('boss TBS',a,L.length);L.forEach((t,i)=>{const e=T.validateMock({title:'x',questions:[Object.assign({type:'tbs'},t)]});if(e.length){fail++;console.log('  BAD TBS',a,i,e);}});});
console.log('figure warnings',ctx.__WARN.length);ctx.__WARN.forEach(w=>console.log('  '+w));
// 画面と流れ
try{
  ['home','map','practice','career','mock'].forEach(t=>{ctx.location.hash='#'+t;vm.runInContext('route()',ctx);if(els['#app'].innerHTML.length<200){fail++;console.log('VIEW FAIL',t);}});
  T.ACT.today();let z=T.V().quiz;for(let k=0;k<40&&!z.done;k++){const it=z.items[z.i];if(it.t==='q'){T.ACT['quiz-pick']({i:String(T.QMAP[it.id].q.a)});}else{T.ACT['t-flip']();T.ACT['t-mark']({k:'1'});continue;}T.ACT['quiz-next']();}
  vm.runInContext('render()',ctx);const g=T.P().g;console.log('session: xp',g.xp,'day',JSON.stringify(g.days[Object.keys(g.days)[0]]),'badges',Object.keys(g.badges).join(','));
  T.ACT['boss-intro']({a:'II'});T.ACT['boss-start']({a:'II'});let b=T.V().boss;for(let k=0;k<10;k++){b=T.V().boss;T.ACT['boss-pick']({i:String(T.QMAP[b.ids[b.i]].q.a)});T.ACT['boss-next']();}
  b=T.V().boss;if(b&&b.tbs){b.tbs.items.forEach((it,j)=>{b.tbsAns[j]=it.type==='choice'?it.answer:String(it.answer);});T.ACT['boss-tbs']();}
  console.log('boss result: won',T.V().bres&&T.V().bres.won,'dealt',T.V().bres&&T.V().bres.dealt);vm.runInContext('render()',ctx);
}catch(e){fail++;console.log('FLOW ERROR',e.message,e.stack.split('\n').slice(1,3).join(' | '));}
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(svgs));
console.log(fail?'FAILED '+fail:'OK');
