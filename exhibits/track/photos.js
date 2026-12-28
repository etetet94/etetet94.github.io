(() => {
'use strict';
const {icon,escape:esc,modal,media,toast,swipe,ig}=Pit;
const source=[
 ['racer','全罩式安全帽','人車外拍'],
 ['apex','直線加速','賽道日'],
 ['night','夜行','人車外拍'],
 ['prep','出發前的整備','整備日常'],
 ['corner','進彎路線','賽道日'],
 ['garage','黑銀車殼的側面','車庫'],
 ['pit','等待起跑','賽道日'],
 ['black','黑紅配色與皮衣','人車外拍'],
 ['light','夜裡的車頭燈','車庫'],
 ['team','車隊配色','人車外拍'],
 ['grid','在維修區準備出發','賽道日'],
 ['road','黑銀車身側拍','車庫'],
 ['studio','車燈與棚燈','人車外拍']
];
const postURL=id=>media(id);
const builtins=new Set(source.map(([id])=>id));
const cats=['賽道日','人車外拍','車庫','整備日常'];
const defaults=()=>source.map(([id,title,cat])=>({id,title,cat,hidden:false,credit:'',original:true}));
let state={list:defaults(),cover:'racer'},db,root,active='全部',shown=[],index=0;
const withSrc=p=>({...p,src:p.original?media(p.id):p.src});
function visible(){return state.list.filter(p=>!p.hidden).map(withSrc)}
let channel;
async function init(){
 try{
 if(!db)db=await new Promise((ok,bad)=>{
  const open=indexedDB.open('racer.photos.v1',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('gallery');
  open.onsuccess=()=>ok(open.result);open.onerror=open.onblocked=()=>bad();
 });
 const saved=await new Promise((ok,bad)=>{
  const r=db.transaction('gallery').objectStore('gallery').get('photos');
  r.onsuccess=()=>ok(r.result);r.onerror=bad;
 });
 if(saved?.list)state=saved;
 if(!channel&&typeof BroadcastChannel==='function'){
  channel=new BroadcastChannel('racer.paddock.photos');
  channel.onmessage=async()=>{await init();window.dispatchEvent(new Event('pit:updated'))};
 }
 }catch{db=null}
}
let busy=false;
async function save(next,info){
 if(busy)return false;busy=true;
 try{
 if(db)await new Promise((ok,bad)=>{
  const tx=db.transaction('gallery','readwrite');
  tx.oncomplete=ok;tx.onabort=tx.onerror=bad;
  tx.objectStore('gallery').put(next,'photos');
 });
 state=next;if(db)channel?.postMessage('update');toast(db?info:'無法儲存，只在本分頁暫存');return true;
 }catch{toast('儲存空間不足，請改用較小的照片或清出空間');return false}
 finally{busy=false}
}
function tiles(items,home=false){
 return items.map((p,i)=>`<button class="tile${p.original?' post':''}" data-photo="${p.id}" aria-label="檢視 ${esc(p.title)}"><div><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"><span>${icon('expand',21)}</span></div><strong>${home?esc(p.cat):esc(p.title)}</strong>${!home?`<small>${esc(p.cat)}${p.credit?' · '+esc(p.credit):''}</small>`:''}</button>`).join('')||'<p>這個分類還沒有公開照片。</p>';
}
function teasers(el){
 const picks=cats.map(cat=>visible().find(p=>p.cat===cat&&p.id!=='garage'&&p.id!=='light')||visible().find(p=>p.cat===cat)).filter(Boolean);
 el.innerHTML=`<div class="wrap"><div class="photoHead"><h2>影像誌 <span>PHOTO JOURNAL</span></h2><a class="lineLink" href="#photos">全部影像 ${icon('arrow',17)}</a></div><div class="album short">${tiles(picks,true)}</div></div>`;
}
function mount(el,slug){
 let pick;try{pick=decodeURIComponent(slug||'')}catch{}
 active=cats.includes(pick)?pick:'全部';
 const photos=visible().filter(p=>active==='全部'||p.cat===active);
 el.innerHTML=`<section class="wrap band photoPage"><div class="photoHead"><h1>影像誌 <span>PHOTO JOURNAL</span></h1><a class="lineLink" target="_blank" rel="noreferrer" href="${ig}">${icon('ig',17)} PHOTO LOG ${icon('upRight',17)}</a></div>
 <nav aria-label="相簿分類">${['全部',...cats].map(c=>`<a href="#photos${c==='全部'?'':'/'+c}" ${active===c?'aria-current="page"':''}>${c} <small>${visible().filter(p=>c==='全部'||p.cat===c).length}</small></a>`).join('')}</nav>
 <div class="album">${tiles(photos)}</div></section>`;
}
function view(id){
 const subset=location.hash.startsWith('#photos')?active:'全部';
 shown=visible().filter(p=>subset==='全部'||p.cat===subset);index=shown.findIndex(x=>x.id===id);
 if(index<0)return;
 const m=modal('viewer',`<div class="frame"><div class="image"></div><div class="viewrow"><button class="sq" data-b aria-label="上一張">${icon('back')}</button><div class="info" aria-live="polite"></div><button class="sq" data-f aria-label="下一張">${icon('arrow')}</button></div></div>`);

 const step=d=>{
  index=(index+d+shown.length)%shown.length;const p=shown[index];
  m.querySelector('.image').innerHTML=`<img src="${p.src}" alt="${esc(p.title)}">`;
  m.querySelector('.info').innerHTML=`<strong>${esc(p.title)}</strong><small>${index+1} / ${shown.length}　${p.cat}${p.credit?'　攝影 '+esc(p.credit):''}${p.original?`　<a href="${postURL(p.id)}" rel="noreferrer" target="_blank">開啟插圖 ↗</a>`:''}</small>`;
 };
 m.querySelector('[data-b]').onclick=()=>step(-1);
 m.querySelector('[data-f]').onclick=()=>step(1);
 m.querySelectorAll('[data-b],[data-f]').forEach(b=>b.disabled=shown.length<2);
 swipe(m.querySelector('.image'),step);
 function key(e){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
 m.addEventListener('keydown',key);m.addEventListener('close',()=>{m.removeEventListener('keydown',key)},{once:true});
 step(0);
}
function manage(el){
 root=el;
 root.innerHTML=`<div class="adminHead"><h2>照片與封面</h2><button id="newPic" class="btn red">${icon('plus',18)}新增照片</button></div>
 <p class="tip">可更換首頁第一張封面、調整相簿順序或隱藏照片。上傳前請確認擁有使用許可。${!db?'此瀏覽器無法持久儲存，重新開啟後變更將消失。':''}</p>
 <div class="picRows">${state.list.map((p,i)=>`<div class="pentry" data-id="${p.id}"><img alt="" src="${withSrc(p).src}"><div><strong>${esc(p.title)}</strong><small>${p.cat}${p.credit?' · '+esc(p.credit):''}${p.hidden?' · 已隱藏':''}</small></div><div class="pcontrols">
 <button data-act="cover" ${p.id===state.cover?'disabled class="chosen"':''}>${p.id===state.cover?'首頁封面':'設為封面'}</button><button data-act="toggle">${p.hidden?'顯示':'隱藏'}</button><button data-act="edit">編輯</button><button aria-label="上移 ${esc(p.title)}" data-act="prev" ${i===0?'disabled':''}>${icon('up',16)}</button><button aria-label="下移 ${esc(p.title)}" data-act="next" ${i===state.list.length-1?'disabled':''}>${icon('down',16)}</button>${builtins.has(p.id)?'':`<button data-act="delete" aria-label="刪除照片">${icon('trash',16)}</button>`}</div></div>`).join('')}</div>`;
 el.querySelector('#newPic').onclick=()=>edit();
 el.onclick=async e=>{
  const button=e.target.closest('[data-act]');if(!button||busy)return;
  const id=button.closest('[data-id]').dataset.id,cmd=button.dataset.act;
  const list=state.list.map(x=>({...x})),i=list.findIndex(p=>p.id===id),p=list[i];let cover=state.cover;
  if(cmd==='edit')return edit(p);
  if(cmd==='delete'&&!builtins.has(id)){
   const m=modal('copybox',`<h2>刪除「${esc(p.title)}」？</h2><p>此瀏覽器的這張上傳照片會被移除。</p><div class="actions"><button class="btn" data-close>取消</button><button class="btn red" id="ok">刪除照片</button></div>`);
   m.querySelector('#ok').onclick=async()=>{list.splice(i,1);if(await save({list,cover:id===cover?list.find(x=>!x.hidden)?.id:cover},'已刪除照片')){m.close();manage(el)}};
   return;
  }
  if(cmd==='cover'){p.hidden=false;cover=id}
  if(cmd==='toggle'){p.hidden=!p.hidden;if(p.hidden&&id===cover)cover=list.find(x=>!x.hidden)?.id;else if(!cover)cover=id}
  if(cmd==='prev'||cmd==='next'){const j=cmd==='prev'?i-1:i+1;[list[i],list[j]]=[list[j],list[i]]}
  if(await save({list,cover},'已更新照片設定'))manage(el);
 };
}

function edit(p){
 const start=state,canRestore=builtins.has(p?.id);
 const m=modal('picEditor',`<h2>${p?'編輯照片':'新增照片'}</h2><form>
 <div class="drop">
  <img hidden alt="預覽" style="object-fit:contain;width:100%;height:auto;margin:0 auto 8px">
  <small aria-live="polite" data-pixels></small>
  <label style="margin:6px 0">${p?'替換檔案':'選取或拖曳照片'}<input type="file" accept="image/jpeg,image/webp,image/png" name="file" style="padding:6px 0;max-width:100%"></label>
  <small style="font-size:13px">JPG、PNG 或 WebP，32 MB 內。建議寬度至少 1,920 px，原檔不壓縮。</small>
  ${canRestore?'<button type="button" data-restore class="lineLink" style="margin-top:8px;font-size:14px">還原內建照</button>':''}
 </div>
 <label>標題<input name="title" value="${esc(p?.title??'')}" required maxlength="40"></label>
 <label>分類<select name="cat">${cats.map(c=>`<option ${p?.cat===c?'selected':''}>${c}</option>`).join('')}</select></label>
 <label>攝影署名（選填）<input name="credit" maxlength="50" value="${esc(p?.credit??'')}"></label>
 <label class="inline"><input type="checkbox" name="cover" ${p&&p.id===state.cover?'checked disabled':''}> 設為首頁封面並顯示</label>
 <div class="err" role="alert"></div><button class="btn red" type="submit">儲存照片</button></form>`);
 const form=m.querySelector('form'),drop=form.querySelector('.drop'),img=form.querySelector('img'),err=form.querySelector('.err'),submit=form.querySelector('[type="submit"]');
 const restore=form.querySelector('[data-restore]'),pixels=form.querySelector('[data-pixels]');
 let src=p?.src||'',original=!!p?.original,ticket=0,saving=false;
 const describe=()=>{
  const kind=original?'內建照':'本機照片';
  pixels.textContent=kind+' · '+img.naturalWidth+' × '+img.naturalHeight+' px';
 };
 function show(data){
  img.hidden=false;
  pixels.textContent='正在讀取尺寸…';
  img.onload=describe;
  img.onerror=()=>{img.hidden=true;pixels.textContent='預覽無法顯示，請重新選擇照片。'};
  img.src=data;
  if(img.complete&&img.naturalWidth)describe();
  if(restore)restore.hidden=original;
 }
 if(p)show(withSrc(p).src);
 async function replace(f,reset=false){
  if(saving||(!f&&!reset))return;
  const t=++ticket;err.textContent='';submit.disabled=true;
  try{
   let data;
   if(reset)data=media(p.id);
   else{
    if(!['image/jpeg','image/webp','image/png'].includes(f.type)||!f.size||f.size>32*1024*1024)throw Error('請選 32 MB 以下的 JPG、PNG 或 WebP 檔。');
    data=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=r.onabort=no;r.readAsDataURL(f)});
   }
   if(ticket!==t)return;
   const test=new Image();test.src=data;await test.decode();
   if(ticket!==t)return;
   original=reset;src=reset?'':data;
   show(data);
   if(!p&&!form.elements.title.value)form.elements.title.value=f.name.replace(/\.\w+$/,'').slice(0,40);
  }catch(e){if(ticket===t)err.textContent=e.message?.startsWith('請')?e.message:'無法讀取這張照片，請重新選擇。'}
  finally{if(ticket===t){submit.disabled=false;form.elements.file.value=''}}
 }
 drop.ondragover=e=>e.preventDefault();
 drop.ondrop=e=>{e.preventDefault();replace(e.dataTransfer.files[0])};
 form.elements.file.onchange=e=>replace(e.target.files[0]);
 if(restore)restore.onclick=()=>replace(null,true);
 m.addEventListener('close',()=>{ticket++},{once:true});
 form.onsubmit=async e=>{
 e.preventDefault();
 if(submit.disabled)return;
 if(start!==state){err.textContent='照片已在其他分頁更新，請關閉並重新編輯。';manage(root);return}
 if(!p&&!src){err.textContent='請先選擇照片。';return}
 const title=form.elements.title.value.trim();if(!title){err.textContent='請填寫標題。';return}
 const item={...(p||{id:'pic'+Date.now(),src,hidden:false,original:false}),title,cat:form.elements.cat.value,credit:form.elements.credit.value.trim()};
 item.original=original;
 if(original)delete item.src;
 else item.src=src;
 const cover=form.elements.cover.checked||(!p&&!state.cover)?item.id:state.cover;
 if(cover===item.id)item.hidden=false;
 const list=p?state.list.map(x=>x.id===p.id?item:x):[item,...state.list];
 saving=submit.disabled=true;
 if(await save({list,cover},'照片已儲存')){
  if(m.querySelector('form')===form)m.close();
  if(root.isConnected)manage(root);
 }else{err.textContent='未能儲存，請檢查儲存空間。';saving=submit.disabled=false}
 };
}
window.PitPhotos={init,view,visible,cover:()=>state.cover,teasers,mount,manage};
})();
