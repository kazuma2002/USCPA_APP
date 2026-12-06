/* ============ 単元の並び順 ============ */
const ORDER=['u01','u02','u03','u04','u21','u05','u06','u07','u19','u20','u08','u09','u10','u11','u12','u22','u13','u14','u15','u16','u17','u18','u23','u24'];
UNITS.sort((a,b)=>{const x=ORDER.indexOf(a.id),y=ORDER.indexOf(b.id);return (x<0?99:x)-(y<0?99:y);});

/* ============ 状態 ============ */
const QMAP={}, ALLQ=[], TERMS=[];
UNITS.forEach((u,ui)=>{u.no=ui+1;_qid(u);u.qs.forEach(q=>{QMAP[q.id]={q,u};ALLQ.push(q.id);});u.terms.forEach(t=>TERMS.push({en:t[0],ja:t[1],u}));});
const SAMPLE=JSON.parse(document.getElementById('sample-mock').textContent);
const LS='far-gakushucho-v1';
const PDEF=()=>({lessons:{},q:{},cards:{},results:{},del:{},ts:0});
let P=PDEF();
let MOCKS={};
let V={tab:'home',unit:null,quiz:null,run:null,result:null,imp:null,ask:null,bk:null,mapArea:null,bossIntro:null,boss:null,bres:null};
const cloud=null;
function pushProgress(){} function pushMock(){} function dropMock(){}

function loadLocal(){try{const r=JSON.parse(localStorage.getItem(LS)||'null');if(r){P=Object.assign(PDEF(),r.P||{});MOCKS=r.M||{};}}catch(e){}}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify({P:P,M:MOCKS}));}catch(e){}}
function touch(){P.ts=Date.now();saveLocal();}

/* ============ 日付（深夜3時で日付が変わる） ============ */
const CUT_H=3;
const keyOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayKey=t=>keyOf(new Date((t||Date.now())-CUT_H*3600e3));
const keyDate=k=>{const a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]);};
const addDays=(k,n)=>{const d=keyDate(k);d.setDate(d.getDate()+n);return keyOf(d);};
const dayDiff=(a,b)=>Math.round((keyDate(b)-keyDate(a))/864e5);
const weekStart=k=>{const d=keyDate(k);d.setDate(d.getDate()-((d.getDay()+6)%7));return keyOf(d);};

/* ============ ゲームの状態 ============ */
const RANKS=[['Staff',0],['Senior',1000],['Manager',4000],['Director',10000],['Partner',20000]];
const IVL=[1,1,3,7,14,30];
const AREA_BOSS={I:'財務諸表の門番',II:'貸借対照表の番人',III:'取引の審判者'};
function gdef(){return {v:1,xp:0,goal:10,mode:'daily',wdays:5,freezes:1,frzWeek:'',days:{},srs:{},tsrs:{},badges:{},boss:{},lessonXP:{},exam:'',sound:true,vib:true,theme:'dark',maxCombo:0,best:0,stats:{ans:0,ok:0,mocks:0,mock75:0,early:0},migrated:false};}
function ensureG(){const d=gdef();P.g=Object.assign(d,P.g||{});P.g.stats=Object.assign(gdef().stats,P.g.stats||{});
  const g=P.g,t=dayKey();
  if(!g.migrated){let xp=0;
    Object.keys(P.q).forEach(id=>{const r=P.q[id];g.srs[id]={b:r.last?1:0,d:t};xp+=(r.ok||0)*10+((r.n||0)-(r.ok||0))*2;g.stats.ans+=r.n||0;g.stats.ok+=r.ok||0;});
    Object.keys(P.cards).forEach(en=>{g.tsrs[en]={b:1,d:addDays(t,1)};});
    Object.keys(P.lessons).forEach(id=>{g.lessonXP[id]=1;xp+=30;});
    g.xp+=xp;g.migrated=true;}
}
const dayRec=k=>{const g=P.g;return g.days[k]||(g.days[k]={n:0,ok:0,xp:0,done:false});};
const okDay=k=>{const d=P.g.days[k];return !!(d&&(d.done||d.frz));};
function rankOf(xp){let i=0;RANKS.forEach((r,k)=>{if(xp>=r[1])i=k;});return {i,name:RANKS[i][0],next:RANKS[i+1]||null,cur:RANKS[i][1],lv:Math.floor(xp/500)+1};}
function weekCount(ws){let c=0;for(let i=0;i<7;i++)if(okDay(addDays(ws,i)))c++;return c;}
function streakNow(){const g=P.g,t=dayKey();
  if(g.mode==='weekly'){let ws=weekStart(t),c=0;if(weekCount(ws)<g.wdays)ws=addDays(ws,-7);while(weekCount(ws)>=g.wdays){c++;ws=addDays(ws,-7);}return c;}
  let k=okDay(t)?t:addDays(t,-1),c=0;while(okDay(k)){c++;k=addDays(k,-1);}return c;}
function bestStreak(){const ks=Object.keys(P.g.days).filter(okDay).sort();let best=0,run=0,prev=null;ks.forEach(k=>{run=(prev&&dayDiff(prev,k)===1)?run+1:1;best=Math.max(best,run);prev=k;});return best;}
function applyFreezes(){const g=P.g;if(g.mode!=='daily')return;const t=dayKey();const ks=Object.keys(g.days).filter(okDay).sort();if(!ks.length)return;
  const last=ks[ks.length-1];const gap=dayDiff(last,t)-1;
  if(gap>0&&gap<=g.freezes){for(let i=1;i<=gap;i++){const k=addDays(last,i);g.days[k]=Object.assign(g.days[k]||{n:0,ok:0,xp:0,done:false},{frz:true});}g.freezes-=gap;touch();toast('お休み券を'+gap+'枚使い、連続記録を守った');}}
function unitStars(u){if(!u.qs.length)return 0;let s=0;u.qs.forEach(q=>{const r=P.g.srs[q.id];s+=r?r.b:0;});return Math.round(s/u.qs.length);}
function readiness(){let s=0;ALLQ.forEach(id=>{const r=P.g.srs[id];s+=r?Math.min(r.b,3)/3:0;});return Math.round(100*s/ALLQ.length);}
function coverage(){return Math.round(100*ALLQ.filter(id=>P.q[id]).length/ALLQ.length);}
const dueIds=()=>{const t=dayKey(),g=P.g;return ALLQ.filter(id=>g.srs[id]&&g.srs[id].d<=t).sort((a,b)=>g.srs[a].b-g.srs[b].b||(g.srs[a].d<g.srs[b].d?-1:1));};
function curStage(){return UNITS.find(u=>!P.lessons[u.id]||unitStars(u)<2)||UNITS[UNITS.length-1];}
const ivlText=n=>({1:'明日',3:'3日後',7:'1週間後',14:'2週間後',30:'1か月後'}[n]||n+'日後');
const starHTML=n=>'<span class="stars" aria-label="定着度 '+n+' / 5"><b>'+'★'.repeat(n)+'</b><s>'+'★'.repeat(5-n)+'</s></span>';

/* ============ 効果音・振動・通知 ============ */
let AC=null;
function snd(type){if(!P.g||!P.g.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const seq={ok:[[660,.07],[990,.12]],ng:[[196,.2]],combo:[[660,.05],[880,.05],[1175,.12]],goal:[[523,.1],[659,.1],[784,.1],[1047,.3]],up:[[392,.1],[523,.1],[659,.1],[784,.1],[1047,.35]],hit:[[300,.05],[180,.12]],badge:[[880,.08],[1175,.08],[1568,.2]]}[type]||[];
  let t=AC.currentTime+.01;seq.forEach(([f,d])=>{const o=AC.createOscillator(),gn=AC.createGain();o.type='triangle';o.frequency.value=f;gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(.16,t+.012);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.03);t+=d*.92;});}catch(e){}}
function buzz(p){if(P.g&&P.g.vib&&navigator.vibrate){try{navigator.vibrate(p);}catch(e){}}}
let toastT=null;
function toast(msg){const el=document.getElementById('toast');if(!el)return;el.textContent=msg;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),3200);}

/* ============ XP・回答の記録 ============ */
function addXP(n,part){const g=P.g,before=rankOf(g.xp);g.xp+=n;dayRec(dayKey()).xp+=n;const after=rankOf(g.xp);
  if(after.i>before.i){setTimeout(()=>{snd('up');toast('昇進: '+after.name+' になった');},400);}return n;}
function checkGoal(){const g=P.g,t=dayKey(),d=dayRec(t);
  if(!d.done&&d.n>=g.goal){d.done=true;addXP(50);const s=streakNow();if(s>g.best)g.best=s;
    const ws=weekStart(t);if(g.mode==='daily'&&weekCount(ws)>=5&&g.frzWeek!==ws&&g.freezes<3){g.freezes++;g.frzWeek=ws;setTimeout(()=>toast('週の目標を達成し、お休み券を1枚もらった'),1800);}
    return true;}return false;}
function answerQ(id,ok){const g=P.g,t=dayKey();const r=P.q[id]||{n:0,ok:0};r.n++;if(ok)r.ok++;r.last=ok?1:0;P.q[id]=r;
  const had=g.srs[id];const s=had?Object.assign({},had):{b:0,d:t};const before=had?had.b:0;
  s.b=ok?Math.min(5,had?s.b+1:1):0;s.d=addDays(t,IVL[s.b]);g.srs[id]=s;
  const d=dayRec(t);d.n++;if(ok)d.ok++;g.stats.ans++;if(ok)g.stats.ok++;
  if(new Date().getHours()<7&&new Date().getHours()>=CUT_H)g.stats.early=1;
  const u=QMAP[id].u;if(!P.lessons[u.id]&&u.qs.every(q=>P.q[q.id]&&P.q[q.id].last))P.lessons[u.id]=1;
  return {before,after:s.b,next:IVL[s.b]};}
function answerT(en,known){const g=P.g,t=dayKey();const had=g.tsrs[en];const s={b:known?Math.min(5,had?had.b+1:1):0,d:''};s.d=addDays(t,IVL[s.b]);g.tsrs[en]=s;
  if(known)P.cards[en]=1;else delete P.cards[en];}

/* ============ 実績バッジ ============ */
const IC={check:'<path d="M5 12l5 5 9-10"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M12 3c.8 3.2 4.8 5 4.8 10a4.8 4.8 0 0 1-9.6 0c0-2.2 1-3.7 2.4-4.8 0 1.8.7 3 1.8 3.6.4-3.1-.6-6.2.6-8.8z"/>',
 bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',stack:'<path d="M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16"/>',shield:'<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM12 13v4M8 20h8M16 6h3v2a3 3 0 0 1-3 3M8 6H5v2a3 3 0 0 0 3 3"/>',cards:'<path d="M7 4h11v14H7zM4 7v14h11"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',up:'<path d="M5 15l7-7 7 7M12 8v13"/>'};
const svgI=(k)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||IC.check)+'</svg>';
const BADGES=[
 {id:'first',t:'はじめの一歩',d:'最初の1問に答える',ic:'check',f:g=>g.stats.ans>=1},
 {id:'goal1',t:'今日の目標達成',d:'今日の目標を初めて達成する',ic:'target',f:g=>Object.values(g.days).some(d=>d.done)},
 {id:'s3',t:'3日連続',d:'3日続けて目標を達成する',ic:'flame',f:()=>bestStreak()>=3},
 {id:'s7',t:'7日連続',d:'7日続けて目標を達成する',ic:'flame',f:()=>bestStreak()>=7},
 {id:'s30',t:'30日連続',d:'30日続けて目標を達成する',ic:'flame',f:()=>bestStreak()>=30},
 {id:'s100',t:'100日連続',d:'100日続けて目標を達成する',ic:'flame',f:()=>bestStreak()>=100},
 {id:'c5',t:'コンボ5',d:'5問連続で正解する',ic:'bolt',f:g=>g.maxCombo>=5},
 {id:'c10',t:'コンボ10',d:'10問連続で正解する',ic:'bolt',f:g=>g.maxCombo>=10},
 {id:'q100',t:'100問',d:'延べ100問に答える',ic:'stack',f:g=>g.stats.ans>=100},
 {id:'q500',t:'500問',d:'延べ500問に答える',ic:'stack',f:g=>g.stats.ans>=500},
 {id:'q1000',t:'1000問',d:'延べ1000問に答える',ic:'stack',f:g=>g.stats.ans>=1000},
 {id:'star3',t:'定着の芽',d:'いずれかの単元で★3にする',ic:'star',f:()=>UNITS.some(u=>unitStars(u)>=3)},
 {id:'star5',t:'完全定着',d:'いずれかの単元で★5にする',ic:'star',f:()=>UNITS.some(u=>unitStars(u)>=5)},
 {id:'lessons',t:'全単元読了',d:'すべての単元の解説を読む',ic:'book',f:()=>UNITS.every(u=>P.lessons[u.id])},
 {id:'bossI',t:'Area I 制覇',d:'財務報告の決算ボスを倒す',ic:'shield',f:g=>!!(g.boss.I&&g.boss.I.won)},
 {id:'bossII',t:'Area II 制覇',d:'貸借対照表の決算ボスを倒す',ic:'shield',f:g=>!!(g.boss.II&&g.boss.II.won)},
 {id:'bossIII',t:'Area III 制覇',d:'個別の取引の決算ボスを倒す',ic:'shield',f:g=>!!(g.boss.III&&g.boss.III.won)},
 {id:'mock1',t:'模試完走',d:'模試を最後まで解く',ic:'flag',f:g=>g.stats.mocks>=1},
 {id:'mock75',t:'合格ライン',d:'模試で75%以上をとる',ic:'trophy',f:g=>g.stats.mock75>=1},
 {id:'t50',t:'用語50語',d:'用語を50語覚える',ic:'cards',f:()=>Object.keys(P.cards).length>=50},
 {id:'tall',t:'用語マスター',d:'すべての用語を覚える',ic:'cards',f:()=>TERMS.every(t=>P.cards[t.en])},
 {id:'early',t:'朝の会計士',d:'朝7時前に問題を解く',ic:'sun',f:g=>g.stats.early>=1},
 {id:'mgr',t:'Manager昇進',d:'Managerに昇進する',ic:'up',f:g=>g.xp>=4000},
 {id:'ptn',t:'Partner就任',d:'Partnerに昇進する',ic:'up',f:g=>g.xp>=20000}];
function checkBadges(){const g=P.g,got=[];BADGES.forEach(b=>{if(!g.badges[b.id]){let ok=false;try{ok=b.f(g);}catch(e){}if(ok){g.badges[b.id]=dayKey();got.push(b);}}});
  if(got.length)setTimeout(()=>{snd('badge');toast('実績を解除: '+got.map(b=>b.t).join('、'));},700);return got;}
function onMockDone(gr){const g=P.g,p=gr.mx?gr.s/gr.mx:0;g.stats.mocks++;if(p>=.75)g.stats.mock75=1;addXP(100+Math.round(p*100));checkBadges();touch();}

/* ============ 今日のFAR ============ */
function planToday(){const g=P.g,t=dayKey(),rec=dayRec(t);const size=rec.done?Math.max(5,Math.ceil(g.goal/2)):Math.max(g.goal-rec.n,Math.min(5,g.goal));
  const due=dueIds();const nR=Math.min(due.length,Math.ceil(size*.6));const rev=due.slice(0,nR);
  const used=new Set(rev);const fresh=[];
  const unitsPref=UNITS.filter(u=>P.lessons[u.id]).concat(UNITS.filter(u=>!P.lessons[u.id]));
  for(const u of unitsPref){for(const q of u.qs){if(fresh.length+rev.length>=size)break;if(!P.q[q.id]&&!used.has(q.id)){fresh.push(q.id);used.add(q.id);}}if(fresh.length+rev.length>=size)break;}
  let extra=[];if(rev.length+fresh.length<size){extra=shuffle(ALLQ.filter(id=>!used.has(id))).slice(0,size-rev.length-fresh.length);}
  const tdue=TERMS.map((x,i)=>i).filter(i=>{const s=g.tsrs[TERMS[i].en];return s&&s.d<=t;});
  const tnew=TERMS.map((x,i)=>i).filter(i=>!g.tsrs[TERMS[i].en]&&P.lessons[TERMS[i].u.id]);
  const tnew2=TERMS.map((x,i)=>i).filter(i=>!g.tsrs[TERMS[i].en]);
  const terms=tdue.concat(tnew,tnew2.filter(i=>tnew.indexOf(i)<0)).slice(0,5);
  return {rev,fresh:fresh.concat(extra),terms,min:Math.max(1,Math.round((rev.length+fresh.length+extra.length)*0.7+terms.length*0.2))};}
function startSession(kind,title,qids,tix,opt){opt=opt||{};const items=shuffle(qids).map(id=>({t:'q',id,rev:!!(opt.rev&&opt.rev.has(id))})).concat((tix||[]).map(ix=>({t:'t',ix})));
  if(!items.length){toast('出題できる問題がない');return;}
  V.quiz={kind,title,items,ord:{},i:0,picked:null,ja:false,show:false,done:false,ok:0,nq:items.filter(x=>x.t==='q').length,combo:0,maxCombo:0,xp:0,parts:{ok:0,combo:0,goal:0,wrong:0,terms:0},miss:[],last:null,newBadges:[],goalHit:false,t0:Date.now()};
  render();window.scrollTo(0,0);}
function startToday(){const p=planToday();startSession('today','今日のFAR',p.rev.concat(p.fresh),p.terms,{rev:new Set(p.rev)});}

/* ============ 画面: ホーム ============ */
function hdrChip(){const r=rankOf(P.g.xp);const off=navigator.onLine===false?'<span class="chip red">オフライン</span> ':'';return off+'<a class="chip acc" href="#career">'+r.name+' <span class="mono">Lv.'+r.lv+'</span></a>';}
function vHome(){const g=P.g,t=dayKey(),rec=dayRec(t),s=streakNow(),r=rankOf(g.xp),plan=planToday();
  const ws=weekStart(t);const wd=['月','火','水','木','金','土','日'];
  const week=wd.map((w,i)=>{const k=addDays(ws,i);const d=g.days[k];const cls=[k===t?'today':'',d&&d.done?'done':'',d&&d.frz&&!d.done?'frz':'',k>t?'fut':''].join(' ');return '<div class="'+cls+'">'+w+'<i></i></div>';}).join('');
  const unit=g.mode==='weekly'?'週':'日';
  const sMsg=g.mode==='weekly'?('今週は '+weekCount(ws)+' / '+g.wdays+' 日達成。週'+g.wdays+'日で記録が続く'):(rec.done?'今日の目標は達成済み。明日も続けて記録を伸ばそう':(s>0?'今日の目標を達成すると '+(s+1)+'日に伸びる':'今日の目標を達成すると連続記録が始まる'));
  const pct=Math.min(1,rec.n/g.goal),C=2*Math.PI*34;
  const ring='<svg class="ring" width="88" height="88" viewBox="0 0 88 88" role="img" aria-label="今日の目標 '+g.goal+'問中'+rec.n+'問"><circle class="bg" cx="44" cy="44" r="34"/><circle class="fg" cx="44" cy="44" r="34" stroke-dasharray="'+(C*pct).toFixed(1)+' '+C.toFixed(1)+'"/><text x="44" y="43" text-anchor="middle" font-size="19">'+Math.min(rec.n,999)+'/'+g.goal+'</text><text class="sub" x="44" y="60" text-anchor="middle" font-size="10">問</text></svg>';
  const nxt=r.next?('<div class="rowx"><div class="grow"><b>'+r.name+' → '+r.next[0]+'</b></div><div class="mono small muted">'+fmt(g.xp)+' / '+fmt(r.next[1])+' XP</div></div><div class="meter gold"><i style="width:'+Math.min(100,Math.round(100*(g.xp-r.cur)/(r.next[1]-r.cur)))+'%"></i></div><div class="small muted">あと '+fmt(r.next[1]-g.xp)+' XP で昇進</div>'):'<div class="rowx"><b class="grow">Partner</b><span class="mono small muted">'+fmt(g.xp)+' XP</span></div><div class="small muted">最高位に到達した</div>';
  let exam;if(g.exam){const left=dayDiff(t,g.exam);const rd=readiness();
    exam='<div class="card"><div class="rowx"><div class="grow"><b>FAR 試験まで</b></div><div style="font-size:22px;font-weight:700"><span class="mono">'+(left>=0?left:0)+'</span>日</div></div><div class="meter"><i style="width:'+rd+'%"></i><span class="mark" style="left:75%"></span></div><div class="rowx small muted"><span class="grow">到達度 <b class="mono" style="color:var(--ink)">'+rd+'</b>（全問題の定着度の平均）</span><span style="color:var(--bad)">目安 75</span></div>'+(left>0&&rd<75?'<div class="small muted">1日あたりの目安: 新しい問題 '+Math.max(1,Math.ceil(ALLQ.filter(id=>!P.q[id]).length/Math.max(1,left-7)))+'問 ＋ 復習</div>':'')+'</div>';}
  else exam='<div class="card"><b>試験日を設定する</b><p class="small muted">試験日を入れると、残り日数と到達度ゲージ（75点ラインとの距離）が表示される。</p><a class="btn" href="#career" style="text-decoration:none">実績タブの設定で入力する</a></div>';
  const cs=curStage();
  return '<div class="card"><div class="streak">'+svgI('flame').replace('<svg','<svg')+'<div class="grow"><div class="num"><span class="mono">'+s+'</span>'+unit+'連続</div><div class="small muted">最長 '+Math.max(g.best,bestStreak())+'日 ・ お休み券 '+g.freezes+'枚</div></div></div><div class="week">'+week+'</div><div class="small muted">'+sMsg+'</div></div>'+
  '<div class="card"><div class="goal">'+ring+'<div class="grow"><div class="small muted">今日の目標（'+({5:'気軽',10:'標準',20:'本気'}[g.goal]||g.goal+'問')+'）</div><div style="font-size:18px;font-weight:700">'+(rec.done?'達成済み':'あと'+(g.goal-rec.n)+'問で達成')+'</div><div class="small muted">'+(rec.done?'今日の獲得 '+fmt(rec.xp)+' XP':'達成で +50 XP ボーナス')+'</div></div></div>'+
  '<button class="bigbtn" data-act="today"><b>'+(rec.done?'もう1セット解く':'今日のFARを始める')+'</b><span>復習 '+plan.rev.length+' ・ 新しい問題 '+plan.fresh.length+' ・ 用語 '+plan.terms.length+' ・ 約'+plan.min+'分</span></button></div>'+
  '<div class="card">'+nxt+'</div>'+exam+
  '<div class="card"><div class="rowx"><div class="grow"><div class="small muted">マップの現在地</div><b>'+cs.no+'. '+esc(cs.t)+'</b></div>'+starHTML(unitStars(cs))+'</div><button class="btn wide" data-act="unit" data-id="'+cs.id+'">この単元の解説を読む</button></div>';
}

/* ============ 画面: 今日のFAR・演習セッション ============ */
function vQuiz(z){
  if(z.done)return vSessionEnd(z);
  const it=z.items[z.i],nTot=z.items.length;
  const top='<div class="sess-top"><button class="iconbtn" data-act="back" aria-label="終了する"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b class="grow">'+esc(z.title)+'</b><span class="mono small muted">'+(z.i+1)+' / '+nTot+'</span></div><div class="bar"><i style="width:'+pct(z.i+((z.picked!=null||z.show)?1:0),nTot)+'%"></i></div>';
  if(it.t==='t'){const tm=TERMS[it.ix];
    return top+'<div class="row"><span class="chip gold">用語カード</span><span class="small muted">'+esc(tm.u.t)+'</span></div><button class="flash" data-act="t-flip"><span class="f-en">'+esc(tm.en)+'</span>'+(z.show?'<span class="f-ja">'+esc(tm.ja)+'</span>':'<span class="f-hint">意味を思い出してからタップ</span>')+'</button>'+
    (z.show?'<div class="row"><button class="btn grow" data-act="t-mark" data-k="0">まだ</button><button class="btn pri grow" data-act="t-mark" data-k="1">覚えた</button></div>':'');}
  const id=it.id,q=QMAP[id].q,u=QMAP[id].u,ans=z.picked!=null;const ord=z.ord[z.i]||(z.ord[z.i]=shuffle(q.c.map((_,k)=>k)));
  const L=z.last;
  return top+'<div class="row">'+(z.combo>=2?'<span class="chip gold'+(ans&&L&&L.ok?' pop':'')+'">コンボ <span class="mono">×'+z.combo+'</span></span>':'')+(it.rev?'<span class="chip acc">復習の問題</span>':'')+'<span class="grow"></span>'+(ans&&L?'<span class="xpgain pop">+'+L.gain+' XP</span>':'')+'</div>'+
  '<div class="card'+(ans&&L&&!L.ok?' shake':'')+'"><div class="row"><span class="pill area">Area '+u.area+'</span><span class="small muted">'+esc(u.t)+'</span></div>'+
  '<p class="qtext eng">'+esc(q.q)+'</p>'+(z.ja?'<p class="small" style="border-left:3px solid var(--line);padding-left:10px">'+esc(q.ja)+'</p>':'<div><button class="btn sm ghost" data-act="quiz-ja">和訳を表示</button></div>')+
  '<div class="choices">'+ord.map((i,pos)=>'<button class="choice'+(ans?(i===q.a?' ok':(i===z.picked?' ng':'')):'')+'" data-act="quiz-pick" data-i="'+i+'"'+(ans?' disabled':'')+'><span class="k">'+'ABCD'[pos]+'</span><span class="en">'+esc(q.c[i])+'</span></button>').join('')+'</div>'+
  (ans?'<div class="fb '+(L.ok?'ok':'ng')+'"><b class="'+(L.ok?'ok':'ng')+'">'+(L.ok?'正解'+(z.combo>=2?' ・ '+z.combo+'問連続':''):'不正解（正解は '+'ABCD'[ord.indexOf(q.a)]+'）')+'</b><p>'+esc(q.ex)+'</p>'+(z.ja?'':'<p class="small muted" style="margin-top:6px">和訳: '+esc(q.ja)+'</p>')+'</div>':'')+'</div>'+
  (ans?'<div class="srsbox"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><div class="grow"><b>定着度 ★'+L.srs.before+' → ★'+L.srs.after+'</b><br><span class="muted">この問題は'+ivlText(L.srs.next)+'にもう一度出題する</span></div></div><button class="btn pri wide" data-act="quiz-next">'+(z.i+1<nTot?'次へ':'結果を見る')+'</button>':'');
}
function vSessionEnd(z){const g=P.g,t=dayKey(),rec=dayRec(t),s=streakNow();const mins=Math.max(1,Math.round((Date.now()-z.t0)/60000));
  const head=z.goalHit||(z.kind==='today'&&rec.done)?'今日の目標を達成':'セット完了';
  const parts=[['正解 '+z.ok+'問',z.parts.ok],['コンボ倍率',z.parts.combo],['不正解（挑戦ボーナス）',z.parts.wrong],['用語カード',z.parts.terms],['今日の目標ボーナス',z.parts.goal]].filter(p=>p[1]>0);
  return '<div class="okmark"><svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="'+head+'"><circle cx="48" cy="48" r="40" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="10"/><path d="M31 49l11 11 23-25" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><h1>'+head+'</h1><p class="small muted">'+z.nq+'問 ・ 正解 '+z.ok+' ・ 約'+mins+'分</p></div>'+
  '<div class="tiles"><div><b style="color:var(--good)">+'+z.xp+'</b><span>獲得 XP</span></div><div><b>'+z.ok+'/'+z.nq+'</b><span>正解数</span></div><div><b style="color:var(--bridge)">×'+z.maxCombo+'</b><span>最大コンボ</span></div></div>'+
  (parts.length?'<div class="card"><h3>XP の内訳</h3>'+parts.map(p=>'<div class="rowx"><span class="grow">'+p[0]+'</span><span class="mono">+'+p[1]+'</span></div>').join('')+'</div>':'')+
  '<div class="card"><div class="streak">'+svgI('flame')+'<div class="grow"><div style="font-size:16px;font-weight:700"><span class="mono">'+s+'</span>'+(g.mode==='weekly'?'週':'日')+'連続</div><div class="small muted">'+(rec.done?'今日の目標を達成している。':'今日の目標まであと'+(g.goal-rec.n)+'問。')+' お休み券 '+g.freezes+'枚</div></div></div></div>'+
  z.newBadges.map(b=>'<div class="newbadge"><div class="b">'+svgI(b.ic)+'</div><div><div class="small" style="color:var(--bridge);font-weight:700">新しい実績</div><b>'+esc(b.t)+'</b><div class="small">'+esc(b.d)+'</div></div></div>').join('')+
  (z.kind==='today'?'<button class="btn pri wide" data-act="today">続けてもう1セット</button>':'')+
  (z.miss.length?'<button class="btn wide" data-act="quiz-retry">間違えた'+z.miss.length+'問を解き直す</button>':'')+
  '<button class="btn wide" data-act="back">'+(z.kind==='unit'?'単元に戻る':'ホームへ戻る')+'</button>';
}

/* ============ 画面: マップ・単元 ============ */
function vMap(){const cs=curStage();const area=V.mapArea||cs.area;const us=UNITS.filter(u=>u.area===area);const offs=[0,56,112,56];
  const tot=us.reduce((s,u)=>s+unitStars(u),0);const bo=P.g.boss[area]||{};
  return '<div class="rowx"><h1 class="grow">冒険マップ</h1><span class="small muted">Area '+area+' の星 <b class="mono" style="color:var(--bridge)">'+tot+'</b> / '+(us.length*5)+'</span></div>'+
  '<div class="seg">'+['I','II','III'].map(a=>'<button class="'+(a===area?'on':'')+'" data-act="map-area" data-a="'+a+'">'+{I:'I 財務報告',II:'II 貸借対照表',III:'III 個別の取引'}[a]+'</button>').join('')+'</div>'+
  '<div class="card" style="gap:14px">'+us.map((u,i)=>{const st=unitStars(u),cur=u===cs,tried=u.qs.some(q=>P.q[q.id]);
    return '<button class="stage'+(cur?' cur':(tried||P.lessons[u.id]?' st':''))+'" style="--off:'+offs[i%4]+'px" data-act="unit" data-id="'+u.id+'"><span class="dot">'+String(u.no).padStart(2,'0')+'</span><span><span class="tt">'+esc(u.t)+'</span><br>'+(cur?'<span class="sub">挑戦中 ・ '+(P.lessons[u.id]?'問題で★を増やす':'まず解説を読む')+'</span><br>':(!tried&&!P.lessons[u.id]?'<span class="sub">未挑戦</span><br>':''))+starHTML(st)+(P.lessons[u.id]?' <span class="small muted">読了</span>':'')+'</span></button>';}).join('')+'</div>'+
  '<button class="bosscard'+(bo.won?' won':'')+'" data-act="boss-intro" data-a="'+area+'"><span class="bossicon">'+svgI('shield')+'</span><span class="grow"><span class="small" style="color:'+(bo.won?'var(--good)':'var(--bad)')+';font-weight:700">'+(bo.won?'撃破済み ・ 最高 '+bo.best+'%':'エリアの決算ボス')+'</span><br><b style="font-size:15px">'+AREA_BOSS[area]+'</b><br><span class="small muted">MCQ 10問 + TBS 1問 ・ 20分 ・ いつでも挑戦できる</span></span></button>'+
  '<details class="card"><summary>FAR試験の概要（2026年Blueprint）</summary><dl class="facts" style="margin-top:10px"><dt>試験時間</dt><dd>4時間</dd><dt>出題形式</dt><dd>MCQ 50問 ＋ TBS 7問</dd><dt>合格点</dt><dd>75（0〜99の換算スコア）</dd><dt>Area I</dt><dd>Financial Reporting 30–40%</dd><dt>Area II</dt><dd>Select Balance Sheet Accounts 30–40%</dd><dt>Area III</dt><dd>Select Transactions 25–35%</dd></dl><p class="small muted">出題範囲と配点はAICPAのCPA Exam Blueprintsによる。解説は学習用の要約であり、基準の改訂や範囲の変更は公式資料で確認すること。</p><div class="row" style="margin-top:6px"><span class="pill same">2級と共通</span><span class="pill ext">2級の発展</span><span class="pill new">新規論点</span></div></details>';
}
function vUnit(u){
  const s=qStats(u.qs.map(q=>q.id)),idx=UNITS.indexOf(u),nx=UNITS[idx+1],secs=u.secs||[];
  return '<div class="row"><button class="btn sm ghost" data-act="back">‹ マップ</button></div>'+
  '<div><div class="row"><span class="pill area">Area '+u.area+'</span><span class="pill '+u.lv+'">'+LV[u.lv]+'</span>'+(P.lessons[u.id]?'<span class="pill done">読了</span>':'')+starHTML(unitStars(u))+'</div><h1>'+u.no+'. '+esc(u.t)+'</h1><div class="en muted">'+esc(u.en)+'</div></div>'+
  '<div class="card"><h3>この単元の要点</h3><ul class="pts">'+u.pts.map(p=>'<li>'+p+'</li>').join('')+'</ul></div>'+
  '<div class="callout"><h3>簿記2級との違い</h3><p>'+u.boki+'</p></div>'+
  (secs.length?'<div class="card"><h3>詳細解説（全'+secs.length+'節）</h3><ol class="toc">'+secs.map((x,i)=>'<li><button class="tocb" data-act="goto" data-i="'+i+'"><span class="secno">'+(i+1)+'</span><span>'+x.h+'</span></button></li>').join('')+'</ol></div>'+
    secs.map((x,i)=>'<section class="card sec" id="sec-'+i+'"><h2><span class="secno">'+(i+1)+'</span><span>'+x.h+'</span></h2>'+x.b+'</section>').join(''):'')+
  (u.je?'<div class="card"><h3>'+(u.id==='u03'?'計算例のまとめ（間接法）':'仕訳例のまとめ')+'</h3>'+jeTable(u.je)+'</div>':'')+
  (u.terms.length?'<div class="card"><h3>重要用語</h3><div class="scroll"><table><tbody>'+u.terms.map(t=>'<tr><td class="en">'+esc(t[0])+'</td><td>'+esc(t[1])+'</td></tr>').join('')+'</tbody></table></div></div>':'')+
  '<div class="card"><h3>確認問題</h3><p class="small muted">全'+s.n+'問・直近正答 '+s.ok+'問 ・ 正解を重ねると★が増える</p><button class="btn pri wide" data-act="quiz-unit" data-id="'+u.id+'">確認問題を解く</button>'+
  (P.lessons[u.id]?'<button class="btn wide" data-act="toggle-done" data-id="'+u.id+'">読了を取り消す</button>':'<button class="btn wide" data-act="toggle-done" data-id="'+u.id+'">解説を読み終えた'+(P.g.lessonXP[u.id]?'':'（+30 XP）')+'</button>')+
  (nx?'<button class="btn ghost wide" data-act="unit" data-id="'+nx.id+'">次の単元: '+esc(nx.t)+' ›</button>':'')+'</div>';
}

/* ============ 画面: 演習 ============ */
function qStats(ids){let tried=0,ok=0;ids.forEach(id=>{const r=P.q[id];if(r){tried++;if(r.last)ok++;}});return {n:ids.length,tried,ok};}
const wrongIds=()=>ALLQ.filter(id=>P.q[id]&&!P.q[id].last);
const newIds=()=>ALLQ.filter(id=>!P.q[id]);
function termRows(f){f=(f||'').toLowerCase();const rows=TERMS.filter(t=>!f||t.en.toLowerCase().indexOf(f)>=0||t.ja.indexOf(f)>=0);
  return rows.length?'<div class="scroll"><table><tbody>'+rows.map(t=>'<tr><td class="en">'+esc(t.en)+'</td><td>'+esc(t.ja)+(P.cards[t.en]?' <span class="pill same">覚えた</span>':'')+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted small">該当する用語がない。</p>';}
function vPractice(){const d=dueIds().length,w=wrongIds().length,n=newIds().length,known=TERMS.filter(t=>P.cards[t.en]).length;
  return '<h1>演習</h1><p class="small muted">英語の四択問題 全'+ALLQ.length+'問。ここで解いた問題も、今日の目標・XP・定着度に反映される。</p>'+
  '<div class="card"><button class="btn pri wide" data-act="quiz-due"'+(d?'':' disabled')+'>期限が来た復習問題（'+d+'問）</button><button class="btn wide" data-act="quiz-rand">全範囲からランダムに10問</button><button class="btn wide" data-act="quiz-wrong"'+(w?'':' disabled')+'>直近で間違えた問題（'+w+'問）</button><button class="btn wide" data-act="quiz-new"'+(n?'':' disabled')+'>まだ解いていない問題から10問（残り'+n+'問）</button></div>'+
  ['I','II','III'].map(a=>'<details class="card"><summary>'+AREAS[a]+' の単元別</summary><ul class="ulist" style="margin-top:6px">'+UNITS.filter(u=>u.area===a).map(u=>{const s=qStats(u.qs.map(q=>q.id));return '<li><button class="uitem" data-act="quiz-unit" data-id="'+u.id+'"><span class="no">'+String(u.no).padStart(2,'0')+'</span><span class="grow"><span class="tt">'+esc(u.t)+'</span><br><span class="small muted">'+s.n+'問 ・ 未回答 '+(s.n-s.tried)+'</span> '+starHTML(unitStars(u))+'</span><span class="chev" aria-hidden="true">›</span></button></li>';}).join('')+'</ul></details>').join('')+
  '<div class="card"><h3>英語の会計用語</h3><p class="small muted">全'+TERMS.length+'語 ・ 覚えた '+known+'語</p><button class="btn wide" data-act="cards-start" data-mode="todo"'+(known<TERMS.length?'':' disabled')+'>まだ覚えていない語をカードで練習</button><button class="btn wide" data-act="cards-start" data-mode="all">全部の語から20語</button>'+
  '<label for="term-q" class="small muted">用語を検索（英語・日本語）</label><input class="field" id="term-q" type="search" placeholder="例: allowance / 引当" autocomplete="off"><div id="term-list">'+termRows('')+'</div></div>';
}

/* ============ 画面: 実績・設定 ============ */
function vCareer(){const g=P.g,r=rankOf(g.xp),t=dayKey();
  const lad=RANKS.map((x,i)=>{const cls=i<r.i?'got':i===r.i?'got now':i===r.i+1?'next':'far';return '<div class="'+cls+'"><i></i><span class="grow"><b>'+x[0]+'</b>'+(i===r.i?' <span class="small" style="color:var(--accent)">現在 ・ Lv.'+r.lv+'</span>':i===r.i+1?' <span class="small" style="color:var(--bridge)">あと '+fmt(x[1]-g.xp)+' XP</span>':'')+'</span><span class="mono small muted">'+fmt(x[1])+' XP</span></div>';}).join('');
  const start=addDays(weekStart(t),-77);let cells='',cnt=0,act=0;for(let i=0;i<84;i++){const k=addDays(start,i);const d=g.days[k];if(k<=t){cnt++;if(d&&(d.done||d.frz))act++;}
    const c=k>t?'':d&&d.done?'d':d&&d.frz?'f':d&&d.n>0?'p':'';cells+='<i class="'+c+(k===t?' t':'')+'" title="'+k+'"></i>';}
  const acc=g.stats.ans?Math.round(100*g.stats.ok/g.stats.ans):0;const nb=Object.keys(g.badges).length;
  return '<div class="rowx"><h1 class="grow">キャリアと実績</h1><span class="mono small muted">累計 '+fmt(g.xp)+' XP</span></div>'+
  '<div class="card"><h3>職位（監査法人のキャリア）</h3><div class="ladder">'+lad+'</div></div>'+
  '<div class="tiles"><div><b>'+fmt(g.stats.ans)+'</b><span>解いた問題</span></div><div><b>'+acc+'%</b><span>正答率</span></div><div><b>'+Math.max(g.best,bestStreak())+'</b><span>最長連続</span></div></div>'+
  '<div class="card"><div class="rowx"><h3 class="grow">学習した日（直近12週）</h3><span class="small muted">'+cnt+'日中 '+act+'日</span></div><div class="row" style="align-items:flex-end;gap:14px"><div class="heat" role="img" aria-label="直近12週の学習カレンダー">'+cells+'</div><div class="small muted" style="display:flex;flex-direction:column;gap:4px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--accent)"></i> 目標達成</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--accent-soft);outline:1px solid var(--accent)"></i> 一部</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--bridge-soft);outline:1px dashed var(--bridge)"></i> お休み券</span></div></div></div>'+
  '<div class="card"><div class="rowx"><h3 class="grow">実績バッジ</h3><span class="small muted">'+nb+' / '+BADGES.length+'</span></div><div class="badges">'+BADGES.map(b=>{const on=!!g.badges[b.id];return '<div class="badge'+(on?'':' off')+'"><div class="b">'+svgI(b.ic)+'</div><b>'+esc(b.t)+'</b><span class="muted">'+esc(b.d)+'</span></div>';}).join('')+'</div></div>'+
  '<div class="card"><h3>設定</h3>'+
  '<div class="setrow"><label for="s-goal">1日の目標</label><select id="s-goal" data-set="goal"><option value="5"'+(g.goal===5?' selected':'')+'>気軽（5問）</option><option value="10"'+(g.goal===10?' selected':'')+'>標準（10問）</option><option value="20"'+(g.goal===20?' selected':'')+'>本気（20問）</option></select></div>'+
  '<div class="setrow"><label for="s-mode">連続記録の数え方</label><select id="s-mode" data-set="mode"><option value="daily"'+(g.mode==='daily'?' selected':'')+'>毎日</option><option value="weekly"'+(g.mode==='weekly'?' selected':'')+'>週◯日</option></select></div>'+
  (g.mode==='weekly'?'<div class="setrow"><label for="s-wd">週に学習する日数</label><select id="s-wd" data-set="wdays">'+[3,4,5,6].map(n=>'<option value="'+n+'"'+(g.wdays===n?' selected':'')+'>'+n+'日</option>').join('')+'</select></div>':'')+
  '<div class="setrow"><label for="s-exam">試験日</label><input id="s-exam" type="date" data-set="exam" value="'+esc(g.exam)+'"></div>'+
  '<div class="setrow"><label for="s-theme">画面の色</label><select id="s-theme" data-set="theme"><option value="dark"'+(g.theme==='dark'?' selected':'')+'>ダーク</option><option value="light"'+(g.theme==='light'?' selected':'')+'>ライト</option><option value="system"'+(g.theme==='system'?' selected':'')+'>端末の設定に合わせる</option></select></div>'+
  '<div class="setrow"><label for="s-snd">効果音</label><span class="sw"><input id="s-snd" type="checkbox" data-set="sound"'+(g.sound?' checked':'')+'><span></span></span></div>'+
  '<div class="setrow"><label for="s-vib">振動（対応端末のみ）</label><span class="sw"><input id="s-vib" type="checkbox" data-set="vib"'+(g.vib?' checked':'')+'><span></span></span></div>'+
  '<p class="small muted">日付は深夜3時に切り替わる。毎日モードでは、週に5日目標を達成するとお休み券が1枚もらえる（最大3枚）。目標を達成できなかった日があると自動で使われる。</p></div>'+
  vBackup();
}

/* ============ 決算ボス ============ */
function vBossIntro(a){const bo=P.g.boss[a]||{};const us=UNITS.filter(u=>u.area===a);
  return '<div class="row"><button class="btn sm ghost" data-act="back">‹ マップ</button></div><div class="bosshead"><div class="row"><span class="bossicon" style="background:#40201d">'+svgI('shield').replace('<svg','<svg style="stroke:#f08a80"')+'</span><div><div class="small muted">Area '+a+' の決算ボス</div><b style="font-size:20px">'+AREA_BOSS[a]+'</b></div></div></div>'+
  '<div class="card"><h3>ルール</h3><ul class="pts"><li>Area '+a+'（'+us.length+'単元）からMCQを10問、最後にTBSを1問出題する。制限時間は20分。</li><li>正解するとボスにダメージを与える。MCQは1問8、TBSは全問正解で20。</li><li>体力の75%以上を削れば撃破となる。試験の合格点75と同じ水準である。</li><li>間違えても途中で終わらない。終了後に解説で振り返る。</li><li>撃破すると +300 XP と、エリアの実績バッジがもらえる。</li></ul>'+(bo.tries?'<p class="small muted">これまでの挑戦 '+bo.tries+'回 ・ 最高 '+(bo.best||0)+'%'+(bo.won?' ・ 撃破済み':'')+'</p>':'')+'<button class="btn danger wide" style="background:var(--bad);color:#fff;border-color:var(--bad)" data-act="boss-start" data-a="'+a+'">挑戦する</button></div>';}
function startBoss(a){const pool=shuffle(UNITS.filter(u=>u.area===a).flatMap(u=>u.qs.map(q=>q.id)));const tb=BOSSTBS[a]||[];const tbs=tb.length?tb[Math.floor(Math.random()*tb.length)]:null;
  V.boss={a,ids:pool.slice(0,10),ord:{},tbs,i:0,picked:null,hp:100,ok:0,tbsOk:0,tbsAns:tbs?tbs.items.map(()=>null):[],phase:'q',end:Date.now()+20*60000,last:null,miss:[],combo:0,xp:0};
  clearInterval(V.bossTm);V.bossTm=setInterval(()=>{const el=document.getElementById('btimer');const left=V.boss?V.boss.end-Date.now():0;if(el){el.textContent=clock(left);}if(V.boss&&left<=0)finishBoss();},1000);
  render();window.scrollTo(0,0);}
function vBoss(b){const nQ=b.ids.length,step=b.phase==='q'?b.i+1:nQ+1;
  const head='<div class="bosshead"><div class="row"><span class="small grow" style="font-weight:700">Area '+b.a+' 決算ボス戦</span><span class="mono" id="btimer" style="border:1px solid #93a9a8;border-radius:6px;padding:2px 8px">'+clock(b.end-Date.now())+'</span></div><div class="row" style="flex-wrap:nowrap"><span class="bossicon" style="background:#40201d">'+svgI('shield').replace('<svg','<svg style="stroke:#f08a80"')+'</span><div class="grow" style="display:flex;flex-direction:column;gap:6px"><div class="rowx"><b class="grow">'+AREA_BOSS[b.a]+'</b><span class="mono small muted">HP '+Math.max(0,b.hp)+' / 100</span></div><div class="meter"><i style="width:'+Math.max(0,b.hp)+'%"></i><span class="mark" style="left:25%;background:#fff" title="撃破ライン"></span></div><div class="small muted">ターン '+step+' / '+(nQ+1)+' ・ 白線まで削れば撃破</div></div></div></div>';
  const L=b.last;const dmg=L?'<div class="dmg '+(L.ok?'ok':'ng')+'"><b class="mono" style="color:'+(L.ok?'var(--good)':'var(--bad)')+'">'+(L.ok?'−'+L.d:'0')+'</b><span>'+(L.ok?'正解し、ボスにダメージを与えた':'不正解。ボスは無傷だった')+'</span></div>':'';
  if(b.phase==='tbs'&&b.tbs){const t=b.tbs;
    return head+dmg+'<div class="card"><div class="row"><span class="pill ext">TBS</span><span class="small muted">'+esc(t.topic||'')+'</span></div>'+(t.title?'<h2>'+esc(t.title)+'</h2>':'')+exhibits(t)+'<p class="qtext">'+esc(t.question)+'</p>'+
    t.items.map((it,j)=>'<div><div class="small"><b>'+esc(it.label)+'</b></div>'+(it.type==='choice'?'<div class="choices">'+it.choices.map((c,i)=>'<button class="choice'+(b.tbsAns[j]===i?' sel':'')+'" data-act="boss-item" data-j="'+j+'" data-i="'+i+'"><span>'+esc(c)+'</span></button>').join('')+'</div>':'<input class="field en" inputmode="decimal" autocomplete="off" data-in="bossitem" data-j="'+j+'" value="'+esc(b.tbsAns[j]||'')+'" aria-label="'+esc(it.label)+'">')+'</div>').join('')+
    '<button class="btn wide" style="background:var(--bad);color:#fff;border-color:var(--bad)" data-act="boss-tbs">回答して最後の一撃</button></div>';}
  const id=b.ids[b.i],q=QMAP[id].q,ans=b.picked!=null;const ord=b.ord[b.i]||(b.ord[b.i]=shuffle(q.c.map((_,k)=>k)));
  return head+dmg+'<div class="card"><div class="row"><span class="pill area">Area '+b.a+'</span><span class="small muted">'+esc(QMAP[id].u.t)+'</span></div><p class="qtext eng">'+esc(q.q)+'</p>'+
  '<div class="choices">'+ord.map((i,pos)=>'<button class="choice'+(ans?(i===q.a?' ok':(i===b.picked?' ng':'')):'')+'" data-act="boss-pick" data-i="'+i+'"'+(ans?' disabled':'')+'><span class="k">'+'ABCD'[pos]+'</span><span class="en">'+esc(q.c[i])+'</span></button>').join('')+'</div>'+
  (ans?'<button class="btn pri wide" data-act="boss-next">'+(b.i+1<nQ?'次のターンへ':(b.tbs?'最後のTBSへ':'結果を見る'))+'</button>':'')+'</div>'+
  '<p class="small muted">解説は戦いのあとにまとめて表示する。</p>';}
function finishBoss(){const b=V.boss;if(!b)return;clearInterval(V.bossTm);
  if(b.phase==='tbs'&&b.tbs&&!b.tbsDone)gradeBossTbs(b);
  const g=P.g;const dealt=100-Math.max(0,b.hp);const won=dealt>=75;const bo=g.boss[b.a]||{tries:0,best:0,won:false};bo.tries=(bo.tries||0)+1;bo.best=Math.max(bo.best||0,dealt);let bonus=0;
  if(won){if(!bo.won)bonus=300;else bonus=100;bo.won=true;}g.boss[b.a]=bo;if(bonus)addXP(bonus);const nb=checkBadges();touch();
  V.bres={a:b.a,won,dealt,ok:b.ok,n:b.ids.length,tbs:b.tbs,tbsAns:b.tbsAns,tbsRes:b.tbsRes||[],miss:b.miss,bonus,nb,xp:b.xp+bonus};V.boss=null;if(won){snd('goal');buzz([30,60,30]);}render();window.scrollTo(0,0);}
function gradeBossTbs(b){const t=b.tbs;const res=t.items.map((it,j)=>{const v=b.tbsAns[j];return it.type==='choice'?v===it.answer:numOk(v,it.answer,it.tolerance);});const c=res.filter(Boolean).length;const d=Math.round(20*c/t.items.length);b.hp-=d;b.tbsOk=c;b.tbsRes=res;b.tbsDone=true;b.last={ok:c>0,d};}
function vBossResult(r){const t=r.tbs;
  return '<div class="okmark"><span class="bossicon" style="width:72px;height:72px;'+(r.won?'background:var(--good-soft)':'')+'">'+svgI(r.won?'trophy':'shield').replace('<svg','<svg style="width:40px;height:40px;stroke:'+(r.won?'var(--good)':'var(--bad)')+'"')+'</span><h1>'+(r.won?AREA_BOSS[r.a]+'を撃破':'あと一歩、撃破ならず')+'</h1><p class="small muted">与えたダメージ '+r.dealt+'%（撃破ライン 75%）</p></div>'+
  '<div class="tiles"><div><b>'+r.ok+'/'+r.n+'</b><span>MCQ 正解</span></div><div><b>'+(t?(r.tbsRes.filter(Boolean).length+'/'+t.items.length):'—')+'</b><span>TBS 正解</span></div><div><b style="color:var(--good)">+'+r.xp+'</b><span>獲得 XP</span></div></div>'+
  r.nb.map(b=>'<div class="newbadge"><div class="b">'+svgI(b.ic)+'</div><div><div class="small" style="color:var(--bridge);font-weight:700">新しい実績</div><b>'+esc(b.t)+'</b></div></div>').join('')+
  (r.miss.length?'<div class="card"><h3>間違えたMCQの解説</h3>'+r.miss.map(id=>{const q=QMAP[id].q;return '<div class="rule"><div><p class="small en">'+esc(q.q)+'</p><p class="small">正解: <b class="en">'+esc(q.c[q.a])+'</b></p><p class="small muted">'+esc(q.ex)+'</p></div></div>';}).join('')+'</div>':'')+
  (t?'<div class="card"><h3>TBSの答え合わせ</h3><div class="scroll"><table><thead><tr><th>解答欄</th><th>解答</th><th>正解</th><th></th></tr></thead><tbody>'+t.items.map((it,j)=>{const v=r.tbsAns[j];return '<tr><td>'+esc(it.label)+'</td><td class="en">'+(v==null||v===''?'–':(it.type==='choice'?esc(it.choices[v]):esc(v)))+'</td><td class="en"><b>'+(it.type==='choice'?esc(it.choices[it.answer]):fmt(it.answer))+'</b></td><td>'+(r.tbsRes[j]?'○':'×')+'</td></tr>';}).join('')+'</tbody></table></div>'+(t.explanation?'<p class="small" style="white-space:pre-wrap">'+esc(t.explanation)+'</p>':'')+'</div>':'')+
  '<button class="btn pri wide" data-act="boss-start" data-a="'+r.a+'">もう一度挑戦する</button><button class="btn wide" data-act="back">マップへ戻る</button>';}
