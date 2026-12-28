const storeKey="et-closet-v1";
async function localAPI(url,opts={}){
const success=(x,status=200)=>Response.json(x,{status}),issue=(error,status=409)=>success({error},status)
let b=opts.body
if(b instanceof Blob)return new Promise(resolve=>{let fr=new FileReader();fr.onload=()=>resolve(success({url:fr.result}));fr.readAsDataURL(b)})
if(b)b=JSON.parse(b)
let s=JSON.parse(localStorage.getItem(storeKey)||'null')
const put=()=>localStorage.setItem(storeKey,JSON.stringify(s))

if(opts.method==='DELETE'){localStorage.removeItem(storeKey);return success({ok:true})}
if(!s)s={rev:0}
if(!b)return success({...s,canRetire:true})
if(b.rev!==s.rev)return issue('changed')
s={rev:s.rev+1,data:b.data};put();return success({rev:s.rev})

}
import {categories,initial,kinds,states,img} from './data.js'
const $=s=>document.querySelector(s),root=$('#closet'),dialog=$('#sheet'),toast=$('#toast')
const admin=location.pathname.endsWith('/admin.html'),languages=['繁中','粵語','EN']
let canRetire=false
let lang=+(localStorage.daylang||0),page=admin?'desk':'home',cat=-1,slide=0,query='',db,rev,busy=false,timer,month=new Date(),dirty=false
const t=s=>String(s??'').split('|')[lang]||String(s??'').split('|')[0],e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),tr=s=>e(t(s)),money=n=>'HK$'+Number(n).toLocaleString('en-HK',{minimumFractionDigits:Number(n)%1?2:0,maximumFractionDigits:2})
const item=id=>db.items.find(i=>i.id===id),look=id=>db.looks.find(i=>i.id===id),uid=()=>crypto.randomUUID()
const icon=(k,size=21)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({
heart:'<path d="M20.8 4.8a5.45 5.45 0 0 0-7.8 0L12 6l-1.1-1.2a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>',
menu:'<path d="M2 6h20M2 12h20M2 18h14"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
bag:'<path d="M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4"/>',
home:'<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3Z"/>',book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6v15"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7L22 6"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',plus:'<path d="M5 12h14M12 5v14"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',down:'<path d="m5 9 7 7 7-7"/>',edit:'<path d="M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4"/>',tag:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1"/>'
})[k]+'</svg>'
const bow=`<svg class="bow" viewBox="0 0 80 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M39 24C9-4 8 3 5 22S30 29 39 24C60-3 73 0 74 19S48 27 39 24C23 34 39 51 13 60M40 24C58 32 39 55 68 59M40 24Q-2 10 10 29M41 24Q78 8 70 25"/><ellipse cx="40" cy="24" rx="4" ry="3" fill="currentColor"/></svg>`
const heart=`<svg class="scribble" viewBox="0 0 63 61" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"><path d="M27 52C-15-8 15-1 25 25 49-22 89 3 24 53L17 58"/></svg>`
const btn=(a,body,cls='',label='')=>`<button type="button" class="${cls}" data-a="${e(a)}" ${label?'aria-label="'+tr(label)+'"':''}>${body}</button>`
const photo=(p,alt='')=>`<img src="${e(p)}" alt="${tr(alt)}" draggable="false">`
const title=(s,zh,extra='')=>`<div class="section"><h2>${e(s)}${bow}</h2>${lang===2?'':'<span>'+tr(zh)+'</span>'}${extra}</div>`
const tabs={home:'首頁|主頁|Home',diary:'穿搭日記|穿搭日記|Lookbook',shop:'選物清單|精選好物|Shop',saved:'收藏|收藏|Saved',contact:'品牌合作|品牌合作|Collab',desk:'總覽|總覽|Overview',looks:'穿搭|穿搭|Looks',items:'商品|貨品|Products',deals:'合作|合作|Deals',dates:'排程|日程|Calendar',ledger:'帳務|賬目|Income'}
const note='本機展示，搭配、價格與優惠皆為示意，未經本人背書。|本機展示，配搭、價錢同優惠只係示例，並非本人推介。|Private concept. Illustrative outfits and prices. No endorsement.'
const choose='請選擇|請揀|Choose',save='儲存|儲存|Save',remove='刪除|刪除|Delete',no='尚無資料|暫時未有資料|Nothing here yet',error='無法同步，請重新整理再試。|同步唔到，請重新整理再試。|Sync failed. Please refresh and try again.'
const empty=(s=no)=>'<p class="empty">'+tr(s)+'</p>'
function notify(s){(dialog.open?dialog:document.body).appendChild(toast);toast.textContent=t(s);toast.className='up';clearTimeout(timer);timer=setTimeout(()=>toast.className='',3200)}
async function read(force=false){
 if(busy||dialog.open&&!force)return
 const r=await localAPI('/api',{cache:'no-store'})
 if(!r.ok)throw Error()
 const j=await r.json();canRetire=j.canRetire===true
 if(j.rev===-1){db=null;root.innerHTML=empty('試版已停用|試版已停用|Demo retired');return}if(!busy&&(!dialog.open||force)&&(j.rev!==rev||force)){db=j.data||initial();rev=j.rev;render()}
}
async function post(data){
 const r=await localAPI('/api',{method:'POST',headers:{'X-Closet':'1','Content-Type':data instanceof Blob?'image/jpeg':'application/json'},body:data instanceof Blob?data:JSON.stringify(data)})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
async function change(fn,done=()=>{}){
 if(busy)return
 busy=true;const copy=structuredClone(db)
 try{fn(copy);const j=await post({data:copy,rev});rev=j.rev;db=copy;render();done()}
 catch(err){alert(t(err.message==='409'?'其他分頁已更新，請重新整理。|另一頁有更新，請重新整理。|Changes elsewhere. Reload first.':error))}
 finally{busy=false}
}
const langBtn=()=>btn('lang',icon('globe',18)+languages[lang]+icon('down',13),'lang','切換語言|轉語言|Language')
const nav=(arr,foot=false)=>arr.map((k,i)=>btn('nav:'+k,(foot?icon(['home','book','bag','heart','mail'][i]):'')+tr(tabs[k]),page===k?'on':'')).join('')
const brand=`<a class="brand" href="./">Day’s <i>Closet</i>${bow}</a>`
function render(){
 document.documentElement.lang=['zh-Hant-TW','yue-Hant-HK','en'][lang]
 const n=admin?['desk','looks','items','deals','dates','ledger']:['home','diary','shop','saved','contact']
 root.innerHTML=`<header><div class="bar">${admin?'':btn('menu',icon('menu'),'burger','選單|選單|Menu')}${brand}${admin?'<span class="studio">Studio</span>':'<nav>'+nav(['home','diary','shop','contact'])+'</nav>'}<div class="tools">${langBtn()}${admin?'<a href="./" class="small">'+tr('看前台|睇前台|View site')+'</a>':btn('search',icon('search'),'','搜尋|搜尋|Search')+btn('nav:saved',icon('heart')+(db.likes.length?'<b>'+db.likes.length+'</b>':''),'topheart',tabs.saved)}</div></div></header>${admin?'<nav class="adminnav">'+nav(n)+'</nav>':''}
 <main class="${admin?'admin':''}">${admin?dashboard():front()}</main>
 <footer>${bow} <span>DAY’S CLOSET · STUDIO</span><p>${tr(note)}</p><a href="${admin?'./':'admin.html'}">${admin?tr('前台|前台|Storefront'):tr('管理後台|管理後台|Studio')}</a></footer>
 ${admin?'':'<nav class="bottom">'+nav(n,true)+'</nav>'}`
}
const live=()=>db.looks.filter(l=>l.active),goods=()=>db.items.filter(p=>p.active),tags=l=>l.pins.filter(p=>item(p.item)?.active)
function pin(l){return tags(l).map(p=>btn('item:'+p.item,'<span></span>','pin',item(p.item).name).replace('type="button"',`type="button" style="left:${p.x}%;top:${p.y}%"`)).join('')}
function hero(){
 const arr=live().slice(0,3);if(!arr.length)return ''
 slide=slide%arr.length
 const l=arr[slide]
 return `<section class="hero scene${slide}"><div class="paper"></div><div class="words"><div class="kicker">LOOK OF THE DAY</div><h1 class="${t(l.name).length>10?'long':''}">${tr(l.name)}${heart}</h1><p>${tr(l.desc)}</p>${btn('look:'+l.id,icon('bag',18)+tr('看這套穿搭|睇呢套穿搭|Shop the look'),'primary')}</div>
 <div class="collage"><div class="polaroid back">${photo(l.second||l.photo)}<span>Day diary</span></div><div class="polaroid focus"><div class="shot" data-a="look:${l.id}">${photo(l.photo,l.name)}${pin(l)}</div></div><div class="star">✧</div>${bow}</div>
 ${arr.length<2?'':`<div class="pager">${btn('prev',icon('prev',16),'','上一套|上一套|Previous')}${arr.map((x,i)=>btn('slide:'+i,'',slide===i?'sel':'',x.name)).join('')}${btn('next',icon('next',16),'','下一套|下一套|Next')}</div>`}</section>`
}
const fav=id=>btn('like:'+id,icon('heart',19),'fav '+(db.likes.includes(id)?'liked':''),db.likes.includes(id)?'取消收藏|取消收藏|Unsave':'收藏|收藏|Save')
function grid(arr){
 if(!arr.length)return empty()
 return '<div class="grid">'+arr.map(l=>{const islook=!!l.pins
 return `<article class="card ${islook?'':'goods'}"><button type="button" data-a="${islook?'look':'item'}:${l.id}"><div class="thumb">${photo(l.photo,l.name)}${islook?'<span class="tag">'+icon('bag',14)+tags(l).length+'</span>':''}</div><h3>${tr(l.name)}</h3>${islook?'':'<span>'+money(l.price)+'</span>'}</button>${fav(l.id)}</article>`}).join('')+'</div>'
}
const more=k=>btn('nav:'+k,tr('查看全部|睇晒全部|View all')+icon('next',14),'more')
const clips=()=>'<div class="chips">'+['全部|全部|All',...categories].map((s,i)=>btn('cat:'+(i-1),tr(s),cat===i-1?'sel':'')).join('')+'</div>'
function front(){
 if(page==='home')return hero()+title('Outfit Diary',tabs.diary,more('diary'))+grid(live().slice(1,5).length?live().slice(1,5):live())+title('The Edit',tabs.shop,more('shop'))+grid(goods().slice(0,4))
 if(page==='diary')return title('Outfit Diary',tabs.diary)+grid(live())
 if(page==='shop')return title('The Edit',tabs.shop)+clips()+grid(goods().filter(x=>cat===-1||x.cat===cat))
 if(page==='saved')return title('My Favourites',tabs.saved)+(db.likes.length?grid([...live(),...goods()].filter(x=>db.likes.includes(x.id))):empty('點愛心，收藏喜歡的穿搭和單品。|撳心心，儲起鍾意嘅配搭同單品。|Tap the heart to save looks and pieces.'))
 return contact()
}
let currentLook=null
function show(html,wide=false,back=''){
 dialog.className=wide?'wide':''
 dialog.innerHTML=`<div class="sticky">${back?btn(back,icon('prev'),'round','返回|返去|Back'):''}${btn('close',icon('x'),'round close','關閉|關閉|Close')}</div>${html}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function openLook(l){
 currentLook=l.id
 show(`<div class="details"><div class="shot">${photo(l.photo,l.name)}${pin(l)}</div><section><div class="kicker">SHOP THE LOOK</div><h2>${tr(l.name)}</h2><p>${tr(l.desc)}</p>${btn('like:'+l.id,icon('heart',17)+tr(db.likes.includes(l.id)?'已收藏|已收藏|Saved':'收藏穿搭|收藏配搭|Save look'),'outline like')}
 <h4>${tr('相似搭配|相似配搭|Similar pieces')}</h4>${tags(l).map(p=>row(item(p.item))).join('')||empty()}<small>${tr(note)}</small></section></div>`,true)
}
const row=p=>btn('item:'+p.id,photo(p.photo,p.name)+'<span>'+tr(p.name)+'<small>'+money(p.price)+'</small></span>'+icon('next',16),'line')
function openProduct(p){
 const hasLink=/^https:\/\//.test(p.url)
 show(`<div class="details product"><div class="productphoto">${photo(p.photo,p.name)}</div><section><div class="kicker">${tr(categories[p.cat])}</div><h2>${tr(p.name)}</h2><h3>${money(p.price)}</h3><p>${tr(p.desc)}</p>
 ${p.code?btn('copycode:'+p.id,icon('copy',16)+tr('複製優惠碼|複製優惠碼|Copy code')+' '+e(p.code)+' · '+p.rate+'% off','coupon'):''}
 ${hasLink?`<a class="primary" href="${e(p.url)}" target="_blank" rel="noopener noreferrer">${tr('前往品牌網站|去品牌網站|Visit brand')}</a>`:''}
 ${btn('buy:'+p.id,icon('bag',17)+tr('模擬購買|試下落單|Test checkout'),'primary')}
 ${btn('like:'+p.id,icon('heart',17)+tr(db.likes.includes(p.id)?'已收藏|已收藏|Saved':'收藏單品|收藏單品|Save item'),'outline like')}
 <small>${tr(note)}</small></section></div>`,true,currentLook?'backlook':'')
}
const field=(name,label,v='',type='text',extra='')=>`<label>${tr(label)}${type==='textarea'?`<textarea name="${name}" rows="4" maxlength="2200" ${extra}>${e(v)}</textarea>`:`<input type="${type}" value="${e(v)}" name="${name}" maxlength="120" ${extra}>`}</label>`
const select=(name,label,values,i=0)=>`<label>${tr(label)}<select name="${name}">${values.map((v,j)=>`<option value="${j}" ${j===i?'selected':''}>${tr(v)}</option>`).join('')}</select></label>`
const submit=(s=save)=>'<button type="submit" class="primary">'+tr(s)+'</button>'
const head=(name,sub='')=>`<h2>${tr(name)}</h2>${sub?'<p>'+tr(sub)+'</p>':''}`
const budget='預算（HK$）|預算（HK$）|Budget (HK$)',dateLabel='預計日期|預計日期|Target date',brandLabel='品牌名稱|品牌名|Brand',details='合作內容|合作內容|Project brief',kindLabel='合作方式|合作形式|Format'
function contact(){
 return `<div class="split"><aside>${photo(img('picnic'))}<h1>Let’s work<br><i>together</i> ${heart}</h1></aside><form data-form="invite">${head(tabs.contact,'試送邀約只會進入測試後台，請用虛構資料。|試填只會入測試後台，請用模擬資料。|Use fictional details. Submissions stay in the local demo.')}
 ${field('name',brandLabel,'','text','required')+field('email','電郵|電郵|Email','','email','required')}<div class="two">${select('kind',kindLabel,kinds)+field('date',dateLabel,'','date','required')}</div>${field('budget',budget,'','number','min="0" max="99999999" required')+field('brief',details,'','textarea','required')+submit('送出測試邀約|試交合作邀請|Submit test enquiry')}</form></div>`
}
const qty=()=>Math.min(99,Math.max(1,+dialog.querySelector('[name=qty]').value||1))
const discount=p=>p.code&&dialog.querySelector('[name=code]')?.value.trim().toLowerCase()===p.code.toLowerCase()?p.rate:0
const amount=p=>Math.round(p.price*qty()*(100-discount(p)))/100
function buy(p){
 show(`<form data-form="buy" data-id="${p.id}">${head('模擬結帳|模擬落單|Test checkout','不收費、不出貨，僅記錄測試訂單。|唔收錢、唔出貨，只會記低測試訂單。|Demo orders only. No payment or shipment.')}${row(p)}
 ${field('qty','數量|數量|Quantity',1,'number','required min="1" max="99" '+(p.cat===5?'readonly':''))}
 ${p.code?field('code','優惠碼|優惠碼|Promo code')+btn('apply:'+p.id,tr('套用|用優惠碼|Apply')+' '+e(p.code),'outline'):''}
 <h3 id="total">${money(p.price)}</h3>${submit('確認模擬訂單|確認試單|Place test order')}</form>`,false,'item:'+p.id)
}
function find(){
 const matches=x=>t(x.name).toLowerCase().includes(query)||t(x.desc).toLowerCase().includes(query)
 $('#results').innerHTML=grid([...live(),...goods()].filter(matches))
}
let editor,editingPin,uploading=false
const published='上架|上架|Live',hidden='隱藏|隱藏|Hidden',rank='熱門穿搭|熱門配搭|Top looks',clicks='商品點擊|貨品點擊|Product clicks',income='合作已收|合作已收|Paid fees',pending='合作待收|合作待收|Outstanding',orders='測試訂單|測試訂單|Test orders',newL='新增穿搭|加穿搭|Add look',newP='新增商品|加貨品|Add item',price='價格（HK$）|價錢（HK$）|Price (HK$)',paid='已收款|已收款|Paid',fee='合作報價（HK$）|合作報價（HK$）|Fee (HK$)'
const sum=(arr,k)=>arr.reduce((a,x)=>a+x[k],0)
const metric=(s,v)=>'<div><small>'+tr(s)+'</small><strong>'+v+'</strong></div>'
function adminLine(x,model,small,right){
 return btn(model+':'+x.id,(x.photo?photo(x.photo):icon('mail'))+'<span>'+tr(x.name)+'<small>'+small+'</small></span><em>'+right+'</em>'+icon('next',15),'line')
}
const dealRow=d=>adminLine(d,'deal',e(d.date)+' · '+tr(kinds[d.kind]),tr(states[d.status]))
const list=(arr,fn)=>arr.map(fn).join('')||empty()
const ledger=()=>'<div class="metrics">'+metric(income,money(sum(db.deals.filter(d=>d.paid),'fee')))+metric(pending,money(sum(db.deals.filter(d=>!d.paid&&[2,3].includes(d.status)),'fee')))+metric(orders,db.orders.length)+metric('試單合計|試單總額|Test volume',money(sum(db.orders,'total')))+'</div>'
function dashboard(){
 if(page==='desk')return title('Studio',tabs.desk,btn('refresh',tr('重新整理|重新整理|Refresh'),'more'))+
 '<div class="metrics">'+metric('穿搭瀏覽|穿搭瀏覽|Look views',sum(db.looks,'views'))+metric(clicks,sum(db.items,'clicks'))+metric(states[0],db.deals.filter(d=>!d.status).length)+metric(orders,db.orders.length)+'</div>'+
 `<div class="columns"><section><h3>${tr(rank)}</h3>${list([...db.looks].sort((a,b)=>b.views-a.views).slice(0,5),x=>adminLine(x,'editL',tags(x).length+' '+t('件單品|件單品|items'),x.views))}</section><section><h3>${tr(clicks)}</h3>${list([...db.items].sort((a,b)=>b.clicks-a.clicks).slice(0,5),p=>adminLine(p,'editP',money(p.price),p.clicks))}</section></div>
 <h3>${tr('待處理邀約|未覆邀請|New enquiries')}</h3>${list(db.deals.filter(d=>!d.status),dealRow)}<p class="muted">${tr('數據只計入試版操作。|數據只計試版操作。|Counters reflect local demo activity only.')}</p><details ${canRetire?"":"hidden"}><summary>${tr('試版資料管理|試版資料管理|Demo data')}</summary>${btn('erase',tr('停用試版並刪除資料與照片|停用試版並刪除資料同相片|Retire demo and delete data & photos'),'danger')}</details>`
 if(page==='looks'||page==='items'){
 const l=page==='looks'
 return title(l?'Looks':'Products',tabs[page],btn(l?'editL':'editP',icon('plus',17)+tr(l?newL:newP),'more outline'))+list(db[page],x=>adminLine(x,l?'editL':'editP',l?tags(x).length+' '+tr('件單品|件單品|pieces')+' · '+x.views+' '+tr(x.views===1?'次瀏覽|次瀏覽|view':'次瀏覽|次瀏覽|views'):money(x.price)+' · '+x.clicks+' '+tr('次點擊|次點擊|clicks'),tr(x.active?published:hidden)))
 }
 if(page==='deals')return title('Collabs',tabs.deals,btn('addDeal',icon('plus',17)+tr('新增邀約|加邀請|Add enquiry'),'more outline'))+list(db.deals,dealRow)
 if(page==='dates')return calendar()
 return title('Income',tabs.ledger)+ledger()+'<h3>'+tr(tabs.contact)+'</h3>'+list(db.deals.filter(d=>d.fee>0&&d.status!==4),d=>adminLine(d,'deal',tr(states[d.status])+' · '+money(d.fee),tr(d.paid?paid:[2,3].includes(d.status)?pending:'報價中|報價中|Quoted')))+'<h3>'+tr(orders)+'</h3>'+list(db.orders,o=>`<div class="line"><span>${tr(o.name)} × ${o.qty}<small>${new Date(o.time).toLocaleString(['zh-TW','zh-HK','en-GB'][lang],{timeZone:'Asia/Hong_Kong'})}</small></span>${money(o.total)}${btn('delO:'+o.id,icon('x'),'',remove)}</div>`)
}
const fmtDay=(y,m,d)=>[y,String(m+1).padStart(2,'0'),String(d).padStart(2,'0')].join('-')
function calendar(){
 const y=month.getFullYear(),m=month.getMonth(),prefix=fmtDay(y,m,1).slice(0,7)
 const rows=db.deals.filter(d=>d.date.startsWith(prefix)&&d.status!==4).sort((a,b)=>a.date.localeCompare(b.date))
 return title(prefix,tabs.dates,'<div class="more">'+btn('prior',icon('prev'),'','上個月|上個月|Previous month')+btn('later',icon('next'),'','下個月|下個月|Next month')+'</div>')+'<div class="cal">'+(lang===2?'S M T W T F S':'日 一 二 三 四 五 六').split(' ').map(s=>'<b>'+s+'</b>').join('')+'<i></i>'.repeat(new Date(y,m,1).getDay())+Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>{const date=fmtDay(y,m,i+1),n=rows.filter(x=>x.date===date).length;return btn('day:'+date,(i+1)+(n?'<small> · '+n+'</small>':''),n?'marked':'')}).join('')+'</div><h3>'+tr('本月合作|今個月合作|This month')+'</h3>'+list(rows,dealRow)
}
function dealForm(id,date=''){
 const d=db.deals.find(x=>x.id===id)||{name:'',email:'',kind:0,date,budget:0,fee:0,brief:'',status:0,reply:''}
 show(`<form data-form="deal" data-id="${id||''}">${head('合作邀約|合作邀請|Enquiry')}${field('name',brandLabel,d.name,'text','required')+field('email','電郵|電郵|Email',d.email,'email','required')}<div class="two">${select('kind',kindLabel,kinds,d.kind)+field('date',dateLabel,d.date,'date','required')+field('budget',budget,d.budget,'number','min="0" required')+select('status','進度|進度|Stage',states,d.status)}</div>${field('brief',details,d.brief,'textarea','required')+field('fee',fee,d.fee,'number','min="0" required')}<label class="check"><input type="checkbox" name="paid" ${d.paid?'checked':''}>${tr(paid)}</label>
 ${btn('draft',tr('套用回信範本|用回覆範本|Use reply template'),'outline')+field('reply','回信草稿，不會寄出|回覆草稿，唔會寄出|Reply draft · never sent',d.reply,'textarea')+btn('copyText',tr('複製草稿|複製草稿|Copy draft'),'outline')+submit()}${id?btn('delD:'+id,tr(remove),'danger'):''}</form>`)
}
const textFields=(key,subject,val,area=false)=>['繁中','粵語','EN'].map((name,i)=>field(key+i,t(subject)+' · '+name,String(val||'').split('|')[i]||'',area?'textarea':'text',i===0&&!area?'required':'')).join('')
function edit(isLook,id){
 editor=structuredClone((isLook?look(id):item(id))||{name:'',desc:'',photo:'',active:true,...isLook?{pins:[],views:0,second:''}:{price:0,cat:0,code:'',url:'',rate:10,clicks:0}})
 const x=editor;editingPin=-1
 show(`<form data-form="${isLook?'editL':'editP'}" data-id="${id||''}">${head(id?(isLook?'編輯穿搭|編輯穿搭|Edit look':'編輯商品|編輯貨品|Edit product'):(isLook?newL:newP))}
 <div id="preview"></div><label class="upload">${tr('上傳照片|上載相片|Upload photo')}<input type="file" name="photo" accept="image/png,image/jpeg,image/webp"></label>
 ${isLook?`<div id="pins"></div><label class="upload">${tr('搭配照（選填）|配搭相（可選）|Secondary photo (optional)')}<input type="file" name="second" accept="image/png,image/jpeg,image/webp"></label><div id="secondary">${x.second?photo(x.second):''}</div><label class="check"><input type="checkbox" name="feature">${tr('置頂為首頁封面|放喺主頁封面|Set as first cover')}</label>`:`<div class="two">${select('cat','類別|分類|Category',categories,x.cat)+field('price',price,x.price,'number','min="0" max="1000000" step="0.01" required')}</div>
 ${field('url','分潤連結（選填）|分成連結（可選）|Affiliate link (optional)',x.url,'url','pattern="https://.+" placeholder="https://"')}<div class="two">${field('code','優惠碼|優惠碼|Coupon',x.code)+field('rate','折扣 %|減價 %|Discount %',x.rate,'number','min="0" max="100" required')}</div>`}
 <label class="check"><input type="checkbox" name="active" ${x.active?'checked':''}>${tr('前台顯示|喺前台顯示|Show on site')}</label>
 ${textFields('name','名稱|名稱|Title',x.name)}
 <small>${tr('其他語言留空時顯示繁中。|冇填翻譯會顯示繁中。|Blank translations use the first title.')}</small>
 ${!isLook?btn('caption',tr('產生三語說明範本|整三語介紹範本|Generate description templates'),'outline'):''}
 ${textFields('desc','簡介|簡介|Caption',x.desc,true)+submit()}${id?btn((isLook?'delL:':'delP:')+id,tr(remove),'danger'):''}</form>`,isLook)
 drawEditor()
}
function drawEditor(){
 const x=editor
 $('#preview').innerHTML=x.photo?`<div class="shot" id="position">${photo(x.photo)}${(x.pins||[]).map((p,i)=>`<b class="point ${i===editingPin?'active':''}" style="left:${p.x}%;top:${p.y}%">${i+1}</b>`).join('')}</div>`:''
 if(!x.pins)return
 $('#pins').innerHTML=`<p>${tr('先選商品，再點照片定位。點已標記的商品可重新定位。|揀貨品再撳相定位。撳已標記嘅貨品可以再移位。|Choose an item, then tap the photo to place it. Select a tag to reposition.')}</p>
 <select aria-label="${tr(tabs.items)}" name="pin"><option value="">${tr(choose)}</option>${db.items.filter(a=>!x.pins.some(p=>p.item===a.id)).map(p=>`<option value="${p.id}">${tr(p.name)}</option>`).join('')}</select>
 ${x.pins.map((p,i)=>'<div class="tagrow">'+btn('move:'+i,(i+1)+' · '+tr(item(p.item).name),i===editingPin?'outline sel':'outline')+btn('unpin:'+i,icon('x'),'',remove)+'</div>').join('')}`
}
async function upload(input){
 const file=input.files[0];if(!file||uploading)return
 const target=editor
 try{
 uploading=true
 const bitmap=await createImageBitmap(file),scale=Math.min(1,1450/Math.max(bitmap.width,bitmap.height))
 const c=document.createElement('canvas');c.width=bitmap.width*scale;c.height=bitmap.height*scale;c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
 const jpg=await new Promise(r=>c.toBlob(r,'image/jpeg',.90))
 if(!jpg)throw Error()
 const j=await post(jpg)
 if(editor!==target||!input.isConnected)return
 editor[input.name]=j.url
 if(input.name==='second')$('#secondary').innerHTML=photo(j.url)
 else drawEditor()
 }catch{alert(t('無法上傳，請換一張圖。|上載唔到，請試另一張相。|Upload failed. Try a different photo.'))}finally{uploading=false}
}
const done=()=>{dialog.close();notify('已儲存|儲存咗|Saved')}
const confirmDel=()=>confirm(t('確定刪除這筆資料？|確定刪除呢筆資料？|Delete this entry?'))
async function copy(v){try{await navigator.clipboard.writeText(v);notify('已複製|複製咗|Copied')}catch{prompt(t('請複製文字|請複製文字|Copy text'),v)}}
function draft(){
 const f=$('dialog form'),v=Object.fromEntries(new FormData(f)),k=t(kinds[v.kind])
 if(f.reply.value&&!confirm(t('覆蓋草稿？|取代草稿？|Replace draft?')))return
 const msg=+v.status===4?['謝謝您邀請，這次無法配合，祝企劃順利。','多謝邀請，今次未能配合，祝活動順利。','Thank you for reaching out. Unfortunately we cannot participate this time.']:[`謝謝您提出 ${v.date} 的${k}邀約。請問能否提供交付項目、上線時間與素材授權期限？收到後再確認檔期及合作細節。`,`多謝你哋邀請參與 ${v.date} 嘅${k}。方便提供交付要求、出帖時間同素材授權期嗎？收到之後再確認檔期同合作細節。`,`Thank you for reaching out about the ${k} on ${v.date}. Could you share the deliverables, posting schedule and usage period? We can then confirm availability and details.`]
 f.reply.value=(lang===2?'Hello '+v.name+',':v.name+' 團隊您好，')+'\n\n'+msg[lang]
}
document.addEventListener('submit',async ev=>{
 ev.preventDefault();if(busy)return
 const f=ev.target,{form,id}=f.dataset,v=Object.fromEntries(new FormData(f))
 if(v.name!==undefined&&!v.name.trim())return alert(t(brandLabel))
 if(form==='invite'||form==='deal'){
 const d={id:id||uid(),name:v.name.trim().replaceAll('|',' '),email:v.email,date:v.date,kind:+v.kind,brief:v.brief,budget:+v.budget,fee:+v.fee||0,paid:!!v.paid,status:+v.status||0,reply:v.reply||''}
 if(d.paid&&(!d.fee||![2,3].includes(d.status)))return alert(t('請先填報價，並確認或完成合作。|請先填報價，同埋確認或完成合作。|Enter the fee and mark the deal booked or complete.'))
 await change(c=>{c.deals=[d,...c.deals.filter(x=>x.id!==d.id)]},()=>{if(form==='deal')done();else show('<section>'+head('已送至測試後台|已交到測試後台|Enquiry saved','沒有寄出電郵。|冇寄出電郵。|No email was sent.')+'<a class="primary" href="admin.html#deals">'+tr('查看邀約|睇邀請|View enquiry')+'</a></section>')})
 }else if(form==='buy'){
 const p=item(id)
 if(v.code?.trim()&&!discount(p))return alert(t('優惠碼無效|優惠碼唔啱|Invalid code'))
 const order={id:uid(),name:p.name,qty:qty(),time:Date.now(),total:amount(p)}
 await change(c=>c.orders.unshift(order),()=>show('<section>'+head('測試訂單已成立|試單成功|Test order recorded',money(order.total)+' · '+t('未扣款|冇扣錢|No charge'))+(p.cat===5?'<a href="'+e(p.photo)+'" class="primary" download="closet-wallpaper">'+tr('下載桌布|下載牆紙|Download wallpaper')+'</a>':'')+btn('close',tr('繼續逛逛|繼續睇|Continue browsing'),'outline')+'</section>'))
 }else if(form==='editP'||form==='editL'){
 if(uploading||!editor.photo)return alert(t('請先完成上傳。|請先上載相片。|Upload an image first.'))
 if(!v.name0.trim())return alert(t('請輸入名稱|請填名稱|Enter a name'))
 if(v.url){try{if(new URL(v.url).protocol!=='https:')throw Error()}catch{return alert('HTTPS URL')}}
 const multi=k=>[0,1,2].map(i=>v[k+i].trim().replaceAll('|',' ')).join('|')
 const x={...editor,name:multi('name'),desc:multi('desc'),active:!!v.active,id:id||uid()}
 const bucket=form==='editP'?'items':'looks'
 if(bucket==='items')Object.assign(x,{price:+v.price,cat:+v.cat,code:v.code.trim(),rate:+v.rate,url:v.url})
 if(v.feature&&!x.active)return alert(t('請先上架再置頂。|請先上架再置頂。|Publish before featuring.'))
 await change(c=>{if(!id||v.feature)c[bucket]=[x,...c[bucket].filter(i=>i.id!==x.id)];else c[bucket]=c[bucket].map(i=>i.id===id?x:i)},done)
 }
})
document.addEventListener('input',ev=>{
 const el=ev.target
 if(el.id==='search'){query=el.value.trim().toLowerCase();find()}
 if(el.form?.dataset.form==='buy')$('#total').textContent=money(amount(item(el.form.dataset.id)))
 if(el.type==='file')upload(el)
 if(el.name==='pin')editingPin=-1
})
let touch
document.addEventListener('touchstart',ev=>{touch=ev.target.closest('.hero')?ev.touches[0].clientX:null},{passive:true})
document.addEventListener('touchend',ev=>{if(touch==null)return;const dx=ev.changedTouches[0].clientX-touch;if(Math.abs(dx)>55)rotate(dx>0?-1:1);touch=null},{passive:true})
function rotate(n){const count=Math.min(live().length,3);slide=(slide+n+count)%count;render()}
function go(pageName){dialog.close();page=pageName;cat=-1;currentLook=null;render();scrollTo(0,0);history.replaceState(null,'','#'+pageName)}
dialog.addEventListener('close',()=>{currentLook=null;document.body.appendChild(toast);dialog.innerHTML=''})
document.addEventListener('click',async ev=>{
 const pos=ev.target.closest('#position')
 if(pos&&editor.pins){
 const r=pos.getBoundingClientRect(),xy={x:Math.max(3,Math.min(97,Math.round(100*(ev.clientX-r.left)/r.width))),y:Math.max(3,Math.min(97,Math.round(100*(ev.clientY-r.top)/r.height)))},p=$('[name=pin]').value
 if(p)editor.pins.push({item:p,...xy});else if(editingPin>=0)Object.assign(editor.pins[editingPin],xy);else return
 editingPin=-1;drawEditor();return
 }
 const el=ev.target.closest('[data-a]');if(!el||busy)return
 const [a,id]=el.dataset.a.split(':')
 switch(a){
 case 'close':dialog.close();break
 case 'nav':go(id);break
 case 'menu':show('<section class="menu">'+brand+nav(['home','diary','shop','saved','contact'])+'<a href="admin.html">'+tr('管理後台|管理後台|Studio')+'</a></section>');break
 case 'lang':show('<section class="menu">'+head('語言|語言|Language')+['繁體中文','香港粵語','English'].map((l,i)=>btn('setlang:'+i,l+(lang===i?' ✓':''))).join('')+'</section>');break
 case 'setlang':{const f=document.querySelector('main form'),data=f?new FormData(f):null;lang=+id;localStorage.daylang=lang;dialog.close();render();if(data)for(const [k,v] of data)document.querySelector('main form').elements[k].value=v;break}
 case 'search':query='';show('<section>'+head('搜尋|搜尋|Search')+'<input type="search" id="search" placeholder="'+tr('搜尋穿搭或單品|搵配搭或單品|Looks or pieces')+'"><div id="results"></div></section>',true);find();$('#search').focus();break
 case 'slide':slide=+id;render();break
 case 'next':rotate(1);break
 case 'prev':rotate(-1);break
 case 'cat':cat=+id;render();break
 case 'like':await change(c=>{c.likes=c.likes.includes(id)?c.likes.filter(x=>x!==id):[...c.likes,id]},()=>{if(el.classList.contains('like'))look(id)?openLook(look(id)):openProduct(item(id));if($('#results'))find()});break
 case 'look':await change(c=>c.looks.find(x=>x.id===id).views++,()=>openLook(look(id)));break
 case 'backlook':openLook(look(currentLook));break
 case 'item':await change(c=>c.items.find(x=>x.id===id).clicks++,()=>openProduct(item(id)));break
 case 'buy':buy(item(id));break
 case 'apply':$('[name=code]').value=item(id).code;$('#total').textContent=money(amount(item(id)));break
 case 'copycode':copy(item(id).code);break
 case 'copyText':copy($('[name=reply]').value);break
 case 'draft':draft();break
 case 'editL':case 'editP':edit(a==='editL',id);break
 case 'move':editingPin=+id;drawEditor();$('#preview').scrollIntoView({block:'center'});break
 case 'unpin':editor.pins.splice(+id,1);editingPin=-1;drawEditor();break
 case 'caption':{const f=$('dialog form');if(!f.name0.value.trim())return alert(t('請先填名稱。|請先填名稱。|Add a title first.'));if([0,1,2].some(i=>f['desc'+i].value)&&!confirm(t('覆蓋簡介？|取代簡介？|Replace captions?')))return;const str=['搭配靈感，參考價格','配搭靈感，參考價','Styling idea, sample price'];str.forEach((s,i)=>f['desc'+i].value=(f['name'+i].value||f.name0.value)+' · '+s+' '+money(f.price.value));break}
 case 'refresh':try{await read(true);notify('已更新|更新咗|Updated')}catch{notify(error)}break
 case 'addDeal':case 'deal':dealForm(id);break
 case 'prior':case 'later':month=new Date(month.getFullYear(),month.getMonth()+(a==='prior'?-1:1),1);render();break
 case 'day':{const d=db.deals.filter(x=>x.date===id&&x.status!==4);show('<section>'+head(id)+list(d,dealRow)+btn('newDay:'+id,tr('新增邀約|加邀請|Add enquiry'),'primary')+'</section>');break}
 case 'newDay':dealForm(null,id);break
 case 'delL':case 'delP':case 'delD':case 'delO':if(confirmDel())await change(c=>{const k={delL:'looks',delP:'items',delD:'deals',delO:'orders'}[a];c[k]=c[k].filter(x=>x.id!==id);c.likes=c.likes.filter(x=>x!==id);if(a==='delP')c.looks.forEach(x=>x.pins=x.pins.filter(p=>p.item!==id))},done);break
 case 'erase':if(prompt(t('永久停用並清空所有試版照片、邀約和訂單。此操作無法復原。輸入 DELETE 確認。|永久停用並清空所有試版相片、邀請同訂單，無法還原。輸入 DELETE 確認。|Permanently retire the demo and erase all photos, deals and orders. Type DELETE to confirm.'))==='DELETE'){
 const r=await localAPI('/api',{method:'DELETE',headers:{'X-Closet':'erase'}});if(r.ok)location.reload();else alert(t(error))
 }break
 }
})
const hash=location.hash.slice(1)
if((admin?['desk','looks','items','deals','dates','ledger']:['home','shop','diary','saved','contact']).includes(hash))page=hash
read().catch(()=>{root.innerHTML='<section class="empty">'+tr(error)+'<br><a href="">'+tr('重試|再試|Retry')+'</a></section>'})
window.addEventListener('focus',()=>{if(page!=='contact')read().catch(()=>notify(error))})
