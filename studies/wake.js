'use strict'
;(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const page=document.body.dataset.page
const embedded=top!==self
const wrap=(i,n)=>(i%n+n)%n
const routes={ocean:['航海圖集','blackwake.html'],crew:['船員編隊','crew.html'],'sea-film':['實機影片','sea-film.html']}
if(!embedded){
 const bar=document.createElement('nav')
 bar.className='nav'
 bar.setAttribute('aria-label','黑潮歸航作品導覽')
 bar.innerHTML='<a class="studio" href="../#archive" aria-label="返回 ET.工作坊">‹ <span>ET.工作坊</span></a>'+Object.entries(routes).map(([key,[name,url]])=>'<a href="'+url+'"'+(page===key?' aria-current="page"':'')+'>'+name+'</a>').join('')
 document.body.prepend(bar)
}
function post(data){parent.postMessage(data,location.origin)}
document.addEventListener('click',event=>{
 const a=event.target.closest('[data-go]')
 if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 const to=a.dataset.go
 if(embedded){
  event.preventDefault()
  post({type:'wake:navigate',to})
 }else if(to==='ask')location.href='../#ask'
})
const zoom=$('.lightbox')
all('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{
 const img=document.getElementById(b.dataset.zoom),big=zoom.querySelector('img')
 big.src=img.src
 big.alt=img.alt
 zoom.showModal()
}))
zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&embedded&&!zoom.open&&!document.fullscreenElement&&!e.repeat){e.preventDefault();post('et-close-film')}
})
function pick(btns,i){btns.forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)))}
function button(group,event){
 return (html,tip,i)=>{
  const b=document.createElement('button')
  b.type='button'
  b.innerHTML=html
  b.title=tip
  b.setAttribute('aria-label',tip)
  b.addEventListener('click',()=>event(i))
  group.append(b)
  return b
 }
}
function slide(el,down,move,up){
 let start=null
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('a,button'))return
  el.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY];down()
 })
 el.addEventListener('pointermove',e=>{
  if(el.hasPointerCapture(e.pointerId)&&start)move(e.clientX-start[0],e.clientY-start[1])
 })
 el.addEventListener('pointerup',e=>{
  if(!el.hasPointerCapture(e.pointerId)||!start)return
  up(e.clientX-start[0],e.clientY-start[1]);start=null
 })
 el.addEventListener('lostpointercapture',()=>{start=null})
}
if(page==='ocean'){
 const logs=[
  ['muster','潮牙灣','從港口出航','挑好船員，備齊修船板和食物。十二座島外，深淵巨齒鯊還在等你。','三桅帆船停在風車下的港灣'],
  ['harbour','補給','沿著碼頭逛商店','把漁獲換成金幣，買槍、補給或船具。先留一點錢，回程還可能要修船。','木棧道兩旁的物資攤位'],
  ['cove','登島','踏上橘子礁','沿著沙灘進村，搜尋補給箱。要領到島上首領的賞金，得把獵物送回港口。','熱帶村落與棕櫚樹'],
  ['ice','雪港','進入極寒海域','越過結冰的海岸，跟著松林間的足跡找首領。出發前先確認貨物夠不夠。','雪地木屋與遠方冰山'],
  ['fire','火山','穿過熔岩荒地','從哨塔眺望火山口。別讓山裡的敵人截斷你和船之間的路。','火山前的木製哨塔'],
  ['forge','搶修','讓船撐過下一波','瞄準漏水處，把修補板壓緊，敲下三顆釘子。少一塊板，下一個破洞就得請隊友頂著。','狐狸船員在船側舉槌修補破洞'],
  ['cannon','迎戰','別讓冰冠獸靠近','牠躍出海面時，抓準浪峰，讓船砲對準迎面衝來的巨獸。','船砲正對張開巨口的冰冠獸'],
  ['ink','深淵','觸手已經上船了','暴風裡，深淵吞噬者把觸手伸向甲板。盯住海面，也別忘了剛剛還站在你身旁的隊友。','風雨中，深淵吞噬者朝船伸出觸手']
 ]
 const light=[['rise','晨曦'],['day','晴晝'],['muster','夕照'],['night','月夜'],['squall','暴風']]
 const strip=$('.strip'),art=$('#art'),scene=$('#scene'),times=$('.time')
 let current=0,hour=2
 const timeButtons=light.map(([,title],i)=>button(times,n=>{hour=n;show(0)})(title,title,i))
 const tabs=logs.map(([id,short,title],i)=>button(strip,show)('<img src="wake/t-'+id+'.webp" alt=""><span>'+short+'</span>',title,i))
 function show(i){
  current=wrap(i,logs.length)
  const [id,,title,story,alt]=logs[current],home=current===0
  scene.classList.toggle('home',home)
  times.hidden=$('.masthead').hidden=!home
  art.src='wake/'+(home?light[hour][0]:id)+'.webp'
  art.alt=(home?light[hour][1]+'，':'')+alt
  $('#folio').textContent=String(current+1).padStart(2,'0')
  $('#location').textContent=title
  $('#story').textContent=story
  pick(tabs,current);pick(timeButtons,hour)
  const tab=tabs[current]
  strip.scrollTo({left:tab.offsetLeft-(strip.clientWidth-tab.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 all('[data-leaf]').forEach(el=>el.onclick=()=>show(current+Number(el.dataset.leaf)))
 window.addEventListener('keydown',e=>{
  if(zoom.open||e.ctrlKey||e.altKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  const d=e.key==='ArrowLeft'?-1:1
  if(times.contains(document.activeElement)){hour=wrap(hour+d,light.length);show(0);timeButtons[hour].focus()}
  else{show(current+d);if(strip.contains(document.activeElement))tabs[current].focus({preventScroll:true})}
 })
 slide(scene,()=>{},()=>{},(dx,dy)=>{if(Math.abs(dx)>Math.max(42,Math.abs(dy)*1.4))show(current-Math.sign(dx))})
 show(0)
}

if(page==='crew'){
 const names=['貓咪','狗狗','大熊貓','狐狸','兔子','浣熊']
 const patterns=[
  ['橘虎斑','賓士貓','三花貓'],['獵犬','巧克力拉布拉多','哈士奇'],['墨竹','秦嶺棕','煙灰'],
  ['赤狐','北極狐','銀狐'],['野兔','雪兔','荷蘭兔'],['灰尾','肉桂','夜行']
 ]
 const cuts=['浪客','獵風','礁衛','海軍','夜航','暮潮']
 const hats=['三角帽','羽飾帽','頭巾','雙角帽','風鏡','無帽']
 const outfit=[[0,4,2],[5,2,0],[2,5,3],[5,0,1],[4,5,2],[2,4,0]]
 const style=(a,b)=>cuts[(a+2*b)%6]+'裝・'+hats[outfit[a][b]]
 const file=(a,b)=>'wake/crew/s'+a+b
 const plate=(a,b)=>file(a,b)+'-face.webp'
 const note=$('#status'),stage=$('#turn'),coat=$('#coat'),canvas=$('canvas'),ctx=canvas.getContext('2d')
 const portrait=$('#face'),name=$('#animal'),angle=$('#angle'),storeKey='driftcrew-manifest-1'
 let party=names.map((_,i)=>[i,0]),seat=0,yaw=0,begin=0,sheet=null,loaded=false,key='',store=true
 try{
  const saved=JSON.parse(localStorage.getItem(storeKey))
  if(Array.isArray(saved)&&saved.length===6&&saved.every(x=>Array.isArray(x)&&x.length===2&&x.every((k,j)=>Number.isInteger(k)&&k>=0&&k<(j?3:6))))party=saved
 }catch{store=false}
 function remember(){
  try{localStorage.setItem(storeKey,JSON.stringify(party));store=true}
  catch{store=false}
  note.textContent=store?'已在這台裝置記下編隊。遊戲存檔不受影響。':'編隊只保留到你離開這一頁。'
 }
 const places=party.map((_,i)=>button($('.seats'),n=>{seat=n;redraw()})('<img alt=""><i>'+(i+1)+'</i>','席位 '+(i+1),i))
 const choices=names.map((t,i)=>button($('.species'),a=>{party[seat]=[a,0];redraw();remember()})(t,t,i))
 const styles=patterns[0].map((_,i)=>button($('.coats'),b=>{party[seat][1]=b;redraw();remember()})('','',i))
 function redraw(){
  const [a,b]=party[seat]
  const changed=key!==file(a,b)
  key=file(a,b)
  if(changed){
   sheet=null;loaded=false;canvas.hidden=true;coat.hidden=false
   coat.src=key+'.webp'
   coat.alt=patterns[a][b]+'，'+style(a,b)
   portrait.src=plate(a,b);portrait.alt=patterns[a][b]+'近照'
   rotate(0)
  }
  $('#place').textContent='第 '+(seat+1)+' 席　'+names[a]
  name.textContent=patterns[a][b]
  party.forEach(([x,y],i)=>{
   const link=plate(x,y),label='第 '+(i+1)+' 席，'+names[x]+'，'+patterns[x][y]
   const pic=places[i].querySelector('img')
   if(pic.getAttribute('src')!==link)pic.src=link
   places[i].title=label;places[i].setAttribute('aria-label',label)
  })
  styles.forEach((btn,i)=>{
   const label=patterns[a][i]+'，'+style(a,i)
   btn.innerHTML='<img src="'+plate(a,i)+'" alt=""><span><b>'+patterns[a][i]+'</b><small>'+style(a,i)+'</small></span>'
   btn.setAttribute('aria-label',label);btn.title=label
  })
  pick(places,seat);pick(choices,a);pick(styles,b)
 }
 function prepare(){
  if(sheet)return
  const image=sheet=new Image()
  image.decoding='async'
  image.onload=()=>{if(image===sheet){loaded=true;rotate(yaw)}}
  image.onerror=()=>{if(image===sheet){sheet=null;rotate(0);angle.textContent='轉動失敗，請重試'}}
  image.src=key+'-turn.webp'
 }
 function rotate(n){
  yaw=wrap(n,24)
  stage.setAttribute('aria-valuenow',String(yaw*15))
  stage.setAttribute('aria-valuetext',yaw*15+' 度')
  angle.textContent=yaw?(loaded?yaw*15+'°':'讀取中…'):'拖曳旋轉'
  const rest=!yaw||!loaded
  if(!rest)ctx.drawImage(sheet,yaw%6*609,Math.floor(yaw/6)*567,609,567,0,0,609,567)
  canvas.hidden=rest;coat.hidden=!rest
  if(yaw&&!sheet)prepare()
 }
 slide(stage,()=>{begin=yaw;prepare()},dx=>rotate(begin+Math.round(dx/(stage.clientWidth/23))),()=>{})
 stage.addEventListener('keydown',e=>{
  if(!['Home','End','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  rotate(e.key==='Home'?0:e.key==='End'?23:yaw+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1))
 })
 all('[data-turn]').forEach(el=>el.onclick=()=>rotate(yaw+Number(el.dataset.turn)))
 $('#roll').onclick=()=>{
  party=names.map(()=>[Math.floor(Math.random()*6),Math.floor(Math.random()*3)])
  redraw();remember()
 }
 $('#export').onclick=async e=>{
  const btn=e.currentTarget
  const crew=party.map(pair=>pair.slice())
  btn.disabled=true;note.textContent='正在排好六張船員照…'
  try{
   const portraits=await Promise.all(crew.map(async pair=>{const img=new Image();img.src=plate(...pair);await img.decode();return img}))
   const out=document.createElement('canvas')
   out.width=1500;out.height=1270
   const c=out.getContext('2d')
   c.fillStyle='#0c1d25';c.fillRect(0,0,out.width,out.height)
   c.strokeStyle='#947244';c.lineWidth=2;c.strokeRect(24,24,1452,1222)
   c.font='bold 60px serif';c.fillStyle='#f2cc8c';c.textAlign='center';c.fillText('黑潮歸航　船員名冊',750,113)
   crew.forEach(([a,b],i)=>{
    const x=277+i%3*473,y=161+Math.floor(i/3)*525
    c.drawImage(portraits[i],x-197,y,394,394)
    c.strokeRect(x-197,y,394,394)
    c.fillStyle='#fff7e6';c.font='bold 36px serif';c.fillText('0'+(i+1)+'  '+patterns[a][b],x,y+444)
    c.font='24px sans-serif';c.fillStyle='#e9c27d';c.fillText(style(a,b),x,y+486)
   })
   const a=document.createElement('a')
   a.href=out.toDataURL('image/png');a.download='DriftCrew-crew.png';a.click()
   note.textContent='合照已產生。請到下載項目查看 PNG 圖片。'
  }catch{note.textContent='圖片暫時無法讀取，請確認連線後再下載。'}
  finally{btn.disabled=false}
 }
 redraw()
 if(!store)note.textContent='編隊只保留到你離開這一頁。'
}

if(page==='sea-film'){
 const v=$('#film'),start=$('#start'),notes=$('#download-help')
 const cuts=[[0,'初航接令'],[4,'砲擊赤帆船'],[16,'攀繩搜船'],[27,'釘板止漏'],[35,'暴風裡的海蛇'],[56,'懸賞達成']]
 const buttons=cuts.map(([seconds,title],i)=>button($('.chapters'),jump)('<span>00\u2009∶\u2009'+String(seconds).padStart(2,'0')+'</span>'+title,title,i))
 function point(){
  let part=0
  cuts.forEach(([s],n)=>{if(v.currentTime>=s)part=n})
  pick(buttons,part)
 }
 function play(){
  start.hidden=true
  v.play().catch(()=>{if(v.paused)start.hidden=false})
 }
 function jump(i){
  const pos=cuts[i][0]
  if(v.readyState>=1)v.currentTime=pos
  else v.addEventListener('loadedmetadata',()=>{v.currentTime=pos},{once:true})
  play()
 }
 v.onplay=()=>{start.hidden=true}
 v.onended=()=>{start.hidden=false;start.setAttribute('aria-label','從頭播放')}
 v.onseeked=point;v.ontimeupdate=point
 v.onerror=()=>{notes.textContent='播放器暫時無法載入。請下載 MP4 後再試。'}
 start.onclick=play
 point()
}
})();
