/* ============ 模試 ============ */
function allMocks(){const o={sample:SAMPLE};Object.keys(MOCKS).forEach(k=>o[k]=MOCKS[k]);return o;}
function countItems(m){return m.questions.reduce((s,q)=>s+(q.type==='tbs'?q.items.length:1),0);}
function validateMock(o){
  const e=[];
  if(!o||typeof o!=='object'||Array.isArray(o))return ['最上位は { } で囲んだオブジェクトにする。'];
  if(typeof o.title!=='string'||!o.title.trim())e.push('title（模試名）がない。');
  if(o.timeLimitMinutes!=null&&(typeof o.timeLimitMinutes!=='number'||o.timeLimitMinutes<0))e.push('timeLimitMinutes は0以上の数値にする（0または省略で時間制限なし）。');
  if(!Array.isArray(o.questions)||!o.questions.length){e.push('questions（問題の配列）がない、または空である。');return e;}
  o.questions.forEach((q,i)=>{
    const n='問題'+(i+1)+': ';
    if(!q||typeof q!=='object'){e.push(n+'オブジェクトではない。');return;}
    const t=q.type||'mcq';
    if(typeof q.question!=='string'||!q.question.trim())e.push(n+'question（問題文）がない。');
    if(t==='mcq'){
      if(!Array.isArray(q.choices)||q.choices.length<2)e.push(n+'choices は2個以上の配列にする。');
      else if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length)e.push(n+'answer は正解の選択肢の番号にする（先頭が0）。');
    }else if(t==='numeric'){
      if(typeof q.answer!=='number')e.push(n+'answer は数値にする（引用符なし）。');
    }else if(t==='tbs'){
      if(!Array.isArray(q.items)||!q.items.length)e.push(n+'items（解答欄の配列）がない。');
      else q.items.forEach((it,j)=>{const m=n+'解答欄'+(j+1)+': ';
        if(!it||typeof it.label!=='string')e.push(m+'label がない。');
        else if(it.type==='choice'){if(!Array.isArray(it.choices)||!Number.isInteger(it.answer)||it.answer<0||it.answer>=it.choices.length)e.push(m+'choices と answer（番号）を確認する。');}
        else if(typeof it.answer!=='number')e.push(m+'answer は数値にする。type は numeric か choice。');});
    }else e.push(n+'type は mcq / numeric / tbs のいずれかにする。');
  });
  return e;
}
function importText(txt){
  let o;
  try{o=JSON.parse(txt);}catch(err){V.imp={ok:false,msgs:['JSONとして読み取れない: '+err.message,'カンマの過不足や引用符（" "）を確認する。']};render();return;}
  const errs=validateMock(o);
  if(errs.length){V.imp={ok:false,msgs:errs.slice(0,8).concat(errs.length>8?['ほか'+(errs.length-8)+'件']:[])};render();return;}
  o.questions.forEach(q=>{if(!q.type)q.type='mcq';});
  const id='m'+Date.now().toString(36);
  MOCKS[id]=o;saveLocal();pushMock(id);
  V.imp={ok:true,msgs:['「'+o.title+'」を追加した（'+o.questions.length+'問）。']};render();
}
function vMock(){
  const ms=allMocks();
  const list=Object.keys(ms).map(id=>{const m=ms[id],rs=(P.results[id]||[]),last=rs[rs.length-1];
    return '<div class="rule"><div><div class="row"><div class="grow"><h2>'+esc(m.title)+'</h2><div class="small muted">'+m.questions.length+'問（採点箇所 '+countItems(m)+'）・'+(m.timeLimitMinutes?m.timeLimitMinutes+'分':'時間制限なし')+(id==='sample'?'・見本':'')+'</div>'+(m.description?'<div class="small">'+esc(m.description)+'</div>':'')+
    (last?'<div class="small">前回: <b class="en">'+pct(last.s,last.m)+'%</b>（'+last.s+'/'+last.m+'・'+new Date(last.d).toLocaleDateString('ja-JP')+'）・受験'+rs.length+'回</div>':'')+'</div></div>'+
    '<div class="row" style="margin:8px 0 10px"><button class="btn pri grow" data-act="mock-start" data-id="'+id+'">開始する</button>'+(id!=='sample'?(V.ask===id?'<button class="btn danger" data-act="mock-del" data-id="'+id+'">本当に削除</button><button class="btn" data-act="mock-ask" data-id="">やめる</button>':'<button class="btn" data-act="mock-ask" data-id="'+id+'">削除</button>'):'')+'</div></div></div>';}).join('');
  const tpl=JSON.stringify(SAMPLE,null,2);
  return '<h1>模試</h1><p class="small muted">JSONファイルを読み込むと模試を追加できる。追加した模試と受験結果は保存される。</p>'+
  '<div class="card"><h3>模試一覧</h3>'+list+'</div>'+
  '<div class="card"><h3>模試を追加する</h3><label for="mock-file" class="small">JSONファイルを選ぶ</label><input class="field" id="mock-file" type="file" accept=".json,application/json,text/plain">'+
  '<label for="mock-paste" class="small">または、JSONを貼り付ける</label><textarea class="field" id="mock-paste" spellcheck="false" placeholder=\'{ "title": "FAR 模試 第1回", "questions": [ ... ] }\'></textarea><button class="btn wide" data-act="mock-paste">貼り付けたJSONを追加</button>'+
  (V.imp?'<div class="fb '+(V.imp.ok?'ok':'ng')+'"><b class="'+(V.imp.ok?'ok':'ng')+'">'+(V.imp.ok?'追加完了':'追加できなかった')+'</b>'+V.imp.msgs.map(m=>'<p class="small">'+esc(m)+'</p>').join('')+'</div>':'')+'</div>'+
  '<div class="card"><h3>JSONの書式</h3><div class="scroll"><table><thead><tr><th>キー</th><th>内容</th></tr></thead><tbody>'+
  '<tr><td class="en">title</td><td>模試名（必須）</td></tr><tr><td class="en">description</td><td>説明（任意）</td></tr><tr><td class="en">timeLimitMinutes</td><td>制限時間（分）。0または省略で無制限</td></tr><tr><td class="en">questions</td><td>問題の配列（必須）</td></tr>'+
  '<tr><td class="en">type</td><td><span class="en">mcq</span> 四択など／<span class="en">numeric</span> 数値入力／<span class="en">tbs</span> 資料付きの複数解答欄。省略時は mcq</td></tr>'+
  '<tr><td class="en">question</td><td>問題文（必須）</td></tr><tr><td class="en">choices / answer</td><td>mcq: 選択肢の配列と、正解の番号（先頭が0）</td></tr><tr><td class="en">answer / tolerance</td><td>numeric: 正解の数値と許容誤差（省略時0）</td></tr>'+
  '<tr><td class="en">exhibits</td><td>tbs: 資料の配列。各要素は title と text</td></tr><tr><td class="en">items</td><td>tbs: 解答欄の配列。label、type（numeric / choice）、answer。choice は choices も必要</td></tr>'+
  '<tr><td class="en">area / topic</td><td>分野名（任意）。結果画面で分野別に集計する</td></tr><tr><td class="en">explanation</td><td>解説（任意）</td></tr></tbody></table></div>'+
  '<details><summary>見本のJSONを表示（サンプル模試と同じ内容）</summary><textarea class="field" id="tpl" readonly style="min-height:260px;margin-top:8px">'+esc(tpl)+'</textarea><button class="btn sm" data-act="copy-tpl" style="margin-top:8px">見本をコピー</button> <a class="small" href="mock/far-mock-sample.json" download="far-mock-sample.json">見本をファイルでダウンロード</a> <span class="small muted" id="copy-msg"></span></details></div>';
}
function parseNum(s){if(typeof s!=='string')return NaN;let t=s.replace(/[$,\s]/g,''),neg=false;if(/^\(.*\)$/.test(t)){neg=true;t=t.slice(1,-1);}if(t==='')return NaN;const v=Number(t);return neg?-v:v;}
function numOk(input,ans,tol){const v=parseNum(input);return !isNaN(v)&&Math.abs(v-ans)<=(typeof tol==='number'?tol:0)+1e-9;}
function isAnswered(q,a){if(q.type==='tbs')return Array.isArray(a)&&q.items.every((it,j)=>a[j]!=null&&a[j]!=='');return a!=null&&a!=='';}
function grade(m,ans){
  let s=0,mx=0;const per=[],areas={};
  m.questions.forEach((q,i)=>{const a=ans[i];let p=0,pm=1,parts=null;
    if(q.type==='mcq')p=a===q.answer?1:0;
    else if(q.type==='numeric')p=numOk(a,q.answer,q.tolerance)?1:0;
    else{pm=q.items.length;parts=q.items.map((it,j)=>{const v=a?a[j]:null;return it.type==='choice'?v===it.answer:numOk(v,it.answer,it.tolerance);});p=parts.filter(Boolean).length;}
    s+=p;mx+=pm;per.push({p,pm,parts});const k=q.area||'分野指定なし';areas[k]=areas[k]||{s:0,m:0};areas[k].s+=p;areas[k].m+=pm;});
  return {s,mx,per,areas};
}
function clock(ms){const t=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(s).padStart(2,'0');}
function startMock(id){
  const m=allMocks()[id];if(!m)return;
  const r={id,m,i:0,ans:m.questions.map(q=>q.type==='tbs'?q.items.map(()=>null):null),flag:{},end:m.timeLimitMinutes?Date.now()+m.timeLimitMinutes*60000:0,confirm:false,quit:false};
  V.run=r;
  if(r.end)r.tm=setInterval(()=>{const el=$('#timer');const left=r.end-Date.now();if(el){el.textContent=clock(left);el.classList.toggle('low',left<300000);}if(left<=0)finishMock();},1000);
  render();window.scrollTo(0,0);
}
function finishMock(){
  const r=V.run;if(!r)return;clearInterval(r.tm);
  const g=grade(r.m,r.ans);
  const arr=(P.results[r.id]=P.results[r.id]||[]);arr.push({d:Date.now(),s:g.s,m:g.mx});while(arr.length>5)arr.shift();touch();if(typeof onMockDone==='function')onMockDone(g);
  V.result={m:r.m,ans:r.ans,g};V.run=null;render();window.scrollTo(0,0);
}
function exhibits(q){return (q.exhibits||[]).map(x=>'<div><div class="small muted">'+esc(x.title||'Exhibit')+'</div><div class="exh">'+esc(x.text)+'</div></div>').join('');}
function vRun(r){
  const m=r.m,q=m.questions[r.i],a=r.ans[r.i],n=m.questions.length;
  const un=m.questions.filter((x,i)=>!isAnswered(x,r.ans[i])).length;
  let body='';
  if(q.type==='mcq')body='<div class="choices">'+q.choices.map((c,i)=>'<button class="choice'+(a===i?' sel':'')+'" data-act="run-pick" data-i="'+i+'"><span class="k">'+String.fromCharCode(65+i)+'</span><span>'+esc(c)+'</span></button>').join('')+'</div>';
  else if(q.type==='numeric')body='<label for="run-num" class="small muted">解答（数値'+(q.unit?'・単位 '+esc(q.unit):'')+'）</label><input class="field en" id="run-num" inputmode="decimal" autocomplete="off" data-in="num" value="'+esc(a||'')+'">';
  else body=q.items.map((it,j)=>'<div><div class="small"><b>'+esc(it.label)+'</b></div>'+(it.type==='choice'?'<div class="choices">'+it.choices.map((c,i)=>'<button class="choice'+(a[j]===i?' sel':'')+'" data-act="run-item" data-j="'+j+'" data-i="'+i+'"><span>'+esc(c)+'</span></button>').join('')+'</div>':'<input class="field en" id="run-it-'+j+'" inputmode="decimal" autocomplete="off" data-in="item" data-j="'+j+'" value="'+esc(a[j]||'')+'" aria-label="'+esc(it.label)+'">')+'</div>').join('');
  return '<div class="row"><div class="grow"><b>'+esc(m.title)+'</b></div>'+(r.end?'<span class="timer" id="timer">'+clock(r.end-Date.now())+'</span>':'')+'</div>'+
  '<div class="navgrid">'+m.questions.map((x,i)=>'<button class="'+(isAnswered(x,r.ans[i])?'ans ':'')+(r.flag[i]?'flag ':'')+(i===r.i?'cur':'')+'" data-act="run-go" data-i="'+i+'" aria-label="問題'+(i+1)+'">'+(i+1)+'</button>').join('')+'</div>'+
  '<div class="card"><div class="row"><span class="en small">Q'+(r.i+1)+' / '+n+'</span>'+(q.area?'<span class="pill area">'+esc(q.area)+'</span>':'')+(q.topic?'<span class="small muted">'+esc(q.topic)+'</span>':'')+(q.type==='tbs'?'<span class="pill ext">TBS</span>':'')+'</div>'+
  (q.title?'<h2>'+esc(q.title)+'</h2>':'')+exhibits(q)+'<p class="qtext">'+esc(q.question)+'</p>'+body+
  '<div class="row"><button class="btn grow" data-act="run-prev"'+(r.i?'':' disabled')+'>‹ 前へ</button><button class="btn" data-act="run-flag">'+(r.flag[r.i]?'印を外す':'見直し印')+'</button><button class="btn grow" data-act="run-next"'+(r.i<n-1?'':' disabled')+'>次へ ›</button></div></div>'+
  (r.confirm?'<div class="card"><p><b>採点するか。</b>'+(un?'未回答が'+un+'問ある。':'全問に回答済みである。')+'</p><div class="row"><button class="btn pri grow" data-act="run-submit">採点する</button><button class="btn grow" data-act="run-cancel">解答に戻る</button></div></div>'
   :r.quit?'<div class="card"><p><b>中断するか。</b>解答は保存されない。</p><div class="row"><button class="btn danger grow" data-act="run-quit-yes">中断する</button><button class="btn grow" data-act="run-cancel">解答に戻る</button></div></div>'
   :'<div class="row"><button class="btn pri grow" data-act="run-confirm">解答を終了して採点</button><button class="btn" data-act="run-quit">中断</button></div><p class="small muted">未回答 '+un+'問・番号の下線は見直し印</p>');
}
function vResult(R){
  const g=R.g,m=R.m;
  const rev=m.questions.map((q,i)=>{const pr=g.per[i],a=R.ans[i],full=pr.p===pr.pm;let d='';
    if(q.type==='mcq')d='<p class="small">解答: '+(a==null?'未回答':esc(q.choices[a]))+'<br>正解: <b>'+esc(q.choices[q.answer])+'</b></p>';
    else if(q.type==='numeric')d='<p class="small">解答: <span class="en">'+(a?esc(a):'未回答')+'</span><br>正解: <b class="en">'+fmt(q.answer)+'</b></p>';
    else d='<div class="scroll"><table><thead><tr><th>解答欄</th><th>解答</th><th>正解</th><th></th></tr></thead><tbody>'+q.items.map((it,j)=>{const v=a[j];return '<tr><td>'+esc(it.label)+'</td><td class="en">'+(v==null||v===''?'–':(it.type==='choice'?esc(it.choices[v]):esc(v)))+'</td><td class="en"><b>'+(it.type==='choice'?esc(it.choices[it.answer]):fmt(it.answer))+'</b></td><td>'+(pr.parts[j]?'○':'×')+'</td></tr>';}).join('')+'</tbody></table></div>';
    return '<div class="card"><div class="row"><span class="en small">Q'+(i+1)+'</span><span class="pill '+(full?'same':pr.p?'ext':'new')+'">'+(full?'正解':pr.p?'部分正解 '+pr.p+'/'+pr.pm:'不正解')+'</span>'+(q.area?'<span class="small muted">'+esc(q.area)+(q.topic?'・'+esc(q.topic):'')+'</span>':'')+'</div>'+exhibits(q)+'<p class="qtext">'+esc(q.question)+'</p>'+d+(q.explanation?'<div class="fb '+(full?'ok':'ng')+'"><p class="small" style="white-space:pre-wrap">'+esc(q.explanation)+'</p></div>':'')+'</div>';}).join('');
  return '<h1>採点結果</h1><div class="card"><p class="muted">'+esc(m.title)+'</p><div class="big">'+pct(g.s,g.mx)+'%</div><p>'+g.s+' / '+g.mx+' 点（解答欄1つにつき1点）</p><p class="small muted">本試験は難易度で重み付けした換算スコア（75以上で合格）で判定されるため、この正答率とは一致しない。目安として用いる。</p>'+
  '<div class="scroll"><table><thead><tr><th>分野</th><th class="n">得点</th><th class="n">正答率</th></tr></thead><tbody>'+Object.keys(g.areas).map(k=>'<tr><td>'+esc(k)+'</td><td class="n">'+g.areas[k].s+'/'+g.areas[k].m+'</td><td class="n">'+pct(g.areas[k].s,g.areas[k].m)+'%</td></tr>').join('')+'</tbody></table></div>'+
  '<button class="btn pri wide" data-act="back">模試一覧に戻る</button></div><h3>問題ごとの振り返り</h3>'+rev;
}


