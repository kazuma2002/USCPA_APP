/* ============ バックアップ ============ */
function vBackup(){
  const b=V.bk||{};
  return '<div class="card"><h3>データのバックアップ</h3><p class="small muted">学習の進捗と追加した模試は、この端末のブラウザに保存されている。機種変更やブラウザのデータ削除に備えて、ときどき書き出しておくとよい。</p>'+
  '<div class="row"><button class="btn grow" data-act="bk-export">書き出す</button><label class="btn grow" for="bk-file">読み込む</label></div><input id="bk-file" type="file" accept=".json,application/json,text/plain" hidden>'+
  (b.pending?'<div class="fb ng"><b class="ng">読み込むと、この端末の現在のデータは置き換わる。</b><p class="small">ファイルの内容: 学習済み単元 '+Object.keys(b.pending.progress.lessons||{}).length+'・解いた問題 '+Object.keys(b.pending.progress.q||{}).length+'・追加した模試 '+Object.keys(b.pending.mocks||{}).length+'（'+esc((b.pending.exportedAt||'').slice(0,10))+' 書き出し）</p><div class="row" style="margin-top:8px"><button class="btn danger grow" data-act="bk-apply">置き換える</button><button class="btn grow" data-act="bk-cancel">やめる</button></div></div>':'')+
  (b.msg?'<div class="fb '+(b.ok?'ok':'ng')+'"><p class="small">'+esc(b.msg)+'</p></div>':'')+
  (b.txt?'<label for="bk-txt" class="small muted">書き出した内容（ダウンロードできない場合は、全選択してコピーし、メモなどに保存する）</label><textarea class="field" id="bk-txt" readonly>'+esc(b.txt)+'</textarea><button class="btn sm" data-act="bk-copy">内容をコピー</button>':'')+
  (b.ok&&b.txt?'':(b.ok||b.pending?'':'<button class="btn sm ghost" data-act="bk-show">書き出す内容をテキストで表示</button>'))+'</div>';
}
function backupData(){return {app:'far-gakushucho',version:1,exportedAt:new Date().toISOString(),progress:P,mocks:MOCKS};}
async function exportBackup(){
  const txt=JSON.stringify(backupData()),name='far-backup-'+new Date().toISOString().slice(0,10)+'.json';
  try{
    const file=new File([txt],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[file]})&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){
      await navigator.share({files:[file],title:'FAR学習帳のバックアップ'});
      V.bk={ok:true,msg:'「'+name+'」を共有した。ファイルアプリやクラウドに保存しておく。'};render();return;
    }
  }catch(e){if(e&&e.name==='AbortError'){return;}}
  try{
    const url=URL.createObjectURL(new Blob([txt],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
    V.bk={ok:true,msg:'「'+name+'」を書き出した。ダウンロードされない場合は「書き出す内容をテキストで表示」を使う。'};
  }catch(e){V.bk={ok:false,msg:'ファイルとして書き出せなかった。下の内容をコピーして保存する。',txt};}
  render();
}
function readBackup(text){
  let o;try{o=JSON.parse(text);}catch(e){V.bk={ok:false,msg:'JSONとして読み取れない。書き出したファイルをそのまま選ぶ。'};render();return;}
  if(!o||o.app!=='far-gakushucho'||!o.progress||typeof o.progress!=='object'){V.bk={ok:false,msg:'FAR学習帳のバックアップファイルではない。模試の追加は「模試」タブで行う。'};render();return;}
  const ms={};Object.keys(o.mocks||{}).forEach(k=>{if(!validateMock(o.mocks[k]).length)ms[k]=o.mocks[k];});
  o.mocks=ms;V.bk={pending:o};render();
}
