/* ============ 描画 ============ */
function applyTheme(){const th=P.g.theme||'dark';const el=document.documentElement;if(th==='system')el.removeAttribute('data-theme');else el.setAttribute('data-theme',th);
  try{localStorage.setItem('far-theme',th);}catch(e){}
  const dark=th==='dark'||(th==='system'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);const m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#18272a':'#ffffff');}
function render(){
  let h;const full=!!(V.run||V.quiz||V.boss);
  if(V.run)h=vRun(V.run);
  else if(V.boss)h=vBoss(V.boss);
  else if(V.bres)h=vBossResult(V.bres);
  else if(V.result)h=vResult(V.result);
  else if(V.quiz)h=vQuiz(V.quiz);
  else if(V.bossIntro)h=vBossIntro(V.bossIntro);
  else if(V.unit)h=vUnit(V.unit);
  else if(V.card)h=vCard(V.card);
  else if(V.ending)h=vEnding();
  else if(V.env)h=vEnvelope(V.env);
  else if(V.ep)h=vEpisode(V.ep);
  else h=({home:vHome,case:vCase,practice:vPractice,cards:vCards,career:vCareer,mock:vMock}[V.tab]||vHome)();
  $('#app').innerHTML=h;
  $('#tabs').style.display=full?'none':'';
  const hr=$('#hdr-right');if(hr)hr.innerHTML=hdrChip();
  document.querySelectorAll('#tabs a').forEach(a=>{const on=a.dataset.tab===V.tab;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
}
function startQuiz(ids,title,max,kind){ids=shuffle(ids);if(max)ids=ids.slice(0,max);startSession(kind||'practice',title,ids,[]);}

/* ============ 操作 ============ */
const ACT={
  goto(d){const el=document.getElementById('sec-'+d.i);if(el){let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}el.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});}},
  today(){startToday();},
  unit(d){V.unit=UNITS.find(u=>u.id===d.id);V.quiz=null;render();window.scrollTo(0,0);},
  back(){if(V.quiz){const k=V.quiz.kind;V.quiz=null;if(k!=='unit')V.unit=null;}else if(V.bres){V.bres=null;}else if(V.result){V.result=null;}else if(V.bossIntro){V.bossIntro=null;}else if(V.unit){V.unit=null;}else if(V.card){V.card=null;}else if(V.ending){V.ending=false;}else if(V.env){V.env=null;}else if(V.ep){V.ep=null;}render();window.scrollTo(0,0);},
  'toggle-done'(d){const g=P.g;if(P.lessons[d.id])delete P.lessons[d.id];else{P.lessons[d.id]=1;const nc=lessonCards(UNITS.find(u=>u.id===d.id));if(nc.length)setTimeout(()=>toast('論点カードを'+nc.length+'枚入手した'),1200);if(!g.lessonXP[d.id]){g.lessonXP[d.id]=1;addXP(30);snd('ok');toast('解説を読み終えた（+30 XP）');}checkBadges();}touch();render();},
  'quiz-unit'(d){const u=UNITS.find(x=>x.id===d.id);V.unit=u;startQuiz(u.qs.map(q=>q.id),u.t,0,'unit');},
  'quiz-due'(){const ids=dueIds();startSession('practice','期限が来た復習',ids.slice(0,20),[],{rev:new Set(ids)});},
  'quiz-rand'(){startQuiz(ALLQ,'全範囲ランダム',10);},
  'quiz-wrong'(){startQuiz(wrongIds(),'間違えた問題',20);},
  'quiz-new'(){startQuiz(newIds(),'未回答の問題',10);},
  'quiz-retry'(){const z=V.quiz;startSession(z.kind==='today'||z.kind==='episode'?'practice':z.kind,'解き直し',z.miss,[]);},
  'quiz-ja'(){V.quiz.ja=true;render();},
  'quiz-pick'(d){const z=V.quiz;if(z.picked!=null)return;z.picked=+d.i;const id=z.items[z.i].id,ok=z.picked===QMAP[id].q.a;
    let gain=0;if(ok){z.ok++;z.combo++;z.maxCombo=Math.max(z.maxCombo,z.combo);if(z.combo>P.g.maxCombo)P.g.maxCombo=z.combo;const cb=z.combo>=3?Math.min(10,(z.combo-2)*2):0;gain=10+cb;z.parts.ok+=10;z.parts.combo+=cb;}
    else{z.combo=0;gain=2;z.parts.wrong+=2;z.miss.push(id);}
    const srs=answerQ(id,ok);addXP(gain);z.xp+=gain;if(srs.nc.length){z.newCards=z.newCards.concat(srs.nc);setTimeout(()=>{snd('badge');toast('論点カードを入手: '+srs.nc.map(c=>c.t).join('、'));},600);}
    if(checkGoal()){z.goalHit=true;z.parts.goal+=50;z.xp+=50;setTimeout(()=>{snd('goal');buzz([30,60,30]);toast('今日の目標を達成（+50 XP）');},350);}
    z.newBadges=z.newBadges.concat(checkBadges());
    z.last={ok,gain,srs};if(ok){snd(z.combo>=3?'combo':'ok');buzz(15);}else{snd('ng');buzz([40,40,40]);}
    touch();render();},
  'quiz-next'(){const z=V.quiz;if(z.i+1<z.items.length){z.i++;z.picked=null;z.ja=false;z.show=false;z.last=null;}else{z.done=true;
    if(z.kind==='episode'&&!z.epChecked){z.epChecked=true;const x=EPMAP[z.ep];if(x&&z.ok>=Math.min(2,z.nq)&&clearEp(x)){z.epClear=true;z.xp+=80;z.parts.ep=80;snd('goal');buzz([30,60,30]);z.newBadges=z.newBadges.concat(checkBadges());touch();}}}
    render();window.scrollTo(0,0);},
  't-flip'(){V.quiz.show=!V.quiz.show;render();},
  't-mark'(d){const z=V.quiz,tm=TERMS[z.items[z.i].ix];const k=d.k==='1';answerT(tm.en,k);const gain=k?2:1;addXP(gain);z.xp+=gain;z.parts.terms+=gain;if(k)snd('ok');z.newBadges=z.newBadges.concat(checkBadges());touch();ACT['quiz-next']();},
  'cards-start'(d){let l=TERMS.map((t,i)=>i);if(d.mode==='todo')l=l.filter(i=>!P.cards[TERMS[i].en]);l=shuffle(l).slice(0,20);if(!l.length)return;startSession('terms','用語カード',[],l);},
  'case-fs'(d){V.fsTab=d.k;render();},
  'case-ch'(d){V.caseCh=d.o==='1'?-1:+d.n;render();},
  'case-go'(){V.quiz=null;V.ep=null;V.unit=null;if(location.hash!=='#case')location.hash='#case';else route();},
  'ep-open'(d){V.ep=EPMAP[d.id];V.card=null;V.env=null;V.bres=null;V.bossIntro=null;render();window.scrollTo(0,0);},
  'ep-start'(d){const x=EPMAP[d.id];startSession('episode','第'+x.ch.n+'章 第'+x.n+'話',epQids(x),[],{ep:x.u.id});},
  'card-open'(d){if(V.quiz&&V.quiz.done)V.quiz=null;V.bres=null;V.card=CARDMAP[d.id];V.unit=null;render();window.scrollTo(0,0);},
  'card-area'(d){V.cardArea=d.a;render();},
  'card-quiz'(d){const c=CARDMAP[d.id];startSession('card',c.t,c.q,[]);},
  'card-read'(d){const c=CARDMAP[d.id];V.unit=c.u;render();setTimeout(()=>{const el=document.getElementById('sec-'+c.si);if(el)el.scrollIntoView({block:'start'});},30);},
  'env-open'(){const g=P.g;if(g.env+g.envGold<=0)return;if(V.quiz&&V.quiz.done)V.quiz=null;V.bres=null;V.card=null;V.env=openEnvelope(g.envGold>0);render();window.scrollTo(0,0);},
  'env-close'(){V.env=null;render();window.scrollTo(0,0);},
  ending(){const g=P.g;if(!g.ending){g.ending=dayKey();addXP(500);snd('up');buzz([30,60,30,60,30]);checkBadges();touch();}V.ending=true;render();window.scrollTo(0,0);},
  'boss-intro'(d){V.bossIntro=d.a;render();window.scrollTo(0,0);},
  'boss-start'(d){V.bres=null;V.bossIntro=null;startBoss(d.a);},
  'boss-pick'(d){const b=V.boss;if(b.picked!=null)return;b.picked=+d.i;const id=b.ids[b.i],ok=b.picked===QMAP[id].q.a;const sr=answerQ(id,ok);if(sr.nc.length)setTimeout(()=>toast('論点カードを入手: '+sr.nc.map(c=>c.t).join('、')),600);
    if(ok){b.ok++;b.hp-=8;b.combo++;const gain=10+(b.combo>=3?Math.min(10,(b.combo-2)*2):0);addXP(gain);b.xp+=gain;snd('hit');buzz(25);}else{b.combo=0;b.miss.push(id);addXP(2);b.xp+=2;snd('ng');buzz([40,40,40]);}
    if(checkGoal())setTimeout(()=>{snd('goal');toast('今日の目標を達成（+50 XP）');},400);
    b.last={ok,d:8};checkBadges();touch();render();},
  'boss-next'(){const b=V.boss;b.last=null;if(b.i+1<b.ids.length){b.i++;b.picked=null;}else if(b.tbs){b.phase='tbs';}else{finishBoss();return;}render();window.scrollTo(0,0);},
  'boss-item'(d){const b=V.boss;b.tbsAns[+d.j]=b.tbsAns[+d.j]===+d.i?null:+d.i;render();},
  'boss-tbs'(){const b=V.boss;gradeBossTbs(b);if(b.tbsOk)snd('hit');finishBoss();},
  'mock-start'(d){startMock(d.id);},
  'mock-ask'(d){V.ask=d.id||null;render();},
  'mock-del'(d){delete MOCKS[d.id];delete P.results[d.id];P.del=P.del||{};P.del[d.id]=1;V.ask=null;touch();render();},
  'mock-paste'(){const t=$('#mock-paste').value.trim();if(!t){V.imp={ok:false,msgs:['貼り付け欄が空である。']};render();return;}importText(t);},
  'copy-tpl'(){const ta=$('#tpl'),msg=$('#copy-msg');const done=()=>{msg.textContent='コピーした';};const fb=()=>{ta.focus();ta.select();msg.textContent='選択した。長押しまたは Ctrl+C でコピーできる';};
    try{navigator.clipboard.writeText(ta.value).then(done,fb);}catch(e){fb();}},
  'run-pick'(d){const r=V.run;r.ans[r.i]=r.ans[r.i]===+d.i?null:+d.i;render();},
  'run-item'(d){const r=V.run;const a=r.ans[r.i];a[+d.j]=a[+d.j]===+d.i?null:+d.i;render();},
  'run-go'(d){V.run.i=+d.i;V.run.confirm=V.run.quit=false;render();},
  'run-prev'(){if(V.run.i>0)V.run.i--;render();window.scrollTo(0,0);},
  'run-next'(){if(V.run.i<V.run.m.questions.length-1)V.run.i++;render();window.scrollTo(0,0);},
  'run-flag'(){const r=V.run;if(r.flag[r.i])delete r.flag[r.i];else r.flag[r.i]=1;render();},
  'run-confirm'(){V.run.confirm=true;render();},
  'run-quit'(){V.run.quit=true;render();},
  'run-cancel'(){V.run.confirm=V.run.quit=false;render();},
  'run-submit'(){finishMock();},
  'run-quit-yes'(){clearInterval(V.run.tm);V.run=null;render();window.scrollTo(0,0);},
  'bk-export'(){exportBackup();},
  'bk-show'(){V.bk={ok:false,msg:'',txt:JSON.stringify(backupData())};render();},
  'bk-copy'(){const ta=$('#bk-txt');try{navigator.clipboard.writeText(ta.value).then(()=>{V.bk.msg='コピーした。';V.bk.ok=true;render();},()=>{ta.focus();ta.select();});}catch(e){ta.focus();ta.select();}},
  'bk-cancel'(){V.bk=null;render();},
  'bk-apply'(){const o=V.bk.pending;P=Object.assign(PDEF(),o.progress);P.ts=Date.now();MOCKS=o.mocks||{};ensureG();migrateCards();applyTheme();saveLocal();V.bk={ok:true,msg:'バックアップを読み込んだ。'};render();}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;const f=ACT[el.dataset.act];if(f)f(el.dataset);});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='term-q'){$('#term-list').innerHTML=termRows(t.value.trim());}
  else if(t.dataset.in==='num'&&V.run){V.run.ans[V.run.i]=t.value;}
  else if(t.dataset.in==='item'&&V.run){V.run.ans[V.run.i][+t.dataset.j]=t.value;}
  else if(t.dataset.in==='bossitem'&&V.boss){V.boss.tbsAns[+t.dataset.j]=t.value;}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.set){const g=P.g,k=t.dataset.set;let v=t.type==='checkbox'?t.checked:t.value;if(k==='goal'||k==='wdays')v=+v;g[k]=v;if(k==='theme')applyTheme();if(k==='goal'){const d=dayRec(dayKey());if(!d.done&&d.n>=g.goal)checkGoal();}touch();if(k==='sound'&&v)snd('ok');render();return;}
  if(t.id==='bk-file'&&t.files&&t.files[0]){const fr=new FileReader();fr.onload=()=>readBackup(String(fr.result));fr.onerror=()=>{V.bk={ok:false,msg:'ファイルを読み込めなかった。'};render();};fr.readAsText(t.files[0]);t.value='';return;}
  if(t.id==='mock-file'&&t.files&&t.files[0]){const fr=new FileReader();fr.onload=()=>importText(String(fr.result));fr.onerror=()=>{V.imp={ok:false,msgs:['ファイルを読み込めなかった。貼り付け欄を使う方法もある。']};render();};fr.readAsText(t.files[0]);}});
const TABS=['home','case','practice','cards','career','mock'],ALIAS={learn:'case',map:'case',terms:'practice'};
function route(){let t=(location.hash||'').replace('#','');t=ALIAS[t]||t;if(V.run||V.quiz||V.boss)return;V.tab=TABS.indexOf(t)>=0?t:'home';V.unit=V.result=V.bres=V.bossIntro=V.ep=V.card=V.env=null;V.ending=false;V.imp=null;V.ask=null;V.bk=null;render();window.scrollTo(0,0);}
window.addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('#tabs a,#hdr-right a');if(a&&a.getAttribute('href')===location.hash&&!V.run&&!V.quiz&&!V.boss){e.preventDefault();route();}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&P.g){applyFreezes();if(!V.quiz&&!V.run&&!V.boss)render();}});
window.addEventListener('online',()=>{const hr=$('#hdr-right');if(hr)hr.innerHTML=hdrChip();});window.addEventListener('offline',()=>{const hr=$('#hdr-right');if(hr)hr.innerHTML=hdrChip();});

/* ============ 起動 ============ */
loadLocal();ensureG();migrateCards();applyTheme();applyFreezes();checkBadges();saveLocal();route();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});}
