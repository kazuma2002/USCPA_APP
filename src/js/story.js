/* ============ 論点カード ============ */
const CARDS=[],CARDBYQ={};
UNITS.forEach(u=>{(u.secs||[]).forEach((s,i)=>{const m=(CARDMETA[u.id]||[])[i]||[[],'',[]];
  const c={id:u.id+'s'+i,no:CARDS.length+1,u,si:i,t:s.h,k:m[0]||[],tr:m[1]||'',q:(m[2]||[]).map(x=>typeof x==='number'?u.id+'q'+x:x).filter(id=>QMAP[id]),fig:(s.b.match(/<figure class="fig">[\s\S]*?<\/figure>/)||[''])[0]};
  CARDS.push(c);c.q.forEach(id=>(CARDBYQ[id]=CARDBYQ[id]||[]).push(c));});});
const CARDMAP={};CARDS.forEach(c=>CARDMAP[c.id]=c);
const RANKN=['未入手','銅','銀','金'];
function cardStars(c){if(!c.q.length)return unitStars(c.u);let s=0;c.q.forEach(id=>{const r=P.g.srs[id];s+=r?r.b:0;});return Math.round(s/c.q.length);}
function cardRank(c){if(!P.g.cards[c.id])return 0;const s=cardStars(c);return s>=5?3:s>=3?2:1;}
let NEWCARDS=[];
function acquire(c,quiet){const g=P.g;if(g.cards[c.id])return false;g.cards[c.id]={d:dayKey(),seen:false};NEWCARDS.push(c);if(!quiet)setTimeout(()=>toast('論点カードを入手: '+c.t),900);return true;}
function migrateCards(){const g=P.g;if(g.cardsMigrated)return;CARDS.forEach(c=>{const got=c.q.length?c.q.some(id=>P.q[id]&&P.q[id].ok>0):!!P.lessons[c.u.id];if(got)g.cards[c.id]={d:dayKey(),seen:true};});g.cardsMigrated=true;NEWCARDS=[];}
const cardCount=()=>Object.keys(P.g.cards).length;
function lessonCards(u){return CARDS.filter(c=>c.u===u&&!c.q.length).filter(c=>acquire(c,true));}
function envBanner(){const g=P.g,n=g.env+g.envGold;if(!n)return '';
  return '<button class="envbanner" data-act="env-open"><svg viewBox="0 0 40 28" aria-hidden="true"><rect x="1" y="5" width="38" height="22" rx="3" fill="none" stroke="var(--bridge)" stroke-width="2"/><path d="M1 7l19 12 19-12" fill="none" stroke="var(--bridge)" stroke-width="2"/></svg><span class="grow"><b>'+(g.envGold?'金の封筒が届いている':'封筒が届いている')+'</b><br><span class="small muted">'+n+'通 ・ タップして開ける</span></span><span class="chip gold">開ける</span></button>';}
function caseHome(cs){const nx=nextEp();
  if(!nx)return '<div class="card"><div class="small muted">担当案件</div><b>'+esc(STORY.company)+'</b><p class="small muted">'+(allBoss()?'すべての案件を終えた。案件タブから監査報告書を見られる。':'全24話をクリアした。残りの決算ボスに挑もう。')+'</p><a class="btn" href="#case" style="text-decoration:none">案件を開く</a></div>';
  return '<div class="card"><div class="rowx"><div class="grow"><div class="small muted">担当案件 ・ 第'+nx.ch.n+'章 第'+nx.n+'話</div><b>'+esc(nx.e.subj)+'</b><div class="small muted">'+esc(nx.e.from)+' ・ '+esc(nx.u.t)+'</div></div><span class="mono small muted">'+EPS.filter(epDone).length+'/'+EPS.length+'</span></div><button class="btn pri wide" data-act="ep-open" data-id="'+nx.u.id+'">エピソードを開く</button>'+
   (cs?'<button class="btn wide" data-act="unit" data-id="'+cs.id+'">学習の現在地: '+esc(cs.t)+'の解説</button>':'')+'</div>';}
function epResult(z){if(z.kind!=='episode'||!z.ep)return '';const x=EPMAP[z.ep];if(!x)return '';
  if(z.epClear)return '<div class="mail reply pop"><div class="mail-h"><span>監査チーム → '+esc(x.e.from)+'</span><span>送信済み</span></div><div class="mail-b"><p class="small" style="color:var(--accent);font-weight:700">第'+x.n+'話クリア（+80 XP）・ 財務諸表に数字が入った</p><p>'+esc(x.e.reply)+'</p></div></div><button class="btn pri wide" data-act="case-go">案件の進み具合を見る</button>';
  if(epDone(x))return '<div class="card small"><b>復習として解き直した</b><p>このエピソードはクリア済みである。</p></div>';
  return '<div class="card"><b>回答はまだ送れない</b><p class="small muted">'+z.nq+'問中'+Math.min(2,z.nq)+'問以上の正解でクリアになる。解説を読み直してから、もう一度挑戦しよう。</p></div>';}

/* ============ 封筒 ============ */
function openEnvelope(gold){const g=P.g;const items=[];
  const studied=CARDS.filter(c=>!g.cards[c.id]&&P.lessons[c.u.id]),any=CARDS.filter(c=>!g.cards[c.id]);
  const draw=()=>{const pool=(studied.length&&Math.random()<0.85)?studied:any;if(!pool.length)return null;const c=pool.splice(Math.floor(Math.random()*pool.length),1)[0];const j=studied.indexOf(c);if(j>=0)studied.splice(j,1);const k=any.indexOf(c);if(k>=0)any.splice(k,1);return c;};
  const nCards=gold?2:1;for(let i=0;i<nCards;i++){const c=draw();if(c){acquire(c,true);items.push({t:'card',c});}else{addXP(50);items.push({t:'xp',n:50});}}
  if(g.freezes<3&&Math.random()<(gold?0.6:0.3)){g.freezes++;items.push({t:'frz'});}else{const n=gold?100:30;addXP(n);items.push({t:'xp',n});}
  if(gold)g.envGold--;else g.env--;checkBadges();touch();snd('badge');buzz([20,40,20]);return {gold,items};}

/* ============ 案件ストーリー ============ */
const EPS=[];STORY.chapters.forEach(ch=>{UNITS.filter(u=>u.area===ch.area).forEach((u,i)=>{if(EPISODES[u.id])EPS.push({u,ch,n:i+1,e:EPISODES[u.id]});});});
const EPMAP={};EPS.forEach(x=>EPMAP[x.u.id]=x);
const epDone=x=>!!P.g.story[x.u.id];
const nextEp=()=>EPS.find(x=>!epDone(x))||null;
const allBoss=()=>['I','II','III'].every(a=>P.g.boss[a]&&P.g.boss[a].won);
function epQids(x){return x.e.q.map(v=>typeof v==='number'?x.u.id+'q'+v:v).filter(id=>QMAP[id]);}
function clearEp(x){const g=P.g;if(g.story[x.u.id])return false;g.story[x.u.id]=dayKey();addXP(80);return true;}

function vCase(){const g=P.g,done=EPS.filter(epDone).length,nx=nextEp();const grp=V.fsTab||'BSA';
  const lines=[];EPS.forEach(x=>x.e.lines.forEach(l=>{if(l[0]===grp)lines.push({l,ok:epDone(x),x});}));
  const LO=['Cash','Receiv','Invent','Invest','Property','Operating','Intang','Goodwill','Accounts payable','Accrued lit','Bonds','Lease','Deferred','Stock','Net sales','Income from','Income tax','Basic'];const lo=t=>{const i=LO.findIndex(k=>t.indexOf(k)===0);return i<0?99:i;};lines.sort((a,b)=>lo(a.l[1])-lo(b.l[1]));
  const allBS=EPS.filter(x=>x.e.lines.some(l=>l[0]==='BSA'||l[0]==='BSL')).every(epDone);
  const fs='<div class="card"><div class="rowx"><h3 class="grow">財務諸表の完成度</h3><span class="mono" style="color:var(--bridge)">'+pct(done,EPS.length)+'%</span></div>'+
   '<div class="fstabs">'+STORY.groups.map(([k,t])=>'<button class="'+(k===grp?'on':'')+'" data-act="case-fs" data-k="'+k+'">'+t.replace('貸借対照表','BS').replace('損益計算書','PL').replace('キャッシュ・フロー計算書','CF')+'</button>').join('')+'</div>'+
   '<div class="fslines">'+lines.map(o=>'<button class="fsl'+(o.ok?' ok':'')+'" data-act="ep-open" data-id="'+o.x.u.id+'"><span class="grow en">'+esc(o.l[1])+'</span><span class="mono">'+(o.ok?esc(o.l[2]):'—')+'</span></button>').join('')+
   ((grp==='BSA'||grp==='BSL')&&allBS?'<div class="fsl tot"><span class="grow">'+(grp==='BSA'?'Total assets':'Total liabilities and equity')+'</span><span class="mono">'+STORY.totals[grp]+'</span></div>':'')+'</div>'+
   '<p class="small muted">単位: 千ドル。エピソードをクリアすると、その行に数字が入る。行をタップするとエピソードを開く。</p></div>';
  const chs=STORY.chapters.map(ch=>{const xs=EPS.filter(x=>x.ch===ch),d=xs.filter(epDone).length,cur=nx&&nx.ch===ch,open=V.caseCh===ch.n||(V.caseCh==null&&cur);const bo=g.boss[ch.area]||{};
    return '<div class="chap'+(cur?' cur':'')+(d===xs.length?' done':'')+'"><button class="chap-h" data-act="case-ch" data-n="'+ch.n+'" data-o="'+(open?1:0)+'" aria-expanded="'+(open?'true':'false')+'"><span class="chn">'+ch.n+'</span><span class="grow"><b>第'+ch.n+'章 '+ch.t+'</b><br><span class="small muted">Area '+ch.area+' ・ '+xs.length+'話 ・ '+(d===xs.length?'完了':cur?'進行中':d?'進行中':'未着手')+'</span></span><span class="mono small">'+d+'/'+xs.length+'</span></button>'+
     (open?'<div class="eplist">'+xs.map(x=>'<button class="ep'+(epDone(x)?' ok':'')+(x===nx?' nx':'')+'" data-act="ep-open" data-id="'+x.u.id+'"><span class="mono small muted">第'+x.n+'話</span><span class="grow">'+esc(x.e.subj)+'<br><span class="small muted">'+esc(x.u.t)+'</span></span>'+(epDone(x)?'<span class="chip acc">済</span>':'')+'</button>').join('')+
     '<button class="bosscard'+(bo.won?' won':'')+'" data-act="boss-intro" data-a="'+ch.area+'"><span class="bossicon">'+svgI('shield')+'</span><span class="grow"><span class="small" style="color:'+(bo.won?'var(--good)':'var(--bad)')+';font-weight:700">'+(bo.won?'撃破済み ・ 最高 '+bo.best+'%':'第'+ch.n+'章の決算ボス')+'</span><br><b>'+AREA_BOSS[ch.area]+'</b><br><span class="small muted">MCQ 10問 + TBS 1問 ・ 20分</span></span></button></div>':'')+'</div>';}).join('');
  const fin=done===EPS.length&&allBoss();
  return '<div><div class="small muted">あなたの担当案件（架空の会社）</div><h1>'+esc(STORY.company)+'</h1><div class="small muted">'+esc(STORY.desc)+'</div></div>'+fs+
  (fin?'<button class="bigbtn" data-act="ending"><b>'+(g.ending?'監査報告書をもう一度見る':'監査報告書を発行する')+'</b><span>全24話と3つの決算ボスをクリアした</span></button>':
   nx?'<button class="bigbtn" data-act="ep-open" data-id="'+nx.u.id+'"><span>次のエピソード ・ 第'+nx.ch.n+'章 第'+nx.n+'話</span><b>'+esc(nx.e.subj)+'</b><span>'+esc(nx.u.t)+' ・ 確認問題 3問 ・ 約3分</span></button>':
   '<div class="card"><b>全24話をクリアした</b><p class="small muted">残りの決算ボスを倒すと、監査報告書を発行できる。</p></div>')+chs+examInfo();}

function vEpisode(x){const e=x.e,ok=epDone(x),qs=epQids(x);const newc=CARDS.filter(c=>c.u===x.u&&!P.g.cards[c.id]).length;
  return '<div class="sess-top"><button class="iconbtn" data-act="back" aria-label="案件に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="grow small">第'+x.ch.n+'章 '+x.ch.t+' ・ 第'+x.n+'話</b><span class="mono small muted">'+esc(e.d)+'</span></div>'+
  '<h1>'+esc(e.subj)+'</h1>'+
  '<div class="mail"><div class="mail-h"><span>差出人: '+esc(e.from)+'</span><span>宛先: 監査チーム</span></div><div class="mail-b">'+e.body.map(p=>'<p>'+esc(p)+'</p>').join('')+(e.ex?'<div class="exh">'+esc(e.ex)+'</div>':'')+'</div></div>'+
  '<div class="row">'+e.tags.map(t=>'<span class="chip acc">'+esc(t)+'</span>').join('')+'</div>'+
  (ok?'<div class="mail reply"><div class="mail-h"><span>差出人: 監査チーム（あなた）</span><span>回答済み ・ '+esc(P.g.story[x.u.id])+'</span></div><div class="mail-b"><p>'+esc(e.reply)+'</p></div></div>'+
     '<div class="card"><h3>財務諸表に入った数字</h3>'+e.lines.map(l=>'<div class="rowx"><span class="grow en small">'+esc(l[1])+'</span><b class="mono">'+esc(l[2])+'</b></div>').join('')+'</div>':
   '<div class="card"><h3>クリアすると</h3>'+e.lines.map(l=>'<div class="rowx"><span class="grow small">'+STORY.groups.find(g=>g[0]===l[0])[1]+'の <b class="en">'+esc(l[1])+'</b> に数字が入る</span><span class="mono muted">—</span></div>').join('')+
     '<div class="rowx"><span class="grow small">論点カード（この単元の未入手 '+newc+'枚）</span><span class="mono" style="color:var(--bridge)">入手のチャンス</span></div><div class="rowx"><span class="grow small">経験値</span><span class="mono" style="color:var(--good)">+80 XP</span></div></div>')+
  '<button class="bigbtn" data-act="ep-start" data-id="'+x.u.id+'"><b>'+(ok?'もう一度解く':'回答を作る（確認問題 '+qs.length+'問）')+'</b><span>'+(ok?'復習として解き直す':'2問以上正解すると、経理部への回答が送られる')+'</span></button>'+
  '<button class="btn wide" data-act="unit" data-id="'+x.u.id+'">この単元の解説を読む</button>';}

function vEnding(){const g=P.g;
  return '<div class="okmark"><svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="監査報告書"><rect x="22" y="12" width="52" height="68" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="4"/><path d="M32 32h32M32 44h32M32 56h20" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="70" r="14" fill="var(--bridge)"/><path d="M60 70l4 4 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><h1>監査報告書を発行した</h1><p class="small muted">'+esc(STORY.company)+' ・ Year 1</p></div>'+
  '<div class="card">'+STORY.ending.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>'+
  '<div class="tiles"><div><b>24</b><span>クリアした話</span></div><div><b>'+cardCount()+'</b><span>論点カード</span></div><div><b>'+fmt(g.xp)+'</b><span>累計 XP</span></div></div>'+
  '<button class="btn pri wide" data-act="back">案件に戻る</button>';}

/* ============ 図鑑 ============ */
function cardCell(c){const r=cardRank(c),own=!!P.g.cards[c.id];
  if(!own)return '<button class="cc lock" data-act="card-open" data-id="'+c.id+'"><span class="mono" style="font-size:20px">?</span><span>No.'+String(c.no).padStart(3,'0')+'</span><span>'+(c.q.length?'確認問題で入手':'解説の読了で入手')+'</span></button>';
  return '<button class="cc r'+r+'" data-act="card-open" data-id="'+c.id+'"><span class="mono cn">No.'+String(c.no).padStart(3,'0')+' ・ '+RANKN[r]+'</span><b>'+esc(c.t)+'</b>'+(P.g.cards[c.id].seen?'':'<span class="newtag">NEW</span>')+'</button>';}
function vCards(){const g=P.g;const area=V.cardArea||'I';const cnt=[0,0,0,0];CARDS.forEach(c=>cnt[cardRank(c)]++);
  return '<div class="rowx"><h1 class="grow">論点カード図鑑</h1><span class="mono"><b>'+cardCount()+'</b><span class="muted"> / '+CARDS.length+'</span></span></div>'+
  '<div class="rk"><span><i class="r3"></i>金 '+cnt[3]+'</span><span><i class="r2"></i>銀 '+cnt[2]+'</span><span><i class="r1"></i>銅 '+cnt[1]+'</span></div>'+
  '<p class="small muted">確認問題に正解すると入手（銅）。関連する問題の定着度が★3で銀、★5で金に上がる。今日の目標を達成すると届く封筒からも出る。</p>'+
  '<div class="seg">'+['I','II','III'].map(a=>'<button class="'+(a===area?'on':'')+'" data-act="card-area" data-a="'+a+'">'+{I:'I 財務報告',II:'II 貸借対照表',III:'III 個別の取引'}[a]+'</button>').join('')+'</div>'+
  UNITS.filter(u=>u.area===area).map(u=>{const cs=CARDS.filter(c=>c.u===u);const own=cs.filter(c=>g.cards[c.id]).length;
    return '<div class="small muted" style="font-weight:700">'+String(u.no).padStart(2,'0')+' '+esc(u.t)+' ・ '+own+' / '+cs.length+'</div><div class="cgrid">'+cs.map(cardCell).join('')+'</div>';}).join('');}
function vCard(c){const g=P.g,own=g.cards[c.id],r=cardRank(c),st=cardStars(c);if(own&&!own.seen){own.seen=true;touch();}
  const next=r===1?'あと★'+Math.max(0,3-st)+'で銀、★5で金ランク':r===2?'あと★'+Math.max(0,5-st)+'で金ランク':'最高ランクに到達';
  return '<div class="sess-top"><button class="iconbtn" data-act="back" aria-label="図鑑に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="grow small">論点カード図鑑</b><span class="mono small muted">'+c.no+' / '+CARDS.length+'</span></div>'+
  (own?'<section class="bigcard r'+r+'"><div class="row"><span class="rtag r'+r+'">'+RANKN[r]+'</span><span class="mono small muted">No.'+String(c.no).padStart(3,'0')+'</span><span class="grow"></span><span class="small muted">Area '+c.u.area+' ・ '+String(c.u.no).padStart(2,'0')+' '+esc(c.u.t)+'</span></div><h1>'+esc(c.t)+'</h1>'+c.fig+
    (c.k.length?'<ul class="pts">'+c.k.map(k=>'<li>'+esc(k)+'</li>').join('')+'</ul>':'')+(c.tr?'<div class="trap"><b>引っかけ</b>'+esc(c.tr)+'</div>':'')+'</section>'+
    '<div class="card"><div class="rowx"><b class="grow">定着度</b>'+starHTML(st)+'</div><div class="small muted">'+next+'。'+(c.q.length?'関連する'+c.q.length+'問の定着度の平均で決まる。':'この単元の問題の定着度の平均で決まる。')+'</div></div>':
    '<section class="bigcard lock"><span class="mono" style="font-size:40px">?</span><h1>No.'+String(c.no).padStart(3,'0')+'</h1><p class="muted">Area '+c.u.area+' ・ '+esc(c.u.t)+'</p><p>'+(c.q.length?'関連する確認問題に正解すると入手できる。':'この単元の解説を読み終えると入手できる。')+'封筒から出ることもある。</p></section>')+
  (c.q.length?'<button class="btn pri wide" data-act="card-quiz" data-id="'+c.id+'">関連する問題を解く（'+c.q.length+'問）</button>':'')+
  '<button class="btn wide" data-act="card-read" data-id="'+c.id+'">解説の節を読む</button>';}

/* ============ 封筒の画面 ============ */
function vEnvelope(r){const it=r.items;
  return '<div class="okmark"><div class="small muted">'+(r.gold?'7日連続の達成ボーナス':'今日の目標を達成した')+'</div><h1>'+(r.gold?'金の封筒を開けた':'封筒を開けた')+'</h1>'+
  '<svg class="pop" width="150" height="98" viewBox="0 0 160 104" role="img" aria-label="開いた封筒"><path d="M8 40 L80 6 L152 40" fill="var(--surface)" stroke="var(--bridge)" stroke-width="2" stroke-linejoin="round"/><rect x="8" y="40" width="144" height="60" rx="6" fill="var(--surface)" stroke="var(--bridge)" stroke-width="2"/><path d="M8 44 L80 78 L152 44" fill="none" stroke="var(--bridge)" stroke-width="2" stroke-linejoin="round"/><circle cx="80" cy="78" r="9" fill="var(--bridge)"/></svg></div>'+
  '<div class="envitems">'+it.map(x=>x.t==='card'?'<button class="envcard pop" data-act="card-open" data-id="'+x.c.id+'"><span class="row"><span class="newtag">NEW</span><span class="mono small muted">No.'+String(x.c.no).padStart(3,'0')+'</span></span><b>'+esc(x.c.t)+'</b><span class="small muted">Area '+x.c.u.area+' ・ '+esc(x.c.u.t)+'</span><span class="small" style="color:#d39a6a;font-weight:700">銅ランクで入手</span></button>':
    x.t==='frz'?'<div class="envmini pop"><b>お休み券</b><span class="mono" style="color:var(--bridge)">+1枚</span></div>':'<div class="envmini pop"><b>ボーナス</b><span class="mono" style="color:var(--good);font-size:18px">+'+x.n+' XP</span></div>').join('')+'</div>'+
  '<div class="card small"><b>封筒について</b><p>中身は、読み終えた単元の論点カードから主に選ばれる。7日連続で目標を達成すると、カードが2枚入った金の封筒になる。</p></div>'+
  (P.g.env+P.g.envGold>0?'<button class="btn pri wide" data-act="env-open">次の封筒を開ける（残り'+(P.g.env+P.g.envGold)+'通）</button>':'')+
  '<button class="btn wide" data-act="env-close">閉じる</button>';}
