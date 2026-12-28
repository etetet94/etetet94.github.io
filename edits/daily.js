'use strict'
const q=s=>document.querySelector(s),html=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pages={home:'首頁',diary:'日常手記',photo:'攝影',shop:'選品',fitting:'試衣間',collab:'品牌合作',saved:'收藏',admin:'編輯室'}
const key='et.sunday.journal.v1'
function defaults(){return {articles:initial.map(([title,copy])=>({title,copy})),saves:[],notice:'本期手記　／　海岸散步',schedule:'開放討論拍攝計畫',prices:[820,1050,930],hidden:[false,false,false]}}
let state=defaults()
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
const msg=s=>q('#status').textContent=s
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));state=next;return true}catch{msg('無法儲存，請確認瀏覽器空間及網站資料權限。');return false}}
const pageLink=(page,label)=>'<a class="go" href="#'+page+'">'+html(label)+'</a>'
const links=(...rows)=>'<div class="links">'+rows.join('')+'</div>'
const options=list=>list.map((v,n)=>'<option value="'+n+'">'+html(v)+'</option>').join('')
const names=['出遊','掌鏡','店主'],titles=['酒紅針織衫','海風直筒褲','沙色長褲'],topics=['日常寫真','街頭雙人照','商品情境照','活動紀錄']
const things=()=>state.articles.map(x=>x.title).concat(titles)
const image=i=>i>=3?'<img alt="'+titles[i-3]+'" src="../look/img/'+['look1-0','look2-0','look4-0'][i-3]+'.svg">':state.articles[i].img?'<img src="'+html(state.articles[i].img)+'" alt="">':art[i]
const favicon=i=>'<button data-fav="'+i+'" aria-pressed="'+state.saves.includes(i)+'">'+(state.saves.includes(i)?'✓ 移除收藏':'＋ 收進手帳')+'</button>'
const storyRoute=i=>['diary','photo','shop'][i]||'shop/'+(i-3)
function draw(){
 const [route,n]=location.hash.slice(1).split('/'),page=route||'home',body=q('#paper')
 const story=page==='photo'||page==='plan'?1:page==='shop'||page==='fitting'?2:0
 const cards=state.articles, open=[0,1,2].filter(i=>!state.hidden[i]),product=open.includes(+n)?+n:open[0]
 const saved=state.saves.filter(i=>i<3||open.includes(i-3))
 q('.tabs').innerHTML=Object.entries(pages).map(([id,title])=>'<a href="#'+id+'" '+(page===id?'aria-current="page"':'')+'>'+title+'</a>').join('')
 q('#saved').innerHTML=saved.map(i=>pageLink(storyRoute(i),things()[i])).join('　／　')||'挑一張插畫，收藏喜歡的日常。'
 const sheet=(i,title,content)=>{body.innerHTML='<div class="sheet"><div class="art">'+image(i)+'<small>NO. 0'+(i+1)+'　/　'+html(things()[i])+'</small></div><article><small>SUNDAY　/　'+html(pages[page]||'STUDIO')+'</small><h2>'+html(title)+'</h2>'+content+'</article></div>'}
 if(page==='home'){
 body.innerHTML='<h1>Sunday, slowly.</h1><p style="margin:0 0 20px">'+html(state.notice)+'</p><nav aria-label="從插畫進入手記">'+names.map((v,i)=>'<button data-story="'+i+'">'+image(i)+'0'+(i+1)+'　'+v+'</button>').join('')+'</nav><article><section aria-live="polite"></section><div id="next"></div></article>'
 function pick(i){
 document.querySelectorAll('[data-story]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 q('section').innerHTML='<h2>'+html(cards[i].title)+'</h2><p>'+html(cards[i].copy)+'</p>'
 q('#next').innerHTML=links(pageLink(storyRoute(i),['翻開手記','看拍攝方案','進入選品室'][i]+' →'),favicon(i))}
 const selected=[0,1,2].includes(+n)?+n:0
 document.querySelectorAll('[data-story]').forEach((el,i)=>el.onclick=()=>{if(el.getAttribute('aria-pressed')==='true')location.hash=storyRoute(i);else{history.replaceState(null,'','#home/'+i);pick(i)}});pick(selected)
 }else if(page==='diary'||page==='photo'){
 const c=cards[story]
 sheet(story,c.title,'<p>'+html(c.copy)+'</p>'+(story?'<h3>'+html(state.schedule)+'</h3>'+topics.map((t,i)=>'<details><summary style="padding:9px 0;cursor:pointer">'+t+'</summary><p>'+['從窗邊或街角開始，記錄自然光下的動作與神情。','用一段步行路線安排遠景、近景和雙人互動。','規劃布景、主視覺與商品細節，先確認使用版位。','依照流程整理必拍時刻、活動空間與人物互動。'][i]+'</p></details>').join(''):'<h3>午後的路線</h3><p>從港口出發，在轉角把相機調成直幅。走到燈塔前，把留白留給天空。最後一站回到衣架前，挑一件出門時能隨手披上的薄衫。</p>')+links(pageLink(story?'plan':'photo',story?'整理拍攝需求':'看攝影企劃'),favicon(story),pageLink('shop','本期穿搭')))
 }else if(page==='shop'){
 if(product===undefined){sheet(2,'這期選品已收單',links(pageLink('admin','編輯選品')));return}
 const i=product+3
 sheet(i,titles[product],'<p>NT$ '+state.prices[product].toLocaleString()+'　／　展示價格</p><p>'+html(cards[2].copy)+'</p>'+links(...open.map(k=>pageLink('shop/'+k,(k===product?'✓ ':'')+titles[k])))+links(pageLink('fitting/'+product,'比較尺寸'),favicon(i),pageLink('contact/'+product,'詢問單品')))
 }else if(page==='fitting'){
 sheet(4,'衣物平量比較','<p>拿一件合身的衣服平放，輸入衣長或褲長，就能看到每個尺寸的差距。</p><label>比較款式<select id="type">'+options(titles)+'</select></label><label>常穿長度（公分）<input id="length" type="number" min="20" max="170" value="98"></label><div id="result" aria-live="polite"></div>'+links(pageLink('shop','回選品室'),pageLink('saved','看收藏')))
 const measure=()=>{const v=q('#length').valueAsNumber,i=+q('#type').value
 q('.art').innerHTML=image(i+3)
 q('#result').innerHTML=!(v>=20&&v<=170)?'請輸入 20 到 170 公分之間的長度。':'<table><tr><th>尺寸</th><th>長度</th><th>和你的差距</th></tr>'+['S','M','L'].map((s,j)=>{const len=[53,96,99][i]+2*j,d=+(len-v).toFixed(1);return '<tr><td>'+s+'</td><td>'+len+' cm</td><td>'+(d===0?'相同':(d>0?'長 ':'短 ')+Math.abs(d)+' cm')+'</td></tr>'}).join('')+'</table>'+links(favicon(3+i))}
 q('#type').value=[0,1,2].includes(+n)?n:'1';q('#type').onchange=measure;q('#length').oninput=measure;measure()
 }else if(['plan','collab','contact'].includes(page)){
 const photo=page==='plan',shop=page==='contact',choices=photo?topics:shop?titles:['短影音企劃','圖文合作','服飾搭配','商品攝影']
 sheet(shop?2:1,photo?'拍攝需求單':shop?'詢問單品':'合作提案草稿','<form id="draft"><label>主題<select id="theme">'+options(choices)+'</select></label><label>預計日期<input type="date" id="date"></label><label>備註<textarea id="note" maxlength="280" placeholder="填寫示例需求即可，請勿填個資"></textarea></label><label><input type="checkbox" id="refs" checked> 附上收藏的靈感（'+saved.length+'）</label></form><textarea id="draftText" readonly aria-label="需求草稿"></textarea>'+links('<button id="copy">複製草稿</button>',pageLink('saved','編輯收藏')))
 if(shop&&[0,1,2].includes(+n))q('#theme').value=n
 const fill=()=>q('#draftText').value=['想了解「'+choices[+q('#theme').value]+'」。',q('#date').value,q('#note').value,q('#refs').checked&&saved.length?'參考｜'+saved.map(i=>things()[i]).join('、'):''].filter(Boolean).join('\n')
 q('#draft').oninput=fill;fill()
 q('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(q('#draftText').value);msg('草稿已複製，沒有送出訊息。')}catch{q('#draftText').select();msg('已選取草稿，請手動複製。')}}
 }else if(page==='saved'){
 sheet(saved[0]??0,'收藏手帳',(saved.map(i=>links(pageLink(storyRoute(i),things()[i]),favicon(i))).join('')||'<p>從手記或選品收集喜歡的靈感。</p>')+links(pageLink('plan','帶入拍攝單'),pageLink('collab','帶入提案'),pageLink('home','回首頁')))
 }else if(page==='admin'){
 sheet(0,'編輯室','<p>試用設定只保存在這台裝置，不會發布。</p><form id="manage"><label>首頁公告<input id="notice" maxlength="66" value="'+html(state.notice)+'"></label><label>攝影檔期<input id="schedule" maxlength="60" value="'+html(state.schedule)+'"></label>'+cards.map((c,i)=>'<details><summary style="cursor:pointer;padding:12px 0;border-bottom:1px solid">'+names[i]+'　／　'+html(c.title)+'</summary><label>標題<input required name="title'+i+'" maxlength="32" value="'+html(c.title)+'"></label><label>內文<textarea name="text'+i+'" maxlength="1200">'+html(c.copy)+'</textarea></label><label>替換本機圖片<input name="img'+i+'" type="file" accept="image/jpeg,image/png,image/webp"></label><label><input type="checkbox" name="reset'+i+'"> 恢復插畫</label></details>').join('')+'<h3>店務設定</h3>'+titles.map((t,i)=>'<label>'+t+'（NT$）<input type="number" required name="price'+i+'" min="1" max="999999" value="'+state.prices[i]+'"></label><label><input type="checkbox" name="off'+i+'" '+(state.hidden[i]?'checked':'')+'> 暫停展示</label>').join('')+links('<button type="submit">儲存並預覽</button>','<button type="button" id="reset">還原範例</button>')+'</form>')
 q('#reset').onclick=()=>{if(confirm('清除這台裝置的生活誌編輯與收藏？')&&persist(defaults()))location.hash='home'}
 q('#manage').onsubmit=async e=>{e.preventDefault();const a=e.target.elements,next=structuredClone(state);next.notice=q('#notice').value;next.schedule=q('#schedule').value
 for(let i=0;i<3;i++){let c=next.articles[i];c.title=a['title'+i].value;c.copy=a['text'+i].value;next.prices[i]=a['price'+i].valueAsNumber;next.hidden[i]=a['off'+i].checked
 const file=a['img'+i].files[0]
 if(a['reset'+i].checked)delete c.img
 else if(file){if(file.size>750000||!['image/jpeg','image/png','image/webp'].includes(file.type))return msg('請使用 750 KB 以內的 JPEG、PNG 或 WebP 圖片。')
 try{const reader=new FileReader();c.img=await new Promise((ok,no)=>{reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file)});const test=new Image();test.src=c.img;await test.decode()}catch{return msg('無法讀取圖片，請重新選取。')}}}
 if(persist(next))location.hash='home'}
 }else location.hash='home'
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return
const id=+b.dataset.fav,remove=state.saves.includes(id)
if(persist({...state,saves:remove?state.saves.filter(i=>i!==id):[...state.saves,id]})){
if(location.hash==='#saved')draw()
else{b.textContent=remove?'＋ 收進手帳':'✓ 移除收藏';b.setAttribute('aria-pressed',!remove);q('#saved').innerHTML=state.saves.filter(i=>i<3||!state.hidden[i-3]).map(i=>pageLink(storyRoute(i),things()[i])).join('　／　')||'尚無收藏'}
msg(remove?'已移除收藏':'已收進手帳')}})
addEventListener('hashchange',()=>{msg('');draw();window.scrollTo(0,0)})
draw()

