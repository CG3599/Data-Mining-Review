(() => {
 const cfg=globalThis.DM_SYNC_CONFIG||{};
 const configured=/^https:\/\/.+\.supabase\.co$/.test(cfg.url||'')&&!String(cfg.publishableKey||'').includes('SUPABASE_');
 const notePrefix='dm.personal-note.v1.';
 const progressKey='dm.course.chapter-progress.v1';
 const metaKey='dm.cloud-sync.meta.v1';
 const backupKey='dm.cloud-sync.conflicts.v1';
 const deviceKey='dm.cloud-sync.device.v1';
 const syncable=k=>k===progressKey||k.startsWith(notePrefix);
 let client=null,session=null,channel=null,syncTimer=0,busy=false,lastError='',lastSynced='';
 let deviceId='';
 try{deviceId=localStorage.getItem(deviceKey)||crypto.randomUUID();localStorage.setItem(deviceKey,deviceId)}catch{deviceId='browser-'+Math.random().toString(36).slice(2)}

 const safeJSON=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'')||fallback}catch{return fallback}};
 const meta=safeJSON(metaKey,{});
 const backups=safeJSON(backupKey,[]);
 const saveJSON=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
 const localItems=()=>{const out=new Map();try{for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(syncable(key))out.set(key,localStorage.getItem(key)||'')}}catch{}return out};
 const setLocal=(key,value)=>{try{value?localStorage.setItem(key,value):localStorage.removeItem(key)}catch{};document.dispatchEvent(new CustomEvent('dm-cloud-state-applied',{detail:{key,value}}))};
 const rememberConflict=(key,value,source)=>{if(!value)return;backups.unshift({key,value,source,savedAt:new Date().toISOString()});backups.splice(30);saveJSON(backupKey,backups)};
 const isNote=k=>k.startsWith(notePrefix);
 const mergeValues=(key,local,remote)=>{
  if(local===remote)return local;
  if(key===progressKey){const a=safeArray(local),b=safeArray(remote);return JSON.stringify([...new Set([...a,...b])])}
  if(isNote(key)&&local&&remote){rememberConflict(key,remote,'雲端版本');return local+'\n\n—— 跨裝置合併的雲端筆記 ——\n'+remote}
  return local||remote;
 };
 const safeArray=value=>{try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed:[]}catch{return[]}};
 const emitStatus=()=>document.dispatchEvent(new CustomEvent('dm-cloud-sync-status',{detail:getState()}));
 const getState=()=>({configured,signedIn:!!session,busy,error:lastError,lastSynced,email:session?.user?.email||'',backupCount:backups.length});
 const setStatus=(state,error='')=>{busy=state==='syncing';lastError=error;if(state==='synced')lastSynced=new Date().toISOString();renderStatus();emitStatus()};

 async function upsert(key,value){
  if(!session)return;
  const row={user_id:session.user.id,item_key:key,value,device_id:deviceId,updated_at:new Date().toISOString()};
  const {error}=await client.from('study_state').upsert(row,{onConflict:'user_id,item_key'});
  if(error)throw error;
  meta[key]={value,updatedAt:row.updated_at};saveJSON(metaKey,meta);
 }
 async function remove(key){
  if(!session)return;
  const {error}=await client.from('study_state').delete().eq('user_id',session.user.id).eq('item_key',key);
  if(error)throw error;
  delete meta[key];saveJSON(metaKey,meta);
 }
 async function syncAll(){
  if(!session||busy)return;
  setStatus('syncing');
  try{
   const {data,error}=await client.from('study_state').select('item_key,value,updated_at,device_id').eq('user_id',session.user.id);
   if(error)throw error;
   const remote=new Map((data||[]).map(row=>[row.item_key,row]));
   const local=localItems();
   for(const [key,row] of remote){
    if(!syncable(key))continue;
    const localValue=local.get(key)||'';
    let value=row.value||'';
    if(localValue&&localValue!==value){
     const known=meta[key];
     if(known?.value===localValue)value=row.value;
     else if(known?.value===row.value)value=localValue;
     else value=mergeValues(key,localValue,row.value);
    }else if(localValue)value=localValue;
    if(value!==localValue)setLocal(key,value);
    if(value!==row.value)await upsert(key,value);
    else{meta[key]={value,updatedAt:row.updated_at};saveJSON(metaKey,meta)}
    local.delete(key);
   }
   for(const [key,value] of local)if(value)await upsert(key,value);
   lastError='';setStatus('synced');refreshVisibleNotes();
  }catch(error){setStatus('error',error?.message||'同步失敗，稍後會自動重試。')}
 }
 function queueChange(key,value){
  if(!syncable(key))return;
  meta[key]={value,updatedAt:new Date().toISOString(),dirty:true};saveJSON(metaKey,meta);
  clearTimeout(syncTimer);
  syncTimer=setTimeout(async()=>{if(!session)return;setStatus('syncing');try{value?await upsert(key,value):await remove(key);setStatus('synced')}catch(error){setStatus('error',error?.message||'同步失敗，已保留在本機。')}},900);
 }
 function refreshVisibleNotes(){document.querySelectorAll('course-note').forEach(el=>el.reloadFromStorage?.());if(typeof rail==='function')rail(typeof weekNumber==='function'?weekNumber():1)}
 async function subscribe(){
  if(channel)await client.removeChannel(channel);
  if(!session)return;
  channel=client.channel('study-state-'+session.user.id).on('postgres_changes',{event:'*',schema:'public',table:'study_state',filter:'user_id=eq.'+session.user.id},payload=>{
   if(payload.new?.device_id===deviceId)return;
   clearTimeout(syncTimer);syncTimer=setTimeout(syncAll,250);
  }).subscribe();
 }

 function installUI(){
  const header=document.querySelector('main>header');if(!header||document.querySelector('#sync-button'))return;
  const wrap=document.createElement('span');wrap.className='header-actions';
  const term=header.querySelector('.term');if(term)wrap.append(term);
  wrap.insertAdjacentHTML('beforeend','<button id="sync-button" class="sync-chip" type="button" aria-haspopup="dialog"><span class="sync-status-dot"></span><span data-sync-label>本機筆記</span></button>');
  header.append(wrap);
  const dialog=document.createElement('dialog');dialog.id='sync-dialog';dialog.innerHTML='<div class="sync-modal"><div class="sync-modal-head"><div><span class="kicker">CROSS-DEVICE SYNC</span><h2>跨裝置筆記同步</h2></div><button class="sync-close" type="button" aria-label="關閉">×</button></div><p class="sync-lead">電腦、手機和平板登入同一個 Email，即可看到相同筆記與已讀進度。離線時仍會先存進本機。</p><div data-sync-body></div><details class="sync-privacy"><summary>同步哪些資料？</summary><p>每頁與各章筆記、已讀章節。課程內容本身不會上傳；不同帳號之間由資料庫安全規則完全隔離。</p></details></div>';
  document.body.append(dialog);
  document.querySelector('#sync-button').onclick=()=>{renderDialog();dialog.showModal()};
  dialog.querySelector('.sync-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  renderStatus();
 }
 function renderStatus(){
  const button=document.querySelector('#sync-button'),label=button?.querySelector('[data-sync-label]');if(!button||!label)return;
  button.dataset.state=lastError?'error':busy?'syncing':session?'synced':'local';
  label.textContent=lastError?'同步待重試':busy?'正在同步':session?'已同步':'本機筆記';
  renderDialog();
 }
 function renderDialog(){
  const body=document.querySelector('[data-sync-body]');if(!body)return;
  if(!configured){body.innerHTML='<div class="sync-message warning">雲端服務正在設定中；現有筆記仍會安全保留在此瀏覽器。</div>';return}
  if(!session){body.innerHTML='<form class="sync-login"><label>Email<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label><button type="submit">寄送登入連結</button><small>第一次登入會自動匯入這台裝置現有的筆記，不會清除資料。</small><output role="status"></output></form>';body.querySelector('form').onsubmit=sendMagicLink;return}
  const time=lastSynced?new Date(lastSynced).toLocaleString('zh-TW',{hour:'2-digit',minute:'2-digit',month:'numeric',day:'numeric'}):'尚未完成';
  body.innerHTML='<div class="sync-account"><div><strong>'+escapeHTML(session.user.email||'已登入')+'</strong><small>最後同步：'+time+' · 衝突備份 '+backups.length+' 份</small></div><span class="sync-ok">'+(lastError?'待重試':'✓ 雲端同步中')+'</span></div>'+(lastError?'<p class="sync-message warning">'+escapeHTML(lastError)+'</p>':'')+'<div class="sync-actions"><button type="button" data-sync-now>立即同步</button><button type="button" class="secondary" data-sync-out>登出</button></div>';
  body.querySelector('[data-sync-now]').onclick=syncAll;
  body.querySelector('[data-sync-out]').onclick=()=>client.auth.signOut();
 }
 const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function sendMagicLink(event){
  event.preventDefault();const form=event.currentTarget,out=form.querySelector('output'),email=form.elements.email.value.trim();
  out.textContent='正在寄送…';
  const redirectTo=location.origin+location.pathname+location.search;
  const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:redirectTo}});
  out.textContent=error?error.message:'登入連結已寄出，請到 Email 點開；回到網站後會自動同步。';
 }
 async function init(){
  installUI();
  document.addEventListener('dm-local-state-change',e=>queueChange(e.detail?.key||'',e.detail?.value||''));
  window.addEventListener('online',()=>session&&syncAll());
  document.addEventListener('visibilitychange',()=>!document.hidden&&session&&syncAll());
  if(!configured||!globalThis.supabase?.createClient){renderStatus();return}
  client=globalThis.supabase.createClient(cfg.url,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  client.auth.onAuthStateChange((_event,next)=>{session=next;renderStatus();setTimeout(async()=>{await subscribe();if(session)await syncAll()},0)});
  const {data}=await client.auth.getSession();session=data.session;renderStatus();await subscribe();if(session)await syncAll();
 }
 globalThis.DMCloudSync={getState,syncAll,queueChange};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
