(() => {
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 arrow:'M3 12h18m-7-7 7 7-7 7',back:'M21 12H3m7-7-7 7 7 7',upRight:'M5 19 19 5M5 5h14v14',
 down:'M12 3v18m-7-7 7 7 7-7',plus:'M3 12h18M12 3v18',minus:'M3 12h18',x:'M5 5l14 14M5 19 19 5',check:'M3 12l6 6L21 5',
 calendar:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4M7 15h2m3 0h2',location:'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 chevron:'M9 5l7 7-7 7',download:'M12 2v14m-5-5 5 5 5-5M3 15v6h18v-6',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 3',
 users:'M14 21v-2a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v2M11 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4q7 3 0 7M17 14q6 1 5 7',
 copy:'M9 9h12v12H9zM15 6V3H3v12h3',flag:'M4 22V4c6-5 10 5 17 0v11c-7 5-11-5-17 0',bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
 ig:'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M17.7 6.4h.2',
 menu:'M2 6h20M2 12h20M2 18h20',mail:'M2 5h20v14H2zM2 6l10 8L22 6',camera:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',up:'M12 21V3M5 10l7-7 7 7',heart:'M12 21 3 12C-3 4 7-1 12 6c5-7 15-2 9 6z'
};
function icon(name,size=20){
return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.arrow}"/></svg>`;
}
function media(name){return window.PIT_MEDIA?.[name]||'media/'+name+'.svg'}
let timer;
function toast(msg){
 const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),3200);
}
function modal(cls,body){
 const m=$('#modal');m.className=cls;
 m.innerHTML=`<button type="button" class="sq close" data-close aria-label="關閉">${icon('x')}</button>`+body;
 m.setAttribute('aria-label',m.querySelector('h2')?.textContent||'影像檢視');
 if(!m.open)m.showModal();return m;
}
async function copy(str){
 try{await navigator.clipboard.writeText(str);return true}
 catch{const m=modal('copybox',`<h2>手動複製</h2><textarea readonly>${esc(str)}</textarea>`);m.querySelector('textarea').select();return false}
}
function swipe(el,action){
 let start;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(!start||!t)return;
 const dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6)action(dx<0?1:-1);
 start=null},{passive:true});
}
const ig='#photos',threads='#events';
window.Pit={icon,escape:esc,toast,modal,copy,swipe,media,ig};
const logo=`<a href="#home" class="brand" aria-label="APEX 01.00 首頁"><svg viewBox="0 0 55 38" width="49" height="35" aria-hidden="true"><path fill="#ff343a" d="M0 37L26 2H40L53 37H38L31 15L16 37Z"/><path fill="#fff" d="M21 34L31 23L34 34Z"/></svg>APEX<span>01.00</span></a>`;
const menu={home:'首頁',garage:'我的車庫',events:'約騎與賽道日',gear:'裝備開團',photos:'影像誌'};
const out='target="_blank" rel="noopener noreferrer"';
function header(route){
 const items=Object.entries(menu).map(([id,label])=>`<a href="#${id}" ${id===route?'aria-current="page"':''}>${label}</a>`).join('');
 $('#header').innerHTML=`<div class="topbar wrap">${logo}<nav id="nav" aria-label="主要導覽">${items}<a class="mob" href="#admin">管理試用</a></nav>
 <div class="icons"><a href="${ig}" ${out} aria-label="車隊的 影像誌" class="social">${icon('ig',21)}</a><a href="#gear/bag" aria-label="查看團購清單" class="minibag">${icon('bag',22)}<b></b></a><a class="contact" href="#contact">合作邀約 ${icon('upRight',16)}</a><button type="button" class="mob" id="hamb" aria-label="切換選單" aria-controls="nav" aria-expanded="false">${icon('menu',23)}</button></div></div>`;
 $('#hamb').onclick=()=>toggle(!$('#nav').classList.contains('open'));
 $('#nav').onclick=()=>toggle(false);
 $('#foot').innerHTML=`<div class="wrap"><div class="footline">${logo}<div><a href="${ig}" ${out}>影像誌 ${icon('upRight',14)}</a><a href="${threads}" ${out}>行程表 ${icon('upRight',14)}</a><a href="#contact">合作邀約</a><a href="#admin">管理試用</a></div></div><div class="footline small"><span>ET 互動展示，資料只儲存在本機。</span><button id="top">回到頂端 ${icon('up',15)}</button></div></div>`;
 $('#top').onclick=()=>window.scrollTo(0,0);bag();
}
function bag(){const n=PitGear.count();if($('.minibag b'))$('.minibag b').textContent=n||''}
function toggle(show){
 $('#nav').classList.toggle('open',show);$('#hamb').setAttribute('aria-expanded',show);$('#hamb').innerHTML=icon(show?'x':'menu',23);
}
const word='<svg aria-hidden="true" viewBox="0 0 470 102" class="word"><text y="99" font-family="Speed,Arial" font-size="138" fill="currentColor" font-weight="900" textLength="459" lengthAdjust="spacingAndGlyphs">APEX</text></svg>';const nums='<svg viewBox="0 0 339 101" aria-hidden="true" class="nums"><text y="96" font-size="130" font-weight="900" font-family="Speed,Arial" fill="currentColor" textLength="328" lengthAdjust="spacingAndGlyphs">01.00</text></svg>';
function hero(){
 return `<section class="hero" aria-label="車隊的車手封面"><div class="asphalt"></div><div class="duet"></div>
 <div class="wrap heroInner">
 <div class="headline"><a href="#garage" class="model"><i aria-hidden="true"></i>SPORT R4 1000 SERIES ${icon('upRight',16)}</a>
 <h1 aria-label="APEX 01.00">${word}${nums}</h1>
 <div class="intro"><strong>車隊</strong><i></i><span>賽道日</span><em></em><span>重機騎士</span></div>
 <div class="actions"><a href="#events" class="btn red">${icon('calendar',18)} 騎乘日程 ${icon('arrow',18)}</a><a href="#photos" class="btn">${icon('camera',19)} 影像誌</a></div></div>
 <div class="slideTools"><button data-dir="-1" aria-label="上一組照片" class="sq">${icon('back')}</button><button data-dir="1" aria-label="下一組照片" class="sq">${icon('arrow')}</button><div class="pages" aria-live="polite"></div></div>
 </div></section>`;
}
function cover(){
 const list=PitPhotos.visible(),pref=PitPhotos.cover();
 const pairs=[[pref||'racer','apex'],['prep','road'],['night','black'],['grid','corner']].map(([a,b])=>[list.find(x=>x.id===a),list.find(x=>x.id===b&&x.id!==a)].filter(Boolean)).filter(p=>p.length);
 if(!pairs.length&&list.length)pairs.push(list.slice(0,2));
 let i=0;const d=$('.duet');
 function slide(by){
  if(!pairs.length){$('.slideTools').hidden=true;d.innerHTML='<a class="btn" href="#admin/photos">加入封面照片</a>';return}
  i=(i+by+pairs.length)%pairs.length;
  const pair=[...pairs[i]];
  if(pair.length===1&&list.length>1)pair.push(list.find(x=>x.id!==pair[0].id));

  d.classList.toggle('solo',pair.length===1);
  d.innerHTML=pair.map(x=>`<button type="button" aria-label="放大 ${esc(x.title)}" data-photo="${x.id}" data-source="${x.original?'post':'personal'}"><img alt="${esc(x.title)}" src="${x.src}" draggable="false" fetchpriority="high"></button>`).join('');
  for(const pic of d.querySelectorAll('img')){
   const fit=()=>pic.parentNode?.classList.toggle('smallShot',pic.naturalWidth<500);
   if(pic.complete)fit();else pic.addEventListener('load',fit,{once:true});
  }
  $('.pages').innerHTML=`<b>0${i+1}</b><span><i style="transform:scaleX(${(i+1)/pairs.length})"></i></span>0${pairs.length}`;
  $('.slideTools').hidden=pairs.length===1;
 }
 slide(0);swipe(d,slide);
 document.querySelectorAll('.slideTools button').forEach(b=>b.onclick=()=>slide(+b.dataset.dir));
}

function garage(){
 const machine=[
  ['gold','黑銀整流罩','01','前側的金色字樣沿著白色車殼往下延伸，從側面更能看清整組塗裝。','road',61,62],
  ['eyes','車頭燈組','02','從正面看，兩側燈條沿著車頭往上收。熄燈的車庫裡，輪廓特別清楚。','light',41,54],
  ['fork','金色前叉','03','前叉的金色呼應車殼上的字樣。換到賽道視角，能看見車頭、前輪和騎士進彎的姿態。','apex',44,68]
 ];
 const list=PitPhotos.visible(),photo=k=>list.find(x=>x.id===k);
 const bike=photo('garage');
 return `<section class="garage wrap"><div class="g-title"><div><div class="eyebrow">MY GARAGE</div><h1>Sport <b>R4</b><br><span>1000 SERIES</span></h1></div><a class="lineLink" href="#photos/車庫">車庫相簿 ${icon('arrow')}</a></div>
 <div class="machine"><div class="bike${bike?.original?' still':''}">${bike?`<img alt="車隊的黑銀配色 R4" src="${bike.src}">${machine.map(([k,title,n,desc,other,left,top],i)=>`<button aria-label="${title}" class="spot" data-point="${i}" style="left:${left}%;top:${top}%">${n}</button>`).join('')}`:'<a href="#admin/photos">車庫主圖已隱藏</a>'}</div>
 <div class="tech"><div class="eyebrow">DETAILS</div><h2>車身細節</h2>
 ${machine.map(([k,title,n,desc,other],i)=>`<button class="part" data-point="${i}"><b>${n}</b>${title}${icon('plus',19)}</button><div class="partBody" hidden><p>${desc}</p>${photo(other)?`<button data-photo="${other}"><img src="${photo(other).src}" alt="${esc(photo(other).title)}"><span>${esc(photo(other).title)} ${icon('expand',17)}</span></button>`:''}</div>`).join('')}
 </div></div></section>`;
}
function bindGarage(){
 const pick=i=>document.querySelectorAll('[data-point]').forEach(b=>{
 const on=b.dataset.point===i;
 b.setAttribute('aria-pressed',on);
 if(b.classList.contains('part')){b.nextElementSibling.hidden=!on;b.setAttribute('aria-expanded',on)}
 });
 document.querySelectorAll('[data-point]').forEach(b=>b.onclick=()=>{pick(b.dataset.point);if(b.classList.contains('spot')&&window.matchMedia('(max-width: 700px)').matches)$('.tech').scrollIntoView({block:'nearest'})});pick('0');
}
function invites(){
 const pic=PitPhotos.visible().find(p=>p.id==='night')||PitPhotos.visible()[0];
 return `<section class="wrap invite">${pic?`<img src="${pic.src}" alt="${esc(pic.title)}">`:''}<div><div class="eyebrow">CONTACT</div><h1>合作邀約</h1><p>選擇合作主題，複製邀約後補上時間和計畫，就可以到 影像誌 私訊。試用時不會自動傳送。</p>
 <div class="chips">${['人車外拍','裝備合作','賽道活動','其他邀約'].map((s,i)=>`<button aria-pressed="${i===0}">${s}</button>`).join('')}</div>
 <p id="tips"></p>
 <div class="email"><button class="btn" id="copy" type="button">${icon('copy',18)} 複製邀約範本</button></div>
 <div class="actions"><a class="btn red" href="${ig}" ${out}>${icon('ig',18)} 影像誌</a><a class="btn" href="${threads}" ${out}>行程表 ${icon('upRight',16)}</a></div></div></section>`;
}
function bindInvites(){
 const qs=[['拍攝地點及日期','車輛與造型','預計用途與授權期間','預算'],['品牌和品項','合作形式與檔期','使用平台與授權期間','預算'],['場地及日期','主辦單位','希望參與的內容','預算'],['企劃內容','日期及地點','預算']];
 const options=document.querySelectorAll('.chips button');
 options.forEach((b,i)=>b.onclick=()=>{
 options.forEach(el=>el.setAttribute('aria-pressed',el===b));$('#tips').textContent='邀約範本會預留'+qs[i].join('、')+'等欄位。';
 $('#copy').dataset.text='車隊妳好，\n\n我是　，想跟妳討論'+b.textContent+'。\n\n'+qs[i].map(s=>s+'　').join('\n\n')+'\n\n聯絡人與聯絡方式　\n\n謝謝！';
 });
 options[0].click();$('#copy').onclick=async()=>{if(await copy($('#copy').dataset.text))toast('已複製邀約範本')};
}
function admin(page){
 const tabs={photos:'照片與封面',events:'活動與名單',gear:'商品與登記'};
 return `<div class="manage wrap"><div class="adminHead"><div><div class="eyebrow">PIT WALL</div><h1>管理試用</h1></div><a href="#${page}" class="lineLink">看前台 ${icon('upRight',18)}</a></div><p>本機試用 · 只會儲存在此瀏覽器，不會公開發佈、收款或寄出通知。請用測試資料。</p><nav aria-label="管理功能">${Object.entries(tabs).map(([k,v])=>`<a ${k===page?'aria-current="page"':''} href="#admin/${k}">${v}</a>`).join('')}</nav><div id="editor"></div></div>`;
}
function route(){
 const main=$('#content');
 const [page,slug]=location.hash.slice(1).split('?')[0].split('/');
 if(page==='content'&&main.children.length){main.focus();return}
 const section=[...Object.keys(menu),'contact','admin'].includes(page)?page:'home';
 const tab=['gear','events','photos'].includes(slug)?slug:'photos';
 const title=menu[section]||({admin:'管理試用',contact:'合作邀約'})[section];
 document.title=title+' ｜ 車隊 APEX 01.00';
 $('#modal').close();PitGear.teardown();header(section);
 const mode=slug?'detail':'list';
 switch(section){
  case 'home':
   main.innerHTML=hero()+'<div class="wrap band" id="calendar"></div><div id="frames" class="band"></div><div class="wrap band" id="drops"></div>';
   cover();PitEvents.mount($('#calendar'),'home');PitPhotos.teasers($('#frames'));PitGear.mount($('#drops'),'home');break;
  case 'garage':main.innerHTML=garage();bindGarage();break;
  case 'contact':main.innerHTML=invites();bindInvites();break;
  case 'photos':main.replaceChildren();PitPhotos.mount(main,slug);break;
  case 'admin':
   main.innerHTML=admin(tab);
   if(tab==='photos')PitPhotos.manage($('#editor'));else (tab==='gear'?PitGear:PitEvents).mount($('#editor'),'admin');
   break;
  default:
   main.innerHTML=`<div class="wrap band sub ${section}"><div id="module"></div></div>`;
   (section==='gear'?PitGear:PitEvents).mount($('#module'),mode,slug);break;
 }
 main.firstElementChild?.classList.add('arrive');main.focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('DOMContentLoaded',async()=>{
 await PitPhotos.init();
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')||e.target===$('#modal'))$('#modal').close();
  const btn=e.target.closest('[data-photo]');
  if(btn)PitPhotos.view(btn.dataset.photo);
  if(!e.composedPath().includes($('#header'))&&$('#nav')?.classList.contains('open'))toggle(false);
  const a=e.target.closest('a');
  if(a&&a.protocol!=='blob:'&&a.protocol!=='mailto:'&&a.hash===location.hash&&a.hash&&!a.target&&!a.download){e.preventDefault();route()}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav')?.classList.contains('open'))toggle(false)});
 window.addEventListener('hashchange',route);
 window.addEventListener('pit:updated',()=>{
  if($('#modal').open||document.querySelector('#content form'))return;
  const y=window.scrollY;route();window.scrollTo(0,y);
 });
 window.addEventListener('storage',e=>{if(['racer.paddock.calendar.v1','racer.gear.v1'].includes(e.key))window.dispatchEvent(new Event('pit:updated'))});
 window.addEventListener('pit:gear-change',bag);
 route();
});
})();
