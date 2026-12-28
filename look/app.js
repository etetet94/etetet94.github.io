(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const main=$('#main'),mast=$('#mast'),foot=$('#foot'),tray=$('#tray')
const base=window.FIT_DATA, initial=()=>JSON.parse(JSON.stringify(base))
const esc=v=>String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))
const image=f=>/^data:image\/(webp|png|jpe?g);base64,/i.test(f)?f:window.FIT_IMAGES?.[f]||'img/'+f
const img=(f,alt='',extra='')=>`<img src="${esc(image(f))}" alt="${esc(alt)}" ${extra}>`
const cash=n=>'NT$ '+Number(n).toLocaleString('en-US')
const icon=(n,s=21)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${({
heart:'<path d="M20.7 5.6a5.35 5.35 0 0 0-7.6 0L12 6.8l-1.1-1.2a5.36 5.36 0 0 0-7.6 7.55L12 21l8.7-7.85a5.37 5.37 0 0 0 0-7.55Z"/>',
bag:'<path d="M4.2 7.8h15.6l1.1 13H3.1z"/><path d="M8.4 9V6a3.6 3.6 0 1 1 7.2 0v3"/>',
ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.7" r=".5" fill="currentColor"/>',
right:'<path d="M2 12h19m-7-7 7 7-7 7"/>',left:'<path d="M22 12H3m7-7-7 7 7 7"/>',
ext:'<path d="M5 19 19 5M5 5h14v14"/>', close:'<path d="m5 5 14 14M5 19 19 5"/>',
menu:'<path d="M2 8h20M2 16h15"/>',ruler:'<path d="M2 7h20v10H2zm4 0v4m4-4v2m4-2v4m4-4v2"/>',
plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="m4 12 5 5L20 6"/>',
expand:'<path d="M4 9V4h5M4 15v5h5m11-5v5h-5M15 4h5v5"/>'
})[n]}</svg>`
const star=`<svg class="star" aria-hidden="true" viewBox="0 0 48 52"><path d="M25 0Q23 24 48 25Q24 25 23 52Q24 27 0 27Q23 26 25 0" fill="currentColor"/></svg>`
const logo=`<svg class="orbit" viewBox="0 0 58 40" fill="currentColor" aria-hidden="true"><path d="M29 1q-4 18 23 17-26 2-33 21Q24 20 1 22 22 19 29 1Z"/><ellipse cx="28" cy="20" rx="28" ry="8" transform="rotate(-24 28 20)" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M47 0q-1 7 8 6-9 1-11 8 1-7-7-6 8-1 10-8Z"/></svg>`
const wordmark=`<button class="wordmark" data-go="home" aria-label="選品室首頁">${logo}<b>FIT CHECK</b></button>`
const mark=`<svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linejoin="round" stroke="currentColor" aria-hidden="true"><path d="M5.5 3h13v18L12 16.6 5.5 21z"/></svg>`
const social=''
const ext=(url,t,c='')=>''
const routes={edit:'選品一覽',pair:'私服試搭',fit:'褲長筆記',guide:'購買須知',about:'關於選品室'}
const paths=()=>Object.keys(routes).map(k=>`<button data-go="${k}" ${route===k?'aria-current="page"':''}>${routes[k]}</button>`).join('')
let data=initial(),db,route,slide=0,category='全部',shop='',timer,selection,viewIdx=0,fitSize='S',own='',previous
let likes=[],bag=[]
try{let s=JSON.parse(localStorage.getItem('et-fit-check-picks')||'{}');if(Array.isArray(s.likes))likes=s.likes;if(Array.isArray(s.bag))bag=s.bag}catch{}
function flash(t){clearTimeout(timer);$('#notice').textContent=t;$('#notice').classList.add('show');timer=setTimeout(()=>$('#notice').classList.remove('show'),2600)}
function persist(){try{localStorage.setItem('et-fit-check-picks',JSON.stringify({likes,bag}))}catch{flash('瀏覽器限制儲存，清單只保留到本次瀏覽結束。')}counts()}
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open('et-fit-check-local-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>res(r.result);r.onerror=rej;r.onblocked=rej})}
function record(value){return new Promise((res,rej)=>{
 if(!db)return rej(new Error('請允許瀏覽器在本機儲存資料'))
 const tx=db.transaction('state',value?'readwrite':'readonly'),s=tx.objectStore('state'),q=value?s.put(value,'site'):s.get('site')
 tx.oncomplete=()=>res(q.result);tx.onabort=()=>rej(new Error('儲存失敗，請確認瀏覽器剩餘空間。'))
})}
async function save(next){await record(next);data=JSON.parse(JSON.stringify(next));try{localStorage.setItem('et-fit-check-site-saved',String(Date.now()))}catch{}return data}
const reset=()=>save(initial())
const visible=()=>data.products.filter(p=>!p.hidden), get=id=>visible().find(p=>p.id===id)
const isClosed=(p,snapshot)=>p.paused||snapshot.shops[p.shop].paused||(p.until&&p.until<new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date()))
const closed=p=>isClosed(p,data)
const shopNames={basic:'Daily',weekend:'Weekend',studio:'Studio'}
const shade={'黑':'#211f21','白':'#fbfbfa','藏藍':'#1b2841','黑色':'#262525','藍色':'#536681','卡其色':'#bea788','咖色':'#634533','白色':'#fff','米白':'#ebe5d6','灰色':'#aca9a6','深灰':'#676569','酒紅色':'#782936','燕麥色':'#cfc2b1','炭黑':'#242126','灰色':'#bdbbbb','岩灰':'#4d494e'}
const dot=c=>`<span class="sw" style="background:${shade[c]||'#ddd'}" title="${esc(c)}"></span>`
function counts(){
 const n=bag.reduce((t,b)=>get(b.id)?t+b.qty:t,0),l=likes.filter(get).length
 if($('#num')){$('#num').textContent=n;$('.bagbtn').setAttribute('aria-label','選款清單，'+n+' 件');$('.favbtn').classList.toggle('has',!!l)}
}
function header(){
 mast.innerHTML=`<div class="wrap top"><button class="menu" data-tray="menu" aria-label="選單">${icon('menu',24)}</button>${wordmark}<nav aria-label="主選單">${paths()}</nav><div class="tools"><button data-book class="bookbtn" aria-label="搭配本">${mark}<span>搭配本</span></button><button data-go="admin" aria-label="管理試用">管理</button><button class="favbtn" data-tray="likes" aria-label="我的收藏">${icon('heart',22)}</button><button class="bagbtn" data-tray="bag">${icon('bag',23)}<span id="num"></span></button></div></div>`
 foot.innerHTML=`<div class="wrap"><div class="links">${wordmark}<nav>${paths()}</nav><a href="../gallery.html" target="_top">作品展廳 ↗</a></div><div class="credit"><span>ET. Studio　／　插畫、尺寸與售價皆為示例，變更只存於此瀏覽器。</span><button data-go="admin">管理試用 ↗</button></div></div>`
 counts()
}
// A look is always made from catalogue entries. No colour filters or inferred sizes.
function cover(p){return p?.images[0]||data.cover}
const folio=x=>String(x).padStart(2,'0')
const singlePage=()=>matchMedia('(max-width: 760px)').matches
let frontPage=true
const inkCircle=`<svg class="oval" viewBox="0 0 107 85" fill="none" stroke="currentColor" aria-hidden="true"><path d="M70 9C24 5-17 71 18 77c41 7 105-71 72-73C68 1 36 22 29 31" stroke-width="2.2"/><path d="M96 8C110 21 42 94 13 77" stroke-width=".9"/></svg>`
function spreads(snapshot=data){
 const entries=snapshot.products.filter(p=>!p.hidden), live=entries.filter(p=>!isClosed(p,snapshot))
 const curated=[]
 for(const look of snapshot.looks||[]){
  if(!Array.isArray(look)||look.length!==2)continue
  const row=look.map((x,i)=>{
   const p=live.find(p=>p.id===x?.id&&p.category===(i?'褲款':'上衣'))
   return p&&{id:p.id,color:p.colors.includes(x.color)?x.color:p.colors[0]||''}
  })
  if(row.every(Boolean))curated.push(row)
 }
 if(curated.length)return curated.slice(0,4)
 const all=live.length?live:entries
 const find=id=>all.find(p=>p.id===id),by=category=>all.filter(p=>p.category===category)
 const tops=by('上衣'), pants=by('褲款')
 let pages=[]
 function add(a,b,colors=[]){
   if(!a||(b&&(a.category!=='上衣'||b.category!=='褲款')))return
   const list=[a,b].filter(Boolean).map((p,i)=>({id:p.id,color:p.colors.includes(colors[i])?colors[i]:p.colors[0]||''}))
   if(!pages.some(s=>JSON.stringify(s)===JSON.stringify(list)))pages.push(list)
 }
 const lead=find(snapshot.featured)||all[0]
 if(!lead)return []
 if(!tops.length||!pants.length)return [lead,...all.filter(p=>p!==lead)].slice(0,3).map(p=>[{id:p.id,color:p.colors[0]||''}])
 if(!['上衣','褲款'].includes(lead.category))add(lead)
 else add(lead.category==='上衣'?lead:(find('shoulder')||tops[0]),lead.category==='褲款'?lead:(find('denim')||pants[0]),[lead.id==='neck'?'白色':'黑','藍色'])
 add(find('neck')||tops.at(-1),find('stud')||find('low')||pants[0],['酒紅色',''])
 add(find('shoulder')||tops[0],find('cotton')||pants.at(-1),['白','灰色'])
 add(find('neck')||tops[0],find('low')||pants[0],['燕麥色',''])
 return pages
}
function charm(){
 const beads=Array.from({length:14},(_,i)=>`<circle cx="${62-20*Math.sin(i*.152)}" cy="${i*7+1}" r="3.6" fill="url(#bead)"/>`).join('')
 return `<svg aria-hidden="true" class="charm" viewBox="0 0 110 208">
 <defs>
 <radialGradient id="bead" cx=".29" cy=".24" r=".83"><stop stop-color="#fff"/><stop offset=".23" stop-color="#f8fdff"/><stop offset=".45" stop-color="#747986"/><stop offset=".59" stop-color="#242532"/><stop offset=".86" stop-color="#c2c6cb"/><stop offset="1" stop-color="#343744"/></radialGradient>
 <linearGradient id="alloy" x1="0" x2=".3" y2="1"><stop stop-color="#212332"/><stop offset=".12" stop-color="#a5adbd"/><stop offset=".2" stop-color="#fff"/><stop offset=".3" stop-color="#d6deef"/><stop offset=".4" stop-color="#595d69"/><stop offset=".44" stop-color="#efeffb"/><stop offset=".52" stop-color="#383941"/><stop offset=".6" stop-color="#0d0d13"/><stop offset=".71" stop-color="#c5cad4"/><stop offset=".77" stop-color="#fff"/><stop offset=".93" stop-color="#494956"/><stop offset="1" stop-color="#dedee4"/></linearGradient>
 <radialGradient id="gloss" cx=".39" cy=".32" r=".71"><stop stop-color="#fff"/><stop offset=".31" stop-color="#edf0fb"/><stop offset=".58" stop-color="#a1a6b5"/><stop offset=".72" stop-color="#22222a"/><stop offset=".87" stop-color="#858695"/><stop offset=".97" stop-color="#fdfdff"/></radialGradient>
 </defs>
 <path d="M62 2Q40 50 43 96" fill="none" stroke="#63636d" stroke-width="2"/>${beads}
 <g transform="rotate(-15 45 105)"><ellipse cx="44" cy="103" rx="7" ry="11" stroke="url(#alloy)" stroke-width="5" fill="none"/>
 <path d="M44 121C24 90-9 122 10 151Q18 164 40 191Q44 196 50 189C60 175 98 156 87 125Q77 99 53 113Z" fill="url(#alloy)" stroke="#43454e" stroke-width=".9"/>
 <path d="M44 130C32 103 4 123 15 144Q19 151 44 182C52 171 88 149 79 127Q66 103 44 130" fill="#18181f" stroke="url(#gloss)" stroke-width="6"/>
 <path d="M44 136C22 105-2 143 44 175C52 166 88 142 74 128Q61 116 44 136Z" fill="url(#gloss)"/>
 <path d="M17 123Q32 103 43 125Q32 113 17 123M50 131Q67 103 77 123Q64 115 50 131M46 168Q73 148 74 135Q75 148 46 168" fill="white"/>
 <path d="M46 144q0 6 7 6-7 0-7 8 0-8-7-8 7 0 7-6Z" fill="#636574"/>
 </g><path d="M85 94Q86 116 104 116Q85 116 85 139Q85 116 67 116Q85 116 85 94Z" fill="#fff"/></svg>`
}
function featureSheet(pair,n){
 const x=pair[1]||pair[0],p=get(x.id),k=p.id
 const top=`<div class="coverline"><span>FIT CHECK</span>${star}<span>DETAIL　${folio(n+1)}</span></div>`
 const btn=(label,details='')=>`<button data-product="${esc(k)}" class="insideCTA">${label} ${icon('ext',16)}</button>${details}`
 return `<div class="leftleaf feature other">${img(p.colorImages?.[x.color]||cover(p),p.name,'class="cover-photo"')}${top}<div class="featurecopy"><h3>${esc(p.name)}</h3>${btn('查看單品')}</div></div>`
}
function coverSheet(n,pair){
 if(n>0)return featureSheet(pair,n)
 const photo=data.cover
 return `<div class="leftleaf">
  ${img(photo,photo===data.cover?'選品室 · FIT CHECK':'搭配細節','class="cover-photo" fetchpriority="high"')}
  <div class="coverline"><span>STYLE JOURNAL</span>${star}<span>選品室　/　01</span></div>
  <div class="cover-text">
   <h1><svg viewBox="0 0 440 154" role="img" aria-label="Closet"><text x="8" y="143" fill="currentColor" textLength="423" lengthAdjust="spacingAndGlyphs">CLOSET</text></svg><em>Edit<svg viewBox="0 0 50 46" aria-hidden="true"><path d="M19 40C1 16 14 1 21 23 42-4 61 11 15 41" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg></em></h1>
   <div class="edition"><div><b>衣櫥練習簿</b><small>by ET. Studio</small></div><span class="barcode" aria-hidden="true"></span></div>
  </div>
  <button data-cover class="cover-link" aria-label="${singlePage()&&looks.length?'翻開私服誌':'關於選品室'}"></button>
 </div>`
}
const handNotes={shoulder:'boat neck',denim:'wide denim',cotton:'easy fit',low:'low waist',stud:'soft flare',boots:'block heel',neck:'high neck'}
function pieces(list){
 return list.map(({id,color},i)=>{
  const p=get(id),photo=p.colorImages?.[color]||cover(p)
  return `<button class="piece p${i}" data-piece="${i}" aria-label="查看${esc(p.name)} ${esc(color)}">
  ${img(photo,p.name)}<span class="pin">${icon('plus',19)}</span></button>`
 }).join('')
}
function palette(x,index){
 const p=get(x.id)
 return `<div class="swatchrow"><button class="line-name" data-piece="${index}" title="${esc(p.name)}">${esc(p.name==='棉質寬褲'?'棉質寬褲':p.name)}</button>
 <div class="tints" role="group" aria-label="${esc(p.name)}配色">${p.colors.length?p.colors.map(c=>`<button data-ink="${index}" data-tint="${esc(c)}" aria-label="${esc(p.name+' '+c)}" title="${esc(c)}" aria-pressed="${x.color===c}">${dot(c)}</button>`).join(''):`<span>${p.sizes.map(esc).join('  ')}</span>`}</div></div>`
}
function lookSheetUI(look,n,count){
 if(!look)return `<div class="rightleaf"><div class="rest">這期的衣服還在整理中。<button class="underline" data-go="about">關於選品室 ${icon('ext')}</button></div></div>`
 const list=look.map(v=>get(v.id)),two=list.length===2,active=!list.some(closed)
 return `<div class="rightleaf ${two?'duo':'solo'}">
 <div class="look-top"><h2>LOOK <i>${folio(n+1)}${inkCircle}</i></h2><div><span>${two?'兩件小計':'單件價格'}</span><b>${cash(list.reduce((v,p)=>v+Number(p.price),0))}</b></div></div>
 <div class="cuttings">${pieces(look)}${two?`<div class="inknote">${handNotes[look[1].id]||'mix & match'}<svg viewBox="0 0 108 62" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10 4Q2 29 26 31C53 33 53 1 34 19C19 35 61 57 93 47M77 37L95 47 76 58"/></svg></div>`:''}</div>
 <div class="readout">${look.map(palette).join('')}</div>
 <div class="page-actions">
 ${two&&active?`<button class="stash" data-stash>${mark}<span>存入搭配本</span></button><button class="try" data-try>試搭這套 ${icon('ext',17)}</button>`:`<button class="try" data-piece="0">${active?'查看單品':'已收單・查看款式'} ${icon('ext',17)}</button>`}
 </div></div>`
}
let looks=[]
function hero(){
 const n=slide,list=looks[n],count=looks.length
 const sw=`<button class="back" data-slide="-1" aria-label="上一頁">${icon('left',26)}</button>`
 const fw=`<button class="next" data-slide="1" aria-label="下一頁">${icon('right',26)}</button>`
 return `<section class="hero${frontPage?' front':''}" aria-label="衣櫥練習簿">
 ${img('backdrop.svg','','class="texture"')}
 <div class="set">
 <div class="spine">
 <div class="zine">${coverSheet(n,list)}${lookSheetUI(list,n,count)}</div>${charm()}
 </div>
 <div class="paging" ${count?'':'hidden'}>${sw}<div class="ticks"><button data-leaf="-1" aria-label="封面" aria-pressed="${frontPage}">${star}</button>${looks.map((_,i)=>`<button data-leaf="${i}" aria-label="搭配 ${i+1}" aria-pressed="${i===n&&!(singlePage()&&frontPage)}">${folio(i+1)}</button>`).join('')}</div>${fw}</div>
 </div>
 <div class="lowerbar"><button class="browseAll" data-go="edit">逛全部單品 ${icon('right',16)}</button>
 <div class="pages-label" aria-live="polite">LOOK ${folio(n+1)} <span>/ ${folio(count)}</span></div>
 <button class="turn" data-slide="1" ${count?'':'hidden'}>翻開私服誌 ${icon('right',19)}</button>
 ${n>0?'<button class="read-detail" data-unfold>看褲款細節　↗</button>':''}
 <button class="mybook" data-book>${mark} 搭配本</button></div>
 </section>`
}
function love(p){let on=likes.includes(p.id);return `<button data-love="${esc(p.id)}" class="love" aria-label="收藏 ${esc(p.name)}" aria-pressed="${on}">${icon('heart',19)}</button>`}
function card(p){
 const alt=p.images.find((s,i)=>i>0&&s!==p.chart?.image)
 return `<article class="item"><button data-product="${esc(p.id)}" class="itemLink"><span class="itemPhoto">${img(cover(p),p.name,'loading="lazy"')}${alt?img(alt,'','class="hoveralt" loading="lazy"'):''}${closed(p)?`<small>已收單</small>`:''}</span><span class="prodName">${esc(p.name)}</span><span class="spec-line">${esc(shopNames[p.shop])}<small>${p.sizes.map(esc).join('　')|| (p.colors.length?p.colors.length+' 色':'單款')}</small></span><span class="money">${cash(p.price)}<span>${p.colors.slice(0,5).map(dot).join('')}${p.colors.length>5?'+'+(p.colors.length-5):''}</span></span></button>${love(p)}</article>`
}
let compact=false
const gridMark='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>'
const listMark='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 5h3m3 0h12M3 12h3m3 0h12M3 19h3m3 0h12"/></svg>'
function grid(){
 let list=visible().filter(p=>(category==='全部'||p.category===category)&&(!shop||shop===p.shop))
 return `<div class="grid">${list.map(card).join('')||`<div class="empty"><p>這個賣場沒有這類單品。</p><button class="underline" data-cat="全部" data-all>查看全部選品</button></div>`}</div>`
}
function edit(){return `<section class="wrap edit" id="edit"><div class="sectiontop"><h2>INDEX<span>選品一覽</span></h2><div class="display-mode" role="group" aria-label="瀏覽方式"><button data-mode="photos" aria-pressed="${!compact}" aria-label="照片牆">${gridMark}</button><button data-mode="list" aria-pressed="${compact}" aria-label="規格列表">${listMark}</button></div><div class="filter">${['全部',...new Set(visible().map(p=>p.category))].map(c=>`<button data-cat="${esc(c)}" aria-pressed="${category===c}">${esc(c)}</button>`).join('')}<select aria-label="依賣場篩選" id="shop"><option value="">所有賣場</option>${Object.keys(data.shops).map(k=>`<option value="${k}" ${shop===k?'selected':''}>${shopNames[k]}</option>`).join('')}</select></div></div><div id="products" class="${compact?'compact':''}">${grid()}</div></section>`}
function journal(){if(!get('low')&&!get('cotton'))return '';return `<section class="journal wrap">${img(cover(get('low')||get('cotton')),'褲款細節','loading="lazy"')}<div><h2>Fit Notes</h2><h3>這件褲子，會落在哪裡？</h3><p>拿出平常穿得最順的一件，從褲頭量到褲腳。<br>記下長度，就能對照不同版型的差距。</p><button class="underline" data-go="fit">打開褲長筆記 ${icon('right',19)}</button></div></section>`}
function go(k){
 if(tray.open)tray.close()
 if(k==='edit'&&route==='home'){document.getElementById('edit').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
 if(k===route){render();return}
 location.hash=k
}
function render(){
 if(tray.open)tray.close()
 route=location.hash.slice(1).split('?')[0]||'home'
 if(route==='main'){main.focus();return}
 if(!['home','admin',...Object.keys(routes)].includes(route))route='home'
 let admin=route==='admin'
 mast.hidden=foot.hidden=admin
 document.title=`${routes[route]||(admin?'管理試用':'衣櫥練習簿')} · FIT CHECK`
 main.replaceChildren()
 if(admin)window.renderManager(main,data,{save,reset,image,go,spreads})
 else{
  header()
  if(!visible().find(p=>p.category===category))category='全部'
  slide=0;frontPage=true;looks=spreads()
  main.innerHTML=route==='home'?hero()+edit()+journal():route==='edit'?edit()+journal():route==='pair'?outfitPage():route==='fit'?measure():route==='guide'?guide():about()
 }
 window.scrollTo(0,0)
}


function about(){return `<section class="wrap about">${img(data.cover,"本期封面")}<div><h1>Fit Check</h1><p>${esc(data.intro)}</p><button class="solid" data-go="edit">查看選品 →</button></div></section>`}
function guide(){return `<section class="wrap extra"><h1>Shopping Guide <span>購買須知</span></h1><p>先選好款式，打開右上角的選款清單，可依系列複製試算結果，本展示不開放下單。</p><section class="stores">${Object.entries(data.shops).map(([k,b])=>`<div><h3>${esc(b.name)}</h3><p>${esc(b.shipping)}</p>${b.support?`<p>${esc(b.support)}</p>`:''}${b.paused?'已暫停收單':ext(b.url,'查看原賣場 '+icon('ext',15),'underline')}</div>`).join('')}</section>${[
 ['清單加入後就算訂購了嗎？','清單只留在這個瀏覽器，方便比較各系列的款式。不會傳送訂單或保留庫存。此展示不提供結帳。'],
 ['可以跨系列試搭嗎？','可以。在私服試搭各挑一件上衣和褲子，點色票換色。喜歡的組合可以存入搭配本，也可以一起加入選款清單。'],
 ['不知道該挑哪個尺寸？','有尺寸表的款式可以在單品頁查看。比較褲長時，用同樣的測量方式量一件自己常穿的褲子，再對照褲長筆記。腰線與布料不同，穿起來的位置也會不同。'],
 ['想把選款帶走？','在清單下方按「複製選款清單」，就能把款式、規格、數量與試算金額貼到自己的筆記。']
 ].map(([a,b])=>`<details><summary>${a}${icon('plus')}</summary><p>${b}</p></details>`).join('')}</section>`}
let outfit=[null,null]
const comboOptions=i=>visible().filter(p=>p.category===(i?'褲款':'上衣')&&!closed(p))
function outfitSide(i,force){
 const opts=comboOptions(i)
 let item=outfit[i]
 if(force||!item||!opts.find(p=>p.id===item.id)){
  const a=opts.find(p=>p.id===force)||opts.find(p=>p.id===(i?'denim':'shoulder'))||opts[0]
  if(!a){outfit[i]=null;return ''}
  item=outfit[i]={id:a.id,qty:1,color:a.colors[0]||'',size:a.sizes.length===1?a.sizes[0]:''}
 }
 const p=get(item.id),name=i?'褲款':'上衣'
 if(!p.colors.includes(item.color))item.color=p.colors[0]||''
 if(!p.sizes.includes(item.size))item.size=p.sizes.length===1?p.sizes[0]:''
 const shown=p.colorImages?.[item.color]||cover(p)
 const choices=(a,key,title)=>a.length?`<div class="pairchoose" role="group" aria-label="${name}${title}">${a.map(v=>`<button data-side="${i}" data-opt="${key}" data-val="${esc(v)}" aria-label="${name}${title} ${esc(v)}" aria-pressed="${v===item[key]}">${key==='color'?dot(v):esc(v)}</button>`).join('')}${key==='color'?`<span>${esc(item.color)}</span>`:''}</div>`:''
 return `<section><button class="pairimg" data-garment="${i}" aria-label="查看${esc(p.name)}">${img(shown,p.name)}</button><select data-switch="${i}" aria-label="更換${name}">${opts.map(z=>`<option value="${esc(z.id)}" ${p.id===z.id?'selected':''}>${esc(z.name)}</option>`).join('')}</select>${choices(p.colors,'color','顏色')}${choices(p.sizes,'size','尺寸')}<span class="hint">${cash(p.price)}</span></section>`
}
function outfitPage(){
 return `<section class="wrap extra pairing"><div class="fithead"><h1>Fitting Room<span>私服試搭</span></h1><button class="underline" data-book>${mark} 搭配本</button></div><p>點色票換色，點品名換款。</p><div id="pairview">${pairView()}</div></section>`
}
function pairView(){
 const items=[outfitSide(0),outfitSide(1)]
 if(items.some(i=>!i))return empty('目前上衣或褲款已收單，先逛逛其他選品。')
 const [a,b]=outfit.map(x=>get(x.id))
 return `<div class="mix">${items.join('')}</div><div class="mixbar"><div><b>兩件小計　${cash(a.price+b.price)}</b><p class="hint">${a.shop===b.shop?'同系列搭配':'跨系列搭配'}，不含運費與優惠。</p></div><button class="stash" data-stash>${mark} 存入搭配本</button><button class="solid" data-mix>整套加入清單 ${icon('bag',18)}</button></div><p id="pairErr" role="alert"></p>`
}
function addPair(){
 if(!outfit.every(validItem)){ $('#pairErr').textContent='請先選好兩件單品的尺寸與顏色。';return }
 const next=bag.map(o=>({...o}))
 for(const x of outfit){
  const match=next.find(z=>z.id===x.id&&z.size===x.size&&z.color===x.color)
  if(match&&match.qty>=99){$('#pairErr').textContent='清單裡的同一規格最多可放 99 件。';return}
  if(match)match.qty++;else next.push({...x})
 }
 bag=next;persist();showBag()
}

function measure(){
 const rows=['low','cotton'].map(get).filter(p=>p?.chart)
 return `<section class="wrap extra fit"><h1>Fit Notes <span>褲長筆記</span></h1><p>把你的褲子平放，沿外側從褲頭量到褲腳。填入長度，比較同一尺碼在不同版型的差別。</p>
 <div class="measure"><div><label for="own">常穿的褲長（cm）</label><input id="own" type="number" min="40" max="160" step="0.1" inputmode="decimal" placeholder="例如 100" value="${esc(own)}"></div><div>查看尺碼<div class="chips">${['XS','S','M','L','XL'].map(s=>`<button data-fit="${s}" aria-pressed="${fitSize===s}">${s}</button>`).join('')}</div></div></div>
 <div id="metrics" aria-live="polite">${metrics(rows)}</div><p class="hint">單位為公分。不同腰線、版型的同名尺碼不等同。手工測量可能有約 1–3 公分誤差。只收錄有褲長資料的款式。</p><button data-go="edit" class="underline">查看本期選品 ${icon('right',16)}</button></section>`
}
function metrics(rows){
 if(!rows.length)return '<p>目前沒有附褲長表的款式。</p>'
 if(own!==''&&(+own<40||+own>160||!Number.isFinite(+own)))return '<p>請輸入 40 到 160 之間的褲長。</p>'
 const scale=Math.max(110,+own)
 const per=x=>Math.max(0,(x-30)/(scale-30)*100)
 return rows.map(p=>{
 let r=p.chart.rows.find(x=>x[0]===fitSize),length=r?.[p.chart.columns.indexOf('褲長')],dif=+((length-own).toFixed(1))
 return `<div class="metric"><button data-product="${p.id}">${img(cover(p),p.name)}</button><div><button class="textleft" data-product="${p.id}">${esc(p.name)} ${icon('ext',14)}</button>${length?`<div class="ruler"><div style="width:${per(length)}%"></div>${own?`<i style="left:${per(+own)}%"></i>`:''}</div><div class="diff"><span>${fitSize}　${length} cm</span>${own?(dif===0?'和你的褲長相同':`比你的褲子${dif>0?'長':'短'} ${Math.abs(dif)} cm`):'輸入褲長可比較'}</div>`:`<p>這款沒有 ${fitSize}，可查 ${p.sizes.join('、')}。</p>`}</div></div>`
 }).join('')
}
function pop(type,title,content){
 if(!tray.open){previous=document.activeElement;tray.showModal()}
 tray.className=type;tray.innerHTML=`<div class="traybar"><h2 id="traytitle">${esc(title)}</h2><button data-close aria-label="關閉">${icon('close',24)}</button></div><div class="traycontent">${content}</div>`
 tray.scrollTop=0;tray.querySelector('[data-close]').focus({preventScroll:true})
}
function browse(k){
 if(k==='menu')return pop('sidemenu','FIT CHECK',`<nav>${paths()}</nav><button class="underline" data-go="admin">管理試用 ${icon('ext',15)}</button>`)
 if(k==='likes'){
 const l=likes.map(get).filter(Boolean);return pop('side','我的收藏',l.length?`<div class="grid">${l.map(card).join('')}</div>`:empty('還沒有收藏。看到喜歡的單品，點一下愛心就能留在這裡。'))
 }
 if(k==='bag')return showBag()
}
function empty(s){return `<div class="empty"><p>${s}</p><button class="solid" data-go="edit">看看選品 ${icon('right')}</button></div>`}
function validItem(x){let p=get(x.id);return p&&!closed(p)&&(!p.colors.length||p.colors.includes(x.color))&&(!p.sizes.length||p.sizes.includes(x.size))}
const specs=x=>[x.color,x.size].filter(Boolean).map(esc).join(' · ')||'單款'
function showBag(){
 let blocks=Object.entries(data.shops).map(([k,s])=>{
 let list=bag.filter(b=>get(b.id)?.shop===k)
 if(!list.length)return ''
 const ok=list.filter(validItem)
 return `<section class="order"><h3>${esc(shopNames[k])}</h3><p class="hint">${esc(s.shipping)}</p>${list.map(x=>{
 let p=get(x.id),i=bag.indexOf(x)
 return `<div class="lineitem"><button data-repick="${i}" class="thumb">${img(p.colorImages?.[x.color]||cover(p),p.name)}</button><div><strong>${esc(p.name)}</strong><span>${specs(x)}</span>${validItem(x)?`<div class="qty"><button aria-label="少一件" data-less="${i}" ${x.qty<=1?'disabled':''}>${icon('minus',14)}</button>${x.qty}<button aria-label="多一件" data-more="${i}" ${x.qty>=99?'disabled':''}>${icon('plus',14)}</button></div>`:'<em>已收單或規格有變，未計入</em>'}</div><div><span>${cash(p.price*x.qty)}</span><button data-remove="${i}">移除</button></div></div>`
 }).join('')}${ok.length?`<div class="subtotal">單品小計 <b>${cash(ok.reduce((t,b)=>t+get(b.id).price*b.qty,0))}</b></div>${ext(s.url,'前往'+esc(shopNames[k])+'下單 '+icon('ext',16),'solid')}`:''}</section>`
 }).join('')
 pop('side basket','選款清單',blocks?`<p class="hint">已按系列分開。數量與小計只存於此裝置，不會送出訂單。</p>${blocks}<button class="underline" data-copy>複製選款清單</button><textarea id="backup" hidden readonly aria-label="手動複製清單"></textarea>`:empty('清單還是空的。挑好顏色和尺碼後，就能按賣場分開整理。'))
}
async function copyBag(){
 const txt=Object.keys(data.shops).map(k=>{
 const rows=bag.filter(x=>validItem(x)&&get(x.id).shop===k)
 return rows.length?[shopNames[k],...rows.map(x=>`${get(x.id).name} ${[x.color,x.size].filter(Boolean).join(' ')} × ${x.qty}　${cash(get(x.id).price*x.qty)}`),data.shops[k].url].join('\n'):''
 }).filter(Boolean).join('\n\n')
 if(!txt){tray.querySelector('[data-copy]').textContent='沒有可選購款式';return}
 try{await navigator.clipboard.writeText(txt);tray.querySelector('[data-copy]').textContent='已複製清單 ✓'}catch{const f=$('#backup');if(f){f.hidden=false;f.value=txt;f.select()}}
}
function product(id,preset){
 const p=get(id)
 if(!p)return
 const has=(a,x)=>a.includes(x)?x:(a.length===1?a[0]:'')
 selection={id,color:has(p.colors,preset?.color),size:has(p.sizes,preset?.size),qty:preset?.qty||1,index:preset?bag.indexOf(preset):-1}
 const first=p.colorImages?.[selection.color]||cover(p)
 viewIdx=Math.max(p.images.indexOf(first),0)
 const choice=(a,k,t)=>a.length?`<fieldset><legend>${t}</legend><div class="chips">${a.map(s=>`<button data-pick="${k}" data-value="${esc(s)}" aria-pressed="${selection[k]===s}">${k==='color'?dot(s):''}${esc(s)}</button>`).join('')}</div></fieldset>`:''
 const chart=p.chart?`<details class="chart"><summary>${icon('ruler',18)} 尺寸表（cm）${icon('plus',16)}</summary><div class="tablewrap"><table><thead><tr>${p.chart.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${p.chart.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><small>${esc(p.chart.note)}</small></details>`:''
 pop('product',p.name,`<div class="gallery"><div class="bigshot">${img(first,p.name)}${p.images.length>1?`<button data-step="-1" aria-label="前一張">${icon('left',18)}</button><button data-step="1" aria-label="下一張">${icon('right',18)}</button>`:''}</div><div class="thumbs">${p.images.map((s,i)=>`<button data-photo="${i}" aria-label="第 ${i+1} 張" aria-pressed="${viewIdx===i}">${img(s)}</button>`).join('')}</div></div>
 <div class="details"><div class="cost">${cash(p.price)}${love(p)}</div>
 <p class="hint">${esc(shopNames[p.shop])}　·　${esc(data.shops[p.shop].shipping)}</p>${p.until?`<p>收單至 ${esc(p.until)}（台灣時間）</p>`:''}
 ${choice(p.colors,'color','顏色')}${choice(p.sizes,'size','尺寸')}${chart}
 <div class="act"><div class="qty"><button aria-label="少一件" data-qty="-1">${icon('minus',15)}</button><span id="q">${selection.qty}</span><button aria-label="多一件" data-qty="1">${icon('plus',15)}</button></div><span id="sum">${cash(p.price*selection.qty)}</span></div>
 <p id="err" role="alert"></p><button class="solid" data-add ${closed(p)?'disabled':''}>${closed(p)?'這款已收單':selection.index>=0?'更新清單':icon('bag',18)+' 加入選款清單'}</button>
 ${!closed(p)?ext(data.shops[p.shop].url,'直接查看原賣場 '+icon('ext',15),'underline'):''}<p class="hint">展示用款式與價格，不會建立訂單。</p></div>`)
}
function photo(idx){
 const p=get(selection.id)
 viewIdx=(idx+p.images.length)%p.images.length
 $('.bigshot img').src=image(p.images[viewIdx])
 $$('[data-photo]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.photo===viewIdx);if(+b.dataset.photo===viewIdx)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-30})
}
function add(){
 let {id,color,size,qty,index}=selection,p=get(id)
 if(!validItem(selection)){$('#err').textContent=closed(p)?'本款已收單。':'請先選擇'+(p.colors.length&&!color?'顏色':'尺寸')+'。';return}
 const same=bag.find((x,i)=>i!==index&&x.id===id&&x.color===color&&x.size===size)
 if(same&&same.qty+qty>99){$('#err').textContent='這個規格最多可暫存 99 件，請先調整清單。';return}
 if(index>=0)bag.splice(index,1)
 if(same)same.qty+=qty
 else bag.push({id,color,size,qty})
 persist();showBag()
}


// Keep only the pair of product IDs and colours. Resolve everything else against today's edit.
const matchbookKey='et-fit-check-matchbook-v1'
let temporaryBook=null
function readLooks(){
 if(temporaryBook)return temporaryBook
 try{
  const rows=JSON.parse(localStorage.getItem(matchbookKey)||'[]')
  return Array.isArray(rows)?rows.filter(r=>Array.isArray(r)&&r.length===2&&r.every(x=>typeof x?.id==='string'&&typeof x.color==='string')).map(r=>r.map(({id,color})=>({id,color}))):[]
 }catch{return []}
}
function writeLooks(rows){
 try{localStorage.setItem(matchbookKey,JSON.stringify(rows));temporaryBook=null}
 catch{temporaryBook=rows}
}
const sameLook=(a,b)=>a.every((x,i)=>x.id===b[i].id&&x.color===b[i].color)
function lookPart({id,color},i){
 const p=get(id),kind=i?'褲款':'上衣'
 if(!p||p.category!==kind)return {kind,reason:'已下架'}
 const changed=p.colors.length?!p.colors.includes(color):!!color
 const current=changed?p.colors[0]||'':color
 return {kind,p,color,current,changed,reason:closed(p)?'已收單':''}
}
function stashLook(){
 if(!outfit[0]||!outfit[1])return flash('先選好上衣和褲款。')
 const look=outfit.map(({id,color})=>({id,color:color||''}))
 const parts=look.map(lookPart)
 if(parts.some(x=>x.reason))return flash('有單品已下架或收單，請換一件。')
 if(parts.some(x=>x.changed))return flash('請先重選顏色。')
 const rows=readLooks()
 if(rows.some(r=>sameLook(r,look)))return flash('這套已在搭配本裡。')
 writeLooks([look,...rows])
 flash(temporaryBook?'無法寫入瀏覽器，這套只保留到重新整理。':'已存入搭配本。')
}
function lookSample({kind,p,color,changed,reason}){
 const photo=p&&!changed&&(Object.hasOwn(p.colorImages||{},color)&&p.colorImages[color]||cover(p))
 const note=reason|| (changed?'原色已下架':'')
 return `<span class="mb-sample">
  <span class="mb-photo">${photo?img(photo,'','loading="lazy" decoding="async"'):''}${note?`<b>${note}</b>`:''}</span>
  <span class="mb-name">${esc(p?.name||kind)}</span>
  <span class="mb-color">${p?(color?(changed?'':dot(color))+esc(color):(changed?'新增顏色':'單色')):'—'}</span>
 </span>`
}
function lookSheet(look,index){
 const parts=look.map(lookPart),blocked=parts.some(x=>x.reason),changed=parts.some(x=>x.changed)
 const num=String(index+1).padStart(2,'0')
 return `<article class="mb-sheet">
  <div class="mb-no">LOOK ${num}<button type="button" data-forget-look="${index}" aria-label="移除第 ${index+1} 套搭配">移除</button></div>
  <button type="button" class="mb-try" data-try-look="${index}" ${blocked?'disabled':''}>
   <span class="mb-duo">${parts.map(lookSample).join('')}</span>
   ${blocked?'':`<span class="mb-action"><b>${cash(parts.reduce((sum,x)=>sum+Number(x.p.price),0))}</b><span>${changed?'重選顏色':'繼續試搭'} ${icon('right',18)}</span></span>`}
  </button>
 </article>`
}
function showBook(){
 pop('side matchbook','搭配本','<div class="mb-pages"><p role="status"></p><div class="mb-looks"></div></div>')
 const pages=tray.querySelector('.mb-pages'),list=pages.querySelector('.mb-looks')
 let rows
 function paint(removedAt){
  rows=readLooks()
  pages.querySelector('[role=status]').textContent=(removedAt==null?'':'已移除。')+rows.length+' 套 · '+(temporaryBook?'無法寫入瀏覽器，變更只保留到重新整理。':'只存在這個瀏覽器')
  list.innerHTML=rows.map(lookSheet).join('')||`<div class="mb-empty">
   <span aria-hidden="true">${icon('plus',26)}</span>
   <p>把喜歡的上衣和褲款存成第一套搭配。</p>
   <button type="button" data-go="pair">開始試搭 ${icon('right',18)}</button>
  </div>`
  if(removedAt!=null){
   const next=list.children[Math.min(removedAt,rows.length-1)]
   const target=next?.querySelector('.mb-try:enabled')||next?.querySelector('button')||list.querySelector('button')
   target.focus()
  }
 }
 paint()
 pages.addEventListener('click',e=>{
  const b=e.target.closest('[data-forget-look],[data-try-look]')
  if(!b||b.disabled)return
  if('forgetLook'in b.dataset){
   const idx=Number(b.dataset.forgetLook)
   writeLooks(readLooks().filter(r=>!sameLook(r,rows[idx])))
   paint(idx)
   return
  }
  const parts=rows[b.dataset.tryLook].map(lookPart)
  if(parts.some(x=>x.reason))return paint()
  outfit=parts.map(({p,current})=>({id:p.id,color:current,qty:1,size:p.sizes.length===1?p.sizes[0]:''}))
  go('pair')
 })
}

function applyFilter(){
 $('#products').innerHTML=grid()
 $$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===category)))
 $('#shop').value=shop
}
function nextSlide(d,target){
 if(!looks.length||!$('.hero'))return
 const small=singlePage(),from=small&&frontPage?-1:slide
 let to=target??(from+d)
 if(to>=looks.length)to=small?-1:0
 if(to<(small?-1:0))to=looks.length-1
 if(to===from&&!$('.unfold'))return
 const forward=d?d>0:to>from
 const zine=$('.zine'),leaf=forward?'.rightleaf':'.leftleaf'
 const focus=document.activeElement?.dataset
 const prior=zine.querySelector(leaf)
 const animate=!matchMedia('(prefers-reduced-motion:reduce)').matches
 frontPage=to===-1
 slide=Math.max(0,to)
 $('.hero').outerHTML=hero()
 const fresh=$('.zine')
 if(focus?.slide)$$('.paging [data-slide]').find(b=>b.dataset.slide===focus.slide)?.focus({preventScroll:true})
 if(focus?.leaf)$(`.ticks [data-leaf="${to}"]`)?.focus({preventScroll:true})
if(animate&&!small){
  const flap=document.createElement('div')
  flap.className=forward?'flip advance':'flip rewind'
  flap.setAttribute('inert','')
  const fixed=forward?'.leftleaf':'.rightleaf',after=fresh.querySelector(fixed)
  const under=zine.querySelector(fixed)
  under.setAttribute('inert','')
  under.classList.add('undersheet')
  flap.append(prior,after.cloneNode(true))
  fresh.append(under,flap)
  const motion=flap.animate([{transform:'rotateY(0deg)'},{transform:`rotateY(${forward?-180:180}deg)`}],{duration:610,easing:'cubic-bezier(.45,.05,.19,1)'})
  flap.animate([{filter:'brightness(1)'},{filter:'brightness(.93)'},{filter:'brightness(1)'}],{duration:610})
  motion.onfinish=()=>{flap.remove();under.remove()}
 }else if(animate){
  fresh.animate([{transform:`translateX(${forward?14:-14}px) rotateY(${forward?6:-6}deg)`,opacity:.52},{transform:'none',opacity:1}],{duration:340,easing:'ease-out'})
 }
}
function recolor(index,value,control){
 const look=looks[slide],part=look[index],p=get(part.id)
 if(!p.colors.includes(value))return
 part.color=value
 control.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===control))
 const photo=$(`.zine>.rightleaf .p${index}`)
 const shot=photo.querySelector('img')
 const pin=photo.querySelector('.pin')
 pin.innerHTML=icon('plus',19)+'<b>'+esc(value)+'</b>'
 if(p.colorImages?.[value]||p.images.length){
  shot.src=image(p.colorImages?.[value]||cover(p))
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)shot.animate([{opacity:.45},{opacity:1}],{duration:380})
 }
 photo.setAttribute('aria-label',`查看${p.name} ${value}`)
}
function useSpread(){
 const page=looks[slide]
 if(!page||page.length!==2)return
 outfit=page.map(({id,color})=>{
  const p=get(id)
  return {id,color,size:p.sizes.length===1?p.sizes[0]:'',qty:1}
 })
}
document.addEventListener('keydown',e=>{
 if(route!=='home'||tray.open||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey||!$('.hero')||$('.hero').getBoundingClientRect().bottom<innerHeight*.45||e.target.closest('input,select,textarea'))return
 e.preventDefault();nextSlide(e.key==='ArrowLeft'?-1:1)
})
document.addEventListener('click',e=>{
 if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
 if(e.target.closest('.mgr'))return
 if(e.target===tray){
  const r=tray.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)tray.close()
  return
 }
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 let d=b.dataset
 if(d.go){if(d.go==='edit'&&(shop||category!=='全部')){shop='';category='全部';if($('#products'))applyFilter()}return go(d.go)}
 if(d.tray)return browse(d.tray)
 if('close'in d)return tray.close()
 if('cover'in d)return singlePage()&&looks.length?nextSlide(1):go('about')
 if('unfold'in d){
   const open=$('.hero').classList.toggle('unfold')
   b.textContent=open?'回到搭配　↩':'看褲款細節　↗'
   return
 }
 if(d.slide)return nextSlide(+d.slide)
 if('leaf' in d)return nextSlide(0,+d.leaf)
 if('garment' in d){const x=outfit[d.garment];return product(x.id,x)}
 if('piece' in d){
  const x=looks[slide][d.piece]
  return product(x.id,x)
 }
 if('ink' in d)return recolor(+d.ink,d.tint,b)
 if('book' in d)return showBook()
 if('stash' in d){
  if(route==='home')useSpread()
  return stashLook()
 }
 if('try' in d){useSpread();return go('pair')}
 if(d.cat){category=d.cat;if('all'in d)shop='';applyFilter();return}
 if(d.mode){
  compact=d.mode==='list'
  $('#products').classList.toggle('compact',compact)
  $$('[data-mode]').forEach(z=>z.setAttribute('aria-pressed',z===b))
  return
 }
 if(d.product){
  product(d.product)
  if(d.view){const i=get(d.product)?.images.indexOf(d.view);if(i>=0)photo(i)}
  return
 }
 if(d.love){
  likes=likes.includes(d.love)?likes.filter(id=>id!==d.love):[d.love,...likes]
  $$('[data-love]').filter(z=>z.dataset.love===d.love).forEach(z=>z.setAttribute('aria-pressed',String(likes.includes(d.love))))
  persist();if(tray.open&&tray.className==='side')browse('likes')
  return
 }
 if('mix' in d)return addPair()
 if('side' in d){
  outfit[d.side][d.opt]=d.val
  $('#pairview').innerHTML=pairView()
  $$('[data-side]').find(n=>n.dataset.side===d.side&&n.dataset.opt===d.opt&&n.dataset.val===d.val)?.focus({preventScroll:true})
  return
 }
 if(d.fit){fitSize=d.fit;$$('[data-fit]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#metrics').innerHTML=metrics(['low','cotton'].map(get).filter(p=>p?.chart));return}
 if(d.pick){
  selection[d.pick]=d.value
  b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  if(d.pick==='color'){const p=get(selection.id),idx=p.images.indexOf(p.colorImages?.[d.value]);if(idx!==-1)photo(idx);else photo(0)}
  $('#err').textContent='';return
 }
 if('photo'in d)return photo(+d.photo)
 if(d.step)return photo(viewIdx+(+d.step))
 if(d.qty){selection.qty=Math.min(99,Math.max(1,selection.qty+(+d.qty)));$('#q').textContent=selection.qty;$('#sum').textContent=cash(selection.qty*get(selection.id).price);return}
 if('add'in d)return add()
 if('repick'in d)return product(bag[d.repick].id,bag[d.repick])
 if(['less','more','remove'].some(k=>k in d)){
  const pos=$('.traycontent').scrollTop
  if('remove'in d)bag.splice(+d.remove,1)
  else bag[d.more??d.less].qty+=('more'in d?1:-1)
  persist();showBag();$('.traycontent').scrollTop=pos;return
 }
 if('copy'in d)copyBag()
})
document.addEventListener('change',e=>{if(e.target.matches('select[data-switch]')){let i=+e.target.dataset.switch;outfitSide(i,e.target.value);$('#pairview').innerHTML=pairView();$$('[data-switch]')[i].focus({preventScroll:true});return}if(e.target.id==='shop'){shop=e.target.value;applyFilter()}})
document.addEventListener('input',e=>{if(e.target.id==='own'){own=e.target.value;$('#metrics').innerHTML=metrics(['low','cotton'].map(get).filter(p=>p?.chart))}})
let start
document.addEventListener('touchstart',e=>{const n=e.target.closest('.hero,.bigshot');start=n?[n,e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true})
document.addEventListener('touchend',e=>{
 if(!start||!e.changedTouches.length)return
 const [t,x,y]=start,dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;start=null
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)t.classList.contains('hero')?nextSlide(Math.sign(dx)):photo(viewIdx+Math.sign(dx))
},{passive:true})
tray.addEventListener('keydown',e=>{if(tray.classList.contains('product')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();photo(viewIdx+(e.key==='ArrowLeft'?-1:1))}})
tray.addEventListener('close',()=>{tray.innerHTML='';if(previous?.isConnected)previous.focus({preventScroll:true})})
window.addEventListener('hashchange',render)
window.addEventListener('storage',async e=>{
 if(e.key==='et-fit-check-site-saved'&&db&&route!=='admin'){
  const y=scrollY
  try{data=await record()||initial();render();window.scrollTo(0,y);flash('已套用這個瀏覽器的試用設定。')}catch{flash('請重新整理頁面以查看變更。')}
 }
})
window.addEventListener('pageshow',async e=>{if(e.persisted&&db&&route!=='admin'){data=await record()||initial();render()}})
;(async()=>{try{db=await openDB();data=await record()||initial()}catch{flash('目前無法在本機儲存管理設定，請改用一般瀏覽器。')}render()})()

})();
