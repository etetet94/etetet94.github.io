const reels=[
['milk','','唇頰同色，今天選哪一支？','三支唇頰彩從櫻桃粉排到玫瑰奶茶，比較三種顏色的差異。','上臉試色',[
['唇彩','唇頰彩','02 櫻桃氣泡'],['唇彩','唇頰彩','03 紅絲絨拿鐵'],['唇彩','唇頰彩','04 玫瑰奶茶']]],
['lips','','一抹水光的玫瑰唇','手心試色看唇膏的光澤，還有一起補貨的蜜粉與迷你氣墊。','手心試色',[
['唇彩','rom&nd','面紗玫瑰果凍唇膏'],['底妝','TIRTIR','迷你氣墊'],['底妝','LAURA MERCIER','煥顏透明蜜粉']]],
['anua','','底妝之前，先看鼻翼','鏡頭拉近鼻翼和眼下，看看霧光怎麼把水光精華放進妝前步驟。','局部示範',[['保養','ANUA','PDRN 水光精華']]],
['poya','','寶雅架上，韓系新品在哪裡？','跟著門市貨架找小藍乳和果肉唇蜜，對照外盒就能認出來。','門市走拍',[['保養','Ongredients','小藍乳'],['唇彩','Bloomtide','果肉唇蜜']]],
['nail','','指尖上的一年','把不同月份的指彩放在一起看。下次做美甲前，翻翻這本手記的款式紀錄。','指尖特寫',[['美甲','Studio','2026 美甲回憶錄']]],
['sofi','','紫色妝前，接哪一瓶粉底？','從紫色隔離霜到 OC01，按上妝順序記下這兩件底妝。','上臉示範',[['底妝','SOFINA Ange','超能精華粧前隔離霜・紫色'],['底妝','SOFINA Ange','水光遮瑕持粧粉底液・OC01']]],
['laser','','黑盒裡的美容液','從外盒到瓶身，一眼認出這款日系保養品。','包裝特寫',[['保養','DERMA LASER','SUPER BLACK 究極毛孔護理美容液']]],
['reju','','韓國逛店，看到一支防曬精華','白色紙盒、粉色底座，這支影片從店頭的試用品拍起。','門市走拍',[['防曬','Dr.Reju-All','PDRN 防曬精華']]],
['spf','','漸層包裝裡的小藍瓶','粉紫色的外袋容易認，記住瓶身的名字，下次逛藥妝店就能找。','包裝特寫',[['防曬','SKIN AQUA','小藍瓶']]],
['blush','','從氣墊、腮紅到唇露','用三件 Catrice 彩妝完成一個妝容，想回看哪一步都能從這裡找。','上臉示範',[['底妝','Catrice','隱形裸肌氣墊'],['頰彩','Catrice','絨霧慕絲柔焦腮紅'],['唇彩','Catrice','釉光鎖色唇露']]],
['vim','','乾肌底妝，三步就緒','從妝前防曬、18 號粉底液到一般款蜜粉，依照上妝順序排好。','產品特寫',[['防曬','vim BEAUTY','aqua charge UV essence 妝前乳'],['底妝','vim BEAUTY','all day moist liquid foundation 粉底液・18 號'],['底妝','vim BEAUTY','keep confidence powder 蜜粉・一般款']]]
].map(([id,slug,title,desc,shot,items])=>({id,url:new URL(id+'.svg',location.href).href,title,desc,shot,items:items.map(([cat,brand,name],i)=>({cat,brand,name,key:id+i}))}))
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], main=$('main')
const icon=(id,size=20)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({
bag:'<path d="M3 11q0-4 4-4h10q4 0 4 4l1 7q0 3-3 3H5q-3 0-3-3zM8 7a4 4 0 018 0M3 12h18M16 12v3"/>',
heart:'<path d="M12 21C10 19 2 14 2 8a5.4 5.4 0 0110-2 5.4 5.4 0 0110 2c0 6-8 11-10 13Z"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',play:'<path d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1Z" fill="currentColor" stroke="none"/>',
go:'<path d="M4 20 20 4M5 4h15v15"/>',down:'<path d="M5 9l7 7 7-7"/>'
})[id]+'</svg>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const loadData=(key,d)=>{try{return JSON.parse(localStorage.getItem('luma-v1-'+key))??d}catch{return d}}
let timer
function toast(msg){$('#toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)}
function persist(k,v){try{localStorage.setItem('luma-v1-'+k,JSON.stringify(v));return true}catch{toast('瀏覽器無法儲存，請允許網站使用儲存空間');return false}}
const bag=new Set(loadData('bag',[])), edits=loadData('edits',{})
let active=edits.cover||'milk', category='全部', query='', editId=active
let brief={product:'',time:'',use:'品牌社群轉發',message:'',ref:active}
const visible=()=>reels.filter(r=>!edits[r.id]?.hidden)
const all=()=>visible().flatMap(r=>r.items.map(p=>({...p,r,display:edits[p.key]||p.name})))
const getTitle=r=>edits[r.id]?.title||r.title
function count(){$('#bag').innerHTML=icon('bag',22)+'<span>化妝包</span> '+all().filter(p=>bag.has(p.key)).length;$('#bag').ariaLabel='我的化妝包 '+all().filter(p=>bag.has(p.key)).length}
$('#find').innerHTML=icon('search',21)
const external=(url,txt,cls='')=>`<a class="${cls}" href="${url}" rel="noopener" target="_blank">${txt} ${icon('go',14)}</a>`
function heart(p){let on=bag.has(p.key);return `<button class="heart" data-save="${p.key}" aria-pressed="${on}" aria-label="${on?'移除':'收藏'} ${esc(p.display)}">${icon('heart',22)}</button>`}
function row(p,detail=false){return `<article class="item">
${detail?'<span class="marker">'+p.cat+'</span>':`<button data-show="${p.r.id}" aria-label="回看 ${esc(getTitle(p.r))}"><img src="${p.r.id}.svg" alt=""></button>`}
<div><small>${p.brand}</small><b>${esc(p.display)}</b>${detail?'':`<button class="back" data-show="${p.r.id}">${esc(getTitle(p.r))} ${icon('arrow',14)}</button>`}</div>
${detail?'':external(p.r.url,'看大圖','ig')}${heart(p)}</article>`}
const sparkle='<svg viewBox="0 0 60 60" aria-hidden="true"><path fill="currentColor" d="M30 0Q31 29 60 30Q31 31 30 60Q29 31 0 30Q29 29 30 0"/></svg>'
function home(){
main.innerHTML=`<section class="stage"><div class="mast"><h1>Beauty <i>Reels</i><span>${sparkle}${sparkle}</span></h1>
<p>霧 光 美 妝 放 映 室</p></div>
<div class="film" role="region" aria-label="精選美妝短片"><div class="strip"></div>
<button class="round prev" data-move="-1" aria-label="上一支">${icon('arrow',24)}</button><button class="round next" data-move="1" aria-label="下一支">${icon('arrow',24)}</button></div>
<div class="lead" aria-live="polite"></div></section><section id="list" class="wrap"></section>`
let start
$('.film').ontouchstart=e=>{start=e.touches[0]}
$('.film').ontouchend=e=>{if(!start)return;let end=e.changedTouches[0],dx=start.clientX-end.clientX;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(start.clientY-end.clientY))move(Math.sign(dx));start=null}
paint()
}
function move(d){const set=visible();active=set[(set.findIndex(r=>r.id===active)+d+set.length)%set.length].id;paint()}
function paint(){
const set=visible(),n=set.length,i=Math.max(0,set.findIndex(r=>r.id===active)),r=set[i];active=r.id
const strip=$('.strip'),old=[...strip.children]
let focus=strip.contains(document.activeElement)
for(const el of old)el.dataset.drop='yes'
for(let pos=-2;pos<=2;pos++){
 const t=set[(i+pos+n)%n],middle=pos===0
 let el=old.find(x=>x.dataset.id===t.id)
 if(!el){el=document.createElement('button');el.className='frame';el.dataset.id=t.id;el.innerHTML=`<img src="${t.id}.svg" alt=""><span>${icon('play',15)} 看大圖 ${icon('go',12)}</span>`;strip.append(el)}
 delete el.dataset.drop;el.dataset.pos=pos;el.ariaLabel=(middle?'在 Instagram 觀看':'選擇')+getTitle(t)
 el.onclick=()=>{if(middle)window.open(t.url,'_blank','noopener');else move(pos)}
 if(focus&&middle)el.focus({preventScroll:true})
}
old.filter(x=>x.dataset.drop).forEach(x=>x.remove())
let list=all().filter(p=>p.r===r)
$('.lead').innerHTML=`<div class="counter">${String(i+1).padStart(2,'0')} <span><em style="width:${100*(i+1)/n}%"></em></span> ${n}</div>
<h2>${esc(getTitle(r))}</h2><a class="solid" href="#list">${r.id==='milk'?'查看 3 款色號':r.id==='nail'?'查看美甲紀錄':'查看片中商品（'+list.length+'）'} ${icon('down',17)}</a>`
$('#list').innerHTML=`<div class="rule"><h2>${r.id==='nail'?'美甲筆記':'片中清單'}</h2>${external(r.url,'放大展示圖')}</div><p>${esc(edits[r.id]?.desc||r.desc)}</p>${list.map(p=>row(p,true)).join('')}<div class="actions"><a href="#index">全部商品索引 ${icon('arrow')}</a>${r.id==='lips'?external('#index','讀霧光的補貨筆記'):''}<a href="#brief" data-ref="${r.id}">用這支談合作 ${icon('arrow')}</a></div>`
}
function page(k,h,s){main.innerHTML=`<section class="wrap page"><i>${k}</i><h1>${h}</h1>${s}</section>`}
function results(){
const items=all().filter(p=>(category==='全部'||category===p.cat)&&query.toLowerCase().trim().split(/\s+/).every(q=>[p.brand,p.display,p.cat,getTitle(p.r),p.r.shot].join(' ').toLowerCase().includes(q)))
$('#results').innerHTML=`<p>找到 ${items.length} 筆</p>`+(items.map(p=>row(p)).join('')||'<p>試試「粉底」或「玫瑰」。</p><button class="solid" data-cat="reset">清除搜尋條件</button>')
}
function index(){
page('The beauty index','找商品',`<label class="search">${icon('search')}<input type="search" aria-label="搜尋品牌、商品或色號" placeholder="品牌、商品、色號（如 OC01）" value="${esc(query)}"></label>
<div class="chips">${['全部',...new Set(all().map(p=>p.cat))].map(c=>`<button data-cat="${c}" aria-pressed="${category===c}">${c}</button>`).join('')}</div><div id="results" aria-live="polite"></div>`)
$('.search input').oninput=e=>{query=e.target.value;results()};results()
}
function pouch(){
let items=all().filter(p=>bag.has(p.key))
page('My pouch','我的化妝包',`<p>${items.length?'已收藏 '+items.length+' 件，只保存在這台裝置的瀏覽器。':'還沒有收藏。看到喜歡的商品，點一下愛心就能把品名和插圖一起留下。'}</p>${items.map(p=>row(p)).join('')}<div class="actions"><a href="#index">找商品 ${icon('arrow')}</a>${items.length?'<button class="solid" data-copy="items">複製清單與連結</button>':''}</div>`)
}
function draft(){
let r=visible().find(t=>t.id===brief.ref)||visible()[0]
return ['霧光妳好，我們想邀請妳拍攝'+(brief.product.trim()||'美妝商品')+'。','我們喜歡妳在《'+getTitle(r)+'》裡的'+r.shot+'，想以這支作為方向。',r.url,brief.message.trim()&&'想帶到的重點是'+brief.message.trim(),brief.time.trim()?'希望上線的時間是'+brief.time.trim()+'。':'上線時間可以一起討論。','預計用途為'+brief.use+'，實際使用範圍與期限想再和妳確認。','方便分享檔期、合作方式與報價嗎？謝謝妳！'].filter(Boolean).join('\n')
}
function invite(){
const set=visible();if(!set.some(r=>r.id===brief.ref))brief.ref=set[0].id
page('Work with Luma','品牌合作',`<p>挑一支喜歡的影片，告訴霧光這次想拍什麼。</p><div class="refs">${set.map(r=>`<button data-pick="${r.id}" aria-pressed="${r.id===brief.ref}"><img src="${r.id}.svg" alt="${esc(getTitle(r))}">${r.shot}</button>`).join('')}</div><div class="split"><form><label>品牌與商品<input maxlength="80" name="product" placeholder="例如 春季新色水光唇釉"></label>
<label>希望上線的時間<input name="time" maxlength="55" placeholder="檔期或月份"></label><label>預計用途<select name="use"><option>品牌社群轉發</option><option>僅在創作者 IG 發布</option><option>品牌廣告投放</option><option>品牌官網使用</option></select></label><label>希望拍到的細節<textarea name="message" maxlength="240" rows="3" placeholder="例如 自然光下的手背試色和上唇對照"></textarea></label></form><section><h2>邀約預覽</h2><p id="draft"></p><div class="actions"><button data-copy="invite">複製全文</button><a id="mail" class="solid">開啟信箱 ${icon('go',14)}</a></div><p>示範信件，不含收件人<br>在郵件程式確認後才會寄出。</p></section></div>`)
for(const el of $('form').elements){el.value=brief[el.name];el.oninput=()=>{brief[el.name]=el.value;updateDraft()}}
$('form').onsubmit=e=>e.preventDefault()
updateDraft()
}
function updateDraft(){$('#draft').textContent=draft();$('#mail').href='mailto:?subject='+encodeURIComponent('美妝拍攝邀約 '+brief.product)+'&body='+encodeURIComponent(draft());let b=$('.refs [aria-pressed=true]');$('.refs').scrollLeft=b.offsetLeft-$('.refs').clientWidth/2+50}
function admin(){
let r=reels.find(x=>x.id===editId)
page('Editor','放映室管理',`<p>試用編輯只會套用到這個瀏覽器。不會更動其他訪客的資料。</p><select id="choose" aria-label="編輯影片">${reels.map(t=>`<option value="${t.id}" ${r===t?'selected':''}>${edits.cover===t.id||(!edits.cover&&t===reels[0])?'首頁・':edits[t.id]?.hidden?'隱藏・':''}${esc(getTitle(t))}</option>`).join('')}</select><div class="split"><section><img class="poster" alt="" src="${r.id}.svg">${external(r.url,'查看大圖')}</section><form><label>標題<input name="titleText" required maxlength="24" value="${esc(getTitle(r))}"></label><label>介紹<textarea name="desc" required maxlength="140">${esc(edits[r.id]?.desc||r.desc)}</textarea></label>${r.items.map(p=>`<label>${p.brand}<input required name="${p.key}" maxlength="90" value="${esc(edits[p.key]||p.name)}"></label>`).join('')}<label>顯示位置<select name="placement"><option value="normal">輪播</option><option value="cover">首頁首支</option><option value="hidden">暫時隱藏</option></select></label><div class="actions"><button class="solid">儲存修改</button><a href="#home">看前台</a></div></form></div>`)
$('#choose').onchange=e=>{editId=e.target.value;admin()}
$('form').elements.placement.value=(edits.cover||'milk')===r.id?'cover':edits[r.id]?.hidden?'hidden':'normal'
$('form').onsubmit=e=>{
e.preventDefault();const v=Object.fromEntries(new FormData(e.target));if(Object.values(v).some(x=>!x.trim()))return toast('請補齊空白欄位')
const hidden=v.placement==='hidden'
if(hidden&&visible().filter(t=>t!==r).length<5)return toast('放映室至少要保留五支影片')
let next={...edits,[r.id]:{title:v.titleText,desc:v.desc,hidden}}
for(const p of r.items)next[p.key]=v[p.key]
if(v.placement==='cover')next.cover=r.id
else if((edits.cover||'milk')===r.id)next.cover=visible().find(t=>t!==r).id
if(persist('edits',next)){Object.assign(edits,next);active=edits.cover||'milk';category='全部';admin();count();toast('已儲存在這個瀏覽器')}
}
}
function route(){
const hash=location.hash.slice(1)||'home'
if(hash==='list'&&$('#list')){$('#list').scrollIntoView();return}
$$('header a').forEach(a=>a.classList.toggle('selected',a.hash==='#'+hash))
;({__proto__:null,index,bag:pouch,brief:invite,admin}[hash]||home)();count()
if(hash==='list')$('#list').scrollIntoView();else window.scrollTo(0,0)
}
document.addEventListener('click',async e=>{
const b=e.target.closest('a,button');if(!b)return
const d=b.dataset
if(b.id==='find'){e.preventDefault();if(location.hash!=='#index')location.hash='index';requestAnimationFrame(()=>$('.search input')?.focus());return}
if(d.move)move(+d.move)
if(d.ref)brief.ref=d.ref
if(d.show){active=d.show;location.hash='home'}
if(d.pick){brief.ref=d.pick;$$('.refs button').forEach(x=>x.setAttribute('aria-pressed',x===b));updateDraft()}
if(d.cat){category=d.cat;if(category==='reset'){query='';category='全部'}index()}
if(d.save){
const p=all().find(x=>x.key===d.save)
if(bag.has(d.save))bag.delete(d.save);else bag.add(d.save)
if(persist('bag',[...bag]))toast(bag.has(d.save)?'已放入化妝包':'已移出化妝包')
if(location.hash==='#bag')pouch();else b.outerHTML=heart(p)
count()
}
if(d.copy){
let text=d.copy==='items'?all().filter(p=>bag.has(p.key)).map(p=>p.brand+' '+p.display+'\n'+p.r.url).join('\n\n'):draft()
try{await navigator.clipboard.writeText(text);toast('已複製')}catch{$('dialog textarea').value=text;$('dialog').showModal();$('dialog textarea').select()}
}
})
window.addEventListener('hashchange',route)
document.addEventListener('keydown',e=>{if($('.film')&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)})
route()
