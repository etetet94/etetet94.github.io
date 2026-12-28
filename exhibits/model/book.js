(() => {
'use strict';
const $=selector=>document.querySelector(selector);
const app=$('#app'), mast=$('#mast'), foot=$('#foot'), viewer=$('#viewer');
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const num=x=>String(x).padStart(2,'0');
const paths={
  arrow:'M3 12h18m-7-7 7 7-7 7',back:'M21 12H3m7 7-7-7 7-7',up:'M5 19 19 5M5 5h14v14',down:'M12 2v20m-7-7 7 7 7-7',
  heart:'M20.3 4.9A5.6 5.6 0 0 0 12 6 5.6 5.6 0 0 0 3.7 4.9c-2.2 2.3-2.2 6 .1 8.3L12 21l8.2-7.8c2.3-2.3 2.3-6 .1-8.3Z',
  menu:'M2 8h20M2 16h20',close:'M4 4l16 16M4 20 20 4',plus:'M3 12h18M12 3v18',
  copy:'M8 8h13v13H8zM3 16V3h13v2',tick:'m4 12 5 5L20 6',
  ig:'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM16.6 12a4.6 4.6 0 1 1-9.2 0 4.6 4.6 0 1 1 9.2 0M17.5 6.5h.1',
  full:'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5'
};
function icon(name,size=20){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
const ext='target="_blank" rel="noopener noreferrer"';
const socials={'作品集':'#work','選片夾':'#saved','私心選物':'#picks','合作邀約':'#contact'};
const mail='studio@example.invalid';
const post=id=>socials.Instagram+'p/'+id+'/';
const defaults={
 intro:'FORM 是一本時裝作品簿。按下愛心收好喜歡的畫面，再把選片夾裡的編號帶進合作邀約，一起討論拍攝方向。',
 shop:{name:'夏日羅紋背心',prices:[490,880,1190],open:true,url:''},
 series:[
 {id:'after',en:'After Hours',title:'夜色留白',category:'造型',description:'點選相片可放大，或收藏進選片夾。',source:'',photos:['flash','call','mist'],hidden:false},
 {id:'violet',en:'Violet Hour',title:'入夜之前',category:'造型',description:'點選相片可放大，或收藏進選片夾。',source:'',photos:['violet','fringe','dusk'],hidden:false},
 {id:'altitude',en:'First Light',title:'山間日出',category:'外景',description:'點選相片可放大，或收藏進選片夾。',source:'',photos:['air','view','peak'],hidden:false},
 {id:'tidal',en:'Sea Breeze',title:'海邊的藍',category:'外景',description:'點選相片可放大，或收藏進選片夾。',source:'',photos:['shore','sun','night'],hidden:false}]
};
const captions={};
const positions={flash:39,call:36,mist:37,violet:35,fringe:36,dusk:34,air:36,view:31,peak:35,shore:38,sun:36,night:37,warm:30};
const originals={flash:2,call:1,mist:3,violet:1,fringe:3,dusk:5,air:1,view:3,peak:4,shore:4,sun:3,night:1};
function source(s,id){return photo(id)}
const seed=location.hash.substring(1);
const preview=/^[a-f0-9]{32}$/.test(seed)?seed:new URLSearchParams(seed.split('?')[1]).get('preview');
const locked=/^[a-f0-9]{32}$/.test(preview||'');
function link(route){return '#'+route+(locked?'?preview='+preview:'')}
const key='et-form-book-v1';
let data=structuredClone(defaults),db=null,saved=[],active=0,slide=0,openGroup=null,currentFilter='全部',toastTimer;
let assetMap=window.BOOK_MEDIA||{},uploads={};
function photo(id){return uploads[id]||assetMap[id]||'media/'+id+'.svg'}
window.photo=photo;
const pic=(id,cls='',lazy=true)=>'<img class="'+cls+'" src="'+photo(id)+'" alt="'+esc(captions[id]||'時裝插畫')+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' draggable="false">';
const series=()=>data.series.filter(s=>!s.hidden);
const parent=id=>series().find(s=>s.photos.includes(id));
const ids=()=>series().flatMap(s=>s.photos);
const brand=()=>'<a aria-label="FORM 首頁" class="brand" href="'+link('home')+'"><span>Form</span><svg viewBox="0 0 48 42" width="38" height="34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 37C-17 12 12-6 24 13C38-6 64 12 24 37Z"/></svg></a>';
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2550)}
function hrefFor(id){const s=parent(id);return s?esc(s.title)+' · '+num(s.photos.indexOf(id)+1):''}
const logoLinks=()=>Object.entries(socials).map(([k,v])=>'<a '+ext+' href="'+v+'">'+k+icon('up',15)+'</a>').join('');
function shell(route){
 const nav=[['home','首頁'],['work','作品集'],['picks','私心選物'],['about','關於映畫']];
 mast.innerHTML=brand()+'<nav id="nav">'+nav.map(([p,n])=>'<a '+(route===p?'aria-current="page"':'')+' href="'+link(p)+'">'+n+'</a>').join('')+'</nav><div class="tools"><a class="tray-link" href="'+link('saved')+'" aria-label="選片夾">'+icon('heart',19)+'<span>選片夾</span><b id="count">'+saved.length+'</b></a><a class="invite" href="'+link('contact')+'">合作邀約 '+icon('up',16)+'</a><button id="menu" aria-controls="nav" aria-expanded="false" aria-label="展開選單">'+icon('menu',23)+'</button></div>';
 $('#menu').onclick=()=>{const v=mast.classList.toggle('expanded');$('#menu').setAttribute('aria-expanded',v);$('#menu').setAttribute('aria-label',v?'收起選單':'展開選單');$('#menu').innerHTML=icon(v?'close':'menu',23)};
 mast.classList.remove('expanded');
 foot.innerHTML='<div>'+brand()+'<div class="net">'+logoLinks()+'</div></div><div class="credits"><span>FORM ・ ET 互動展示</span><a href="'+link(route==='admin'?'home':'admin')+'">'+(route==='admin'?'回到前台':'管理試用')+icon('up',15)+'</a></div>';
}
async function storage(){
 try{
   db=await new Promise((ok,fail)=>{const req=indexedDB.open(key,1);req.onupgradeneeded=()=>req.result.createObjectStore('local');req.onsuccess=()=>ok(req.result);req.onerror=fail;req.onblocked=fail});
   let state=await new Promise((ok,fail)=>{const req=db.transaction('local').objectStore('local').get('content');req.onsuccess=()=>ok(req.result);req.onerror=fail});
   if(state){data=state.data;for(let [id,f] of Object.entries(state.files))uploads[id]=URL.createObjectURL(f);fileCache=state.files}
 }catch{db=null}
 try{saved=JSON.parse(localStorage.getItem(key)||'[]').filter(id=>ids().includes(id))}catch{saved=[]}
}
let fileCache={};
async function commit(value,added={},reset=false){
 if(!db)throw Error('瀏覽器無法儲存，請允許網站資料後再試。');
 const allFiles={...fileCache,...added};
 const used=value.series.flatMap(s=>s.photos);
 const files=Object.fromEntries(Object.entries(allFiles).filter(([id])=>used.includes(id)));
 await new Promise((ok,fail)=>{const tx=db.transaction('local','readwrite');tx.objectStore('local').put({data:value,files},'content');tx.oncomplete=ok;tx.onabort=tx.onerror=()=>fail(Error('瀏覽器空間不足，請減少照片後再試。'))});
 Object.values(uploads).forEach(u=>URL.revokeObjectURL(u));uploads={};fileCache=files;
 for(let [id,f] of Object.entries(files))uploads[id]=URL.createObjectURL(f);
 data=value;active=0;saved=saved.filter(id=>ids().includes(id));persist();
 if(reset){saved=[];for(const k of Object.keys(notes))delete notes[k];persist()}
 try{localStorage.setItem(key+'-edition',String(Date.now()))}catch{}
 render();toast(reset?'已還原試作內容':'已儲存到這個瀏覽器');
}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{toast('這次的選片只保留到關閉頁面')}}
function heart(id){
 const on=saved.includes(id);
 return '<button class="save" data-save="'+id+'" aria-pressed="'+on+'" aria-label="'+(on?'從選片夾移除':'加入選片夾')+'">'+icon('heart')+'</button>';
}
function toggle(id){
 if(!parent(id))return;
 const was=saved.includes(id);saved=was?saved.filter(p=>p!==id):[...saved,id];persist();$('#count').textContent=saved.length;
 document.querySelectorAll('[data-save="'+id+'"]').forEach(el=>{el.setAttribute('aria-pressed',!was);el.setAttribute('aria-label',was?'加入選片夾':'從選片夾移除')});
 if(was)delete notes[id];if($('#saved-page')){app.innerHTML=tray();return}
 if(!viewer.open)toast(was?'已從選片夾移除':'已加入選片夾');
}
function swipe(el,cb){
 let p;el.addEventListener('touchstart',e=>{p=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{let k=e.changedTouches[0];if(!p||!k)return;let dx=p.clientX-k.clientX;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(p.clientY-k.clientY)*1.6)cb(Math.sign(dx));p=null},{passive:true});
}
const heading=(one,two,cn)=>'<div class="section-title"><h1>'+one+' <i>'+two+'</i></h1><span>'+cn+'</span></div>';
const arrows=(n,total,cls)=>'<div class="arrows"><button aria-label="上一'+cls+'" data-move="-1">'+icon('back',24)+'</button><span><b>'+num(n+1)+'</b><em>/</em>'+num(total)+'</span><button aria-label="下一'+cls+'" data-move="1">'+icon('arrow',24)+'</button></div>';
function cover(){
 const groups=series(),s=groups[active],id=s.photos[0],p=positions[id]||44;
 return '<section class="cover" data-theme="'+s.id+'" aria-label="映畫作品封面"><div class="scene" style="--pos:'+p+'%">'+pic(id,'',false)+'</div>'+
 '<div class="hero-type"><h1>FORM</h1><div class="signature">Édition<svg viewBox="0 0 63 60" fill="none" aria-hidden="true"><path d="M8 22 Q-4 -1 21 11 Q33 21 35 32 Q45 -6 58 6 C67 21 38 44 26 53 Q17 27 4 21" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
 '<div class="role"><span>FORM</span><b></b>FASHION MODEL</div><a class="explore" href="'+link('work')+'">探索作品集'+icon('arrow',22)+'</a></div>'+
 '<div class="hero-base">'+(groups.length>1?arrows(active,groups.length,'組'):'<div></div>')+
 '<button class="look" data-view="'+id+'" aria-label="查看'+esc(s.title)+'"><span aria-live="polite"><i>'+esc(s.en)+'</i><span>'+esc(s.title)+'</span></span><div>'+pic(s.photos[1]||id,'',false)+icon('full',14)+'</div></button></div></section>';
}
function changeSlide(d){
 const len=series().length;if(len<2)return;
 active=(active+len+d)%len;
 const prev=$('.cover');if(!prev)return;
 let t=document.createElement('template');t.innerHTML=cover();const next=t.content.firstElementChild;
 let old=prev.querySelector('.scene img:last-child');let keepFocus=prev.contains(document.activeElement);prev.replaceWith(next);swipe(next,changeSlide);
 let fresh=next.querySelector('.scene img');
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){old.style.objectPosition='50% '+prev.querySelector('.scene').style.getPropertyValue('--pos');next.querySelector('.scene').prepend(old);fresh.style.opacity=0;
 fresh.decode().catch(()=>{}).then(()=>{fresh.style.opacity=1;let animation=fresh.animate([{opacity:.1,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],{duration:550,easing:'cubic-bezier(.22,.77,.15,1)'});animation.finished.finally(()=>old.remove())})}
 if(keepFocus)next.querySelector('[data-move="'+d+'"]')?.focus({preventScroll:true});
}
function tile(id,sub=true){
 const s=parent(id);
 return '<article class="tile"><div><button class="shot" data-view="'+id+'" aria-label="放大 '+hrefFor(id)+'">'+pic(id)+'</button>'+heart(id)+'</div>'+(sub?'<div class="caption"><span>'+hrefFor(id)+'</span><i>'+esc(s.en)+'</i></div>':'')+'</article>'
}
function selected(){
 const picks=series().map((s,k)=>s.photos[k===0?1:0]||s.photos[0]);
 return '<section class="wrap select"><div class="line">'+heading('Selected','Work','精選作品')+'<a class="rule-link" href="'+link('work')+'">全部作品 '+icon('arrow')+'</a></div><div class="selections">'+picks.map((id,i)=>'<div>'+tile(id,false)+'<button class="under" data-view="'+id+'"><span>'+esc(parent(id).en)+'</span><small>'+esc(parent(id).title)+'</small>'+icon('up')+'</button></div>').join('')+'</div></section>'
}
function shopStrip(){
 return '<section class="feature"><a aria-label="映畫的選物" href="'+link('picks')+'">'+pic('blue')+pic('detail3')+'</a><div><div class="script">Form’s picks</div><h2>'+esc(data.shop.name)+'</h2><p>從霧藍、奶杏到小碎花，一起看看三款背心的實穿照。</p><a class="rule-link" href="'+link('picks')+'">'+(data.shop.open?'挑選款式':'翻看穿搭')+icon('arrow')+'</a></div></section>';
}
function work(){
 const tabs=['全部',...new Set(series().map(s=>s.title))];if(!tabs.includes(currentFilter))currentFilter='全部';
 const list=series().filter(s=>currentFilter==='全部'||currentFilter===s.title);
 return '<section class="wrap interior" id="works"><div class="line">'+heading('Model','Book','作品集')+'<a class="rule-link" href="'+link('saved')+'">查看選片夾 '+icon('arrow')+'</a></div><div class="filters">'+tabs.map(t=>'<button data-filter="'+esc(t)+'" aria-pressed="'+(t===currentFilter)+'">'+esc(t)+'</button>').join('')+'</div><div class="grid">'+list.flatMap(s=>s.photos.map(id=>tile(id))).join('')+'</div></section>'
}
function light(id){
 openGroup=parent(id);if(!openGroup)return;slide=openGroup.photos.indexOf(id);showLight();if(!viewer.open){viewer.showModal();document.body.classList.add('locked');viewer.querySelector('[data-hide]').focus()}
}
function showLight(){
 const s=openGroup,id=s.photos[slide],url=source(s,id);
 viewer.innerHTML='<div class="viewer-body"><div class="photo-frame">'+pic(id,'zoom',false)+'</div><div class="details"><button data-hide aria-label="關閉作品">'+icon('close',27)+'</button><div><i>'+esc(s.en)+'</i><h2>'+esc(s.title)+'</h2><p>'+esc(s.description)+'</p></div><div class="photo-actions">'+heart(id)+(url?'<a '+ext+' href="'+esc(url)+'">開啟大圖'+icon('up',16)+'</a>':'')+'<a href="'+link('saved')+'">選片夾 <span>'+saved.length+'</span></a></div>'+(s.photos.length>1?arrows(slide,s.photos.length,'張'):'')+'</div></div>';
}
function movePic(d){slide=(slide+d+openGroup.photos.length)%openGroup.photos.length;showLight();viewer.querySelector('[data-move="'+d+'"]')?.focus({preventScroll:true})}
viewer.addEventListener('close',()=>{document.body.classList.remove('locked');openGroup=null});
swipe(viewer,movePic);
function about(){
 return '<section class="wrap interior about">'+pic('warm','',false)+'<div>'+heading('About','Form','關於映畫')+'<h2>FORM</h2><p>'+esc(data.intro)+'</p><div class="net">'+logoLinks()+'</div><a class="solid" href="'+link('contact')+'">合作邀約'+icon('up')+'</a></div></section>'
}
function tray(){
 return '<section id="saved-page" class="wrap interior"><div class="line">'+heading('My','Selects','選片夾 ('+saved.length+')')+'<a class="rule-link" href="'+link('work')+'">回作品集 '+icon('arrow')+'</a></div>'+
 (saved.length?'<div class="selection-tools"><p>寫下喜歡的妝髮、穿搭或光線。備註會隨原貼文帶入邀約，重新整理後只保留選片。</p><button data-copy="list" class="rule-link">複製選片 '+icon('copy',18)+'</button><a class="solid" href="'+link('contact')+'">帶入合作邀約 '+icon('arrow')+'</a></div><div class="grid">'+saved.map(id=>'<div>'+tile(id)+'<input class="direction" maxlength="60" aria-label="'+hrefFor(id)+' 想參考的細節" data-note="'+id+'" value="'+esc(notes[id])+'" placeholder="想參考的細節（選填）"></div>').join('')+'</div>':
 '<div class="empty">'+icon('heart',44)+'<h2>還沒選到喜歡的照片嗎？</h2><p>點照片上的愛心，就能把不同系列的造型放在一起看。</p><a class="solid" href="'+link('work')+'">去挑照片 '+icon('arrow')+'</a></div>')+'</section>'
}
const notes={};
const listText=()=>saved.map(id=>{const s=parent(id);return s.title+' · '+num(s.photos.indexOf(id)+1)+(notes[id]?.trim()?'（'+notes[id].trim()+'）':'')+' '+(source(s,id)||'（本機新增，沒有公開網址）')}).join('\n');
const intent=['時裝拍攝','品牌代言','短影音合作','選物開團'];
let inquiry={type:intent[0],who:'',date:'',project:'',rights:'',budget:'',email:''};
function draft(){
 const d=inquiry;const item=(t,v)=>v.trim()?t+'｜'+v.trim()+'\n':'';
 return '映畫妳好，\n\n'+(d.who.trim()?'我是'+d.who.trim()+'，':'')+'想邀請妳一起合作「'+d.type+'」。\n'+(d.project.trim()?'\n'+d.project.trim()+'\n':'')+'\n'+item('預計檔期',d.date)+item('用途與授權',d.rights)+item('預算',d.budget)+(saved.length?'\n想參考的造型\n'+listText()+'\n':'')+'\n想請問妳的檔期和合作報價，謝謝！\n'+item('回覆信箱',d.email);
}
const prompts=['拍攝地點、服裝套數、預計工時','品牌和產品、曝光方式、代言期間','影片主題、支數、上架平台','商品、團期、寄樣與分潤方式'];
function contact(){
 return '<section class="wrap interior message"><div>'+heading('Get in','Touch','合作邀約')+'<p>想一起拍什麼？可以先挑幾張照片，再告訴映畫這次的想法。</p><div class="sample">'+(saved.length?saved.slice(0,5).map(id=>pic(id)).join(''):'')+'</div><a class="rule-link" href="'+link(saved.length?'saved':'work')+'">'+(saved.length?'已選 '+saved.length+' 張作品':'從作品集挑選參考照')+icon('arrow',18)+'</a><br><a class="address" href="mailto:'+mail+'">'+mail+'</a><button class="copy-icon" aria-label="複製信箱" data-copy="mail">'+icon('copy',17)+'</button></div>'+
 '<form id="inquiry"><div role="group" aria-label="合作類型" class="choices">'+intent.map((v,i)=>'<button type="button" data-kind="'+i+'" aria-pressed="'+(inquiry.type===v)+'">'+v+'</button>').join('')+'</div><div class="field-row">'+[['who','品牌或聯絡人','你的名字或團隊'],['email','聯絡信箱','常用的 Email'],['date','預計檔期','可填月份或日期'],['budget','合作預算','金額或範圍'],['rights','使用與授權','例如 IG 貼文，自然曝光三個月']].map(([k,l,p])=>'<label>'+l+'<input name="'+k+'" type="'+(k==='email'?'email':'text')+'" maxlength="90" value="'+esc(inquiry[k])+'" placeholder="'+p+'"></label>').join('')+'</div><label>合作內容<textarea rows="4" maxlength="700" name="project" placeholder="'+prompts[intent.indexOf(inquiry.type)]+'">'+esc(inquiry.project)+'</textarea></label>'+
 '<details class="preview"><summary>預覽邀約內容</summary><pre id="bodyCopy">'+esc(draft())+'</pre></details><div class="send"><button type="button" data-copy="draft" class="rule-link">複製邀約 '+icon('copy',17)+'</button><button class="solid">開啟信箱草稿 '+icon('up',19)+'</button></div><small>內容只留在本頁。開啟信箱後，請確認內容再自行寄出。</small></form></section>'
}
function initForm(){
 const form=$('#inquiry');
 form.oninput=()=>{Object.assign(inquiry,Object.fromEntries(new FormData(form)));$('#bodyCopy').textContent=draft()};
 form.querySelectorAll('[data-kind]').forEach((b,i)=>b.onclick=()=>{inquiry.type=intent[i];form.querySelectorAll('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el===b));form.elements.project.placeholder=prompts[i];form.oninput()});
 form.onsubmit=e=>{e.preventDefault();form.oninput();let subject='【'+inquiry.type+'】'+(inquiry.who.trim()||'合作邀約')+' × 映畫';let mailto='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft());if(mailto.length>1950){copyText(draft(),'邀約較長，已複製全文，請貼入草稿');mailto=mailto.split('&body=')[0]}location.href=mailto}
}
async function copyText(txt,msg){
 try{await navigator.clipboard.writeText(txt);toast(msg)}
 catch{const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(ok)toast(msg);else prompt('請手動複製以下內容',txt)}
}
const cta=()=>'<aside class="bookend"><div>Let’s <i>work together.</i></div><a href="'+link('contact')+'">合作邀約 '+icon('up',26)+'</a></aside>';
function getRoute(){const hash=location.hash.slice(1).split('?')[0];return ['home','work','picks','about','saved','contact','admin'].includes(hash)?hash:location.pathname.endsWith('/admin/')?'admin':'home'}
function render(){
 if(locked && !location.hash.endsWith(preview)){location.reload();return}
 if(viewer.open)viewer.close();const r=getRoute();
 document.title='FORM｜'+({home:'FORM — Model Book',work:'作品集',picks:'私心選物',about:'關於映畫',saved:'選片夾',contact:'合作邀約',admin:'管理試用'})[r];
 shell(r);app.innerHTML='';app.className='page-'+r;
 if(r==='home'){app.innerHTML=cover()+selected()+shopStrip()+cta();swipe($('.cover'),changeSlide)}
 if(r==='work'){app.innerHTML=work()+cta()}
 if(r==='about')app.innerHTML=about();
 if(r==='saved')app.innerHTML=tray();
 if(r==='contact'){app.innerHTML=contact();initForm()}
 if(r==='picks')window.renderPicks(app,data.shop);
 if(r==='admin')window.renderAdmin(app,structuredClone(data),{photo,link,save:commit,reset:()=>commit(structuredClone(defaults),{},true)});
 window.scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;const a=b.dataset;
 if(b.matches('a[href^="#"]')){if(viewer.open)viewer.close();mast.classList.remove('expanded');if(b.hash===location.hash){e.preventDefault();if(getRoute()!=='admin')render()}return}
 if(a.save){toggle(a.save);if(viewer.open)viewer.querySelector('.photo-actions a:last-child span').textContent=saved.length}
 if(a.view)light(a.view);
 if(a.filter){currentFilter=a.filter;$('#works').outerHTML=work();[...document.querySelectorAll('[data-filter]')].find(el=>el.dataset.filter===a.filter)?.focus({preventScroll:true})}
 if(a.move)(viewer.open?movePic:changeSlide)(Number(a.move));
 if('hide'in a)viewer.close();
 if(a.copy==='draft')copyText(draft(),'已複製邀約內容');
 if(a.copy==='list')copyText(listText(),'已複製選片與原作連結');
 if(a.copy==='mail')copyText(mail,'已複製工作信箱');
});
document.addEventListener('input',e=>{const id=e.target.dataset.note;if(id&&saved.includes(id))notes[id]=e.target.value});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&mast.classList.contains('expanded')){$('#menu').click();$('#menu').focus()}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(viewer.open){movePic(d);e.preventDefault()}
 else if($('.cover')?.getBoundingClientRect().bottom>100){changeSlide(d);e.preventDefault()}
});
window.addEventListener('hashchange',render);
window.addEventListener('storage',async e=>{
 if(e.key===key){try{
   saved=JSON.parse(e.newValue||'[]').filter(id=>ids().includes(id));
   if(!viewer.open&&getRoute()!=='admin') render();
 }catch{}}
 if(e.key===key+'-edition'&&getRoute()!=='admin'){
  active=0;await storage();render();
 }
});
storage().then(render);
})();
