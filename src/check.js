// 公開前の簡易チェック: 全単元の描画、問題データの形式、図のはみ出しを確認する
// 使い方: node src/check.js（ビルド後に実行）
const fs=require('fs'),vm=require('vm');
const path=require('path');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const sm=h.match(/<script type="application\/json" id="sample-mock">([\s\S]*?)<\/script>/)[1];
const scripts=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const els={};const mk=()=>({innerHTML:'',textContent:'',style:{},classList:{toggle(){}},dataset:{}});
const ctx={console,setTimeout,clearTimeout,setInterval,clearInterval,Math,JSON,Date,Number,String,Array,Object,Promise,RegExp,Set,Error,
 document:{getElementById:id=>({textContent:sm}),querySelector:s=>els[s]||(els[s]=mk()),querySelectorAll:()=>[],addEventListener(){}},
 window:{addEventListener(){},scrollTo(){}},navigator:{onLine:true},location:{hash:''},localStorage:{getItem(){return null},setItem(){}},__FIGCHK:true,__WARN:[]};
ctx.globalThis=ctx;vm.createContext(ctx);
scripts.forEach((s,i)=>{try{vm.runInContext(s,ctx,{filename:'script'+i});}catch(e){console.log('SCRIPT ERROR',i,e.message);}});
vm.runInContext('globalThis.T={UNITS,ALLQ,QMAP,vUnit,vHome,vPractice,vTerms,vMock,vQuiz,ACT,V:()=>V};',ctx);
const T=ctx.T;let svgs=[],total=0;
T.UNITS.forEach(u=>{const html=T.vUnit(u);const n=(u.secs||[]).length;const qs=u.qs.length;
  const txt=html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'');total+=txt.length;
  const sv=html.match(/<svg[\s\S]*?<\/svg>/g)||[];svgs.push(...sv.map(s=>[u.id,s]));
  console.log(u.id,'secs',n,'qs',qs,'figs',sv.length,'chars',txt.length);
  u.qs.forEach(q=>{if(!q.q||!q.ja||!q.ex||q.c.length!==4||!(q.a>=0&&q.a<4))console.log('  BAD Q',q.id);});});
console.log('total qs',T.ALLQ.length,'chars',total);
const dist=[0,0,0,0];T.ALLQ.forEach(id=>dist[T.QMAP[id].q.a]++);console.log('answer dist',dist);
console.log('warnings',ctx.__WARN.length);ctx.__WARN.forEach(w=>console.log('  '+w));
[T.vHome(),T.vPractice(),T.vTerms(),T.vMock()].forEach(x=>{if(!x||x.length<100)console.log('VIEW FAIL');});
T.ACT['quiz-rand']();T.vQuiz(T.V().quiz);
