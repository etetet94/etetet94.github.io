'use strict';
const liveState=Object.create(null);
const countText=n=>n.toLocaleString('en-US');
const toolPrice=([p,s,c,r,n,m,f])=>{
 const a=Math.round(p*(100-r)-100*c),b=Math.round(s*(100-r)-100*c);
 return [a/100,b/100,b>0?Math.ceil((a*n+100*f)/b):null,(b*m-a*n-100*f)/100]
};
function setupCard(article,w){
 const [id,cat,service,title,kind]=w,card=article.querySelector('.live'),at=s=>card.querySelector(s),many=s=>[...card.querySelectorAll(s)],photo=(src,alt='')=>'<img loading="lazy" src="'+src+'" alt="'+alt+'">';
 function options(labels,change,initial=0){
 const bar=document.createElement('div');bar.className='live-options';
 bar.innerHTML=labels.map(x=>'<button>'+x+'</button>').join('');
 card.append(bar);
 const set=i=>{[...bar.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));change(i)};
 [...bar.children].forEach((b,k)=>b.onclick=()=>set(k));set(initial)
 }
 function scale(label,low,high,value,step=1){return '<label class="demo-range"><span>'+label+'</span><output></output><input aria-label="'+label+'" type="range" min="'+low+'" max="'+high+'" value="'+value+'" step="'+step+'"></label>'}
 function slider(el,fn){const x=at(el);x.oninput=()=>{x.style.setProperty('--filled',100*(x.value-x.min)/(x.max-x.min)+'%');fn(+x.value)};x.oninput();return x}
 function animateEl(el){if(animate())gsap.fromTo(el,{opacity:.55,y:5},{opacity:1,y:0,duration:.27,ease:'power2.out',overwrite:true})}
 function steps(el,get,set,by,min,max){
 const btns=[...el.querySelectorAll('button')];let update=()=>{btns[0].disabled=get()<=min;btns[1].disabled=get()>=max};
 btns.forEach((b,k)=>b.onclick=()=>{set(Math.max(min,Math.min(max,get()+(k?by:-by))));update()});update()
 }
 function steppers(name){return '<span class="step-pair"><button aria-label="減少'+name+'">−</button><strong></strong><button aria-label="增加'+name+'">+</button></span>'}
 if(id==='shop'){
 let price=139,n=1200;
 card.innerHTML='<div class="cafe-hero"><div><small>COFFEE × CAKE</small><h4>咖啡搭蛋糕<br>多賣幾組才划算？</h4></div>'+photo('cup.svg')+'</div>'+scale('套餐促銷價',100,160,139)+'<div class="units"><span>預估銷量</span>'+steppers('預估銷量')+'</div><div class="breakpoint" aria-live="polite"><span></span><b></b></div>';
 const update=()=>{let a=[160,price,68,0,1000,n,3000],t=toolPrice(a)[2];at('output').textContent='NT$ '+price;at('.units strong').textContent=countText(n)+' 組';at('.breakpoint span').textContent='追平需 '+countText(t)+' 組';at('.breakpoint b').textContent=n>=t?'已達標，多 '+countText(n-t)+' 組':'還差 '+countText(t-n)+' 組';at('.breakpoint').classList.toggle('met',n>=t);liveState.shop=[price,n]};
 slider('input',value=>{price=value;update()});steps(at('.units'),()=>n,val=>{n=val;update()},100,100,4000);return
 }
 if(id==='cue'){
 card.innerHTML='<div class="cue-top"><b>逐格 <small> / SRT</small></b><output></output></div><div class="cue-lanes"><div class="cue-ticks"><span>2.0 s</span><span>3.0 s</span><span>4.0 s</span></div><div class="ruler"><i>01　市場剛開門</i><i>02　麵包出爐</i></div></div>'+scale('第二句開始時間',2400,3200,2800,50)+'<button class="adjust"></button>';
 const input=slider('input',val=>{const d=val-3000;at('.ruler').style.setProperty('--mark',(val-2000)/20+'%');at('.cue-top output').textContent=d<0?'重疊 '+(-d)+' ms':d>0?'間隔 '+d+' ms':'時間已對齊';at('.cue-top output').classList.toggle('ok',d>=0);at('.demo-range output').textContent=(val/1000).toFixed(2)+' 秒';at('.adjust').textContent=d===0?'還原重疊範例':'對齊上句結尾';liveState.cue=[val]});
 at('.adjust').onclick=()=>{input.value=+input.value===3000?2800:3000;input.oninput();animateEl(at('.cue-top output'))};return
 }
 if(id==='editorial'){
 const sets=[[0,1,2,4],[6,7,4,8],[3,1,2,5]];
 card.innerHTML='<div class="outfitlive"><strong></strong><div></div></div>';
 options(['通勤','假日','晚餐'],i=>{let b=at('.outfitlive');b.querySelector('strong').textContent=['Office','Sunday','Dinner'][i];b.querySelector('div').innerHTML=sets[i].map(k=>photo('item'+k+'.webp',['針織外套','背心','百褶裙','毛絨外套','手提包','項鍊','洋裝','草帽','唇彩'][k])).join('');b.dataset.look=i;animateEl(b.querySelector('div'));liveState.editorial=[i]},1);return
 }
 if(['affogato','sale','sound','explainer'].includes(id)){
 const [name,image]=({affogato:['food15','affogato'],sale:['sale','safe'],sound:['audio','speaker'],explainer:['coffee','coffee-still']})[id];
 card.innerHTML='<video preload="none" playsinline muted controls poster="'+image+'.webp" aria-label="'+title+'試播" data-src="'+name+'.mp4"></video><button class="startfilm" aria-label="播放'+title+'">'+icons('play')+'<span>播放'+(id==='affogato'?' 15 秒短片':'影片')+'</span></button>';
 const film=at('video'),start=at('.startfilm');film.controls=false;
 start.onclick=()=>{film.src=film.dataset.src;film.controls=true;start.hidden=true;film.play().catch(()=>{start.hidden=false;film.controls=false})};
 film.onplay=()=>all('#gallery video').forEach(v=>{if(v!==film)v.pause()});
 film.onended=()=>{film.controls=false;start.hidden=false};
 const obs=new IntersectionObserver(([e])=>{if(!e.isIntersecting)film.pause()});obs.observe(film);return
 }
 if(id==='coastal'||id==='line'){
 let six=id==='coastal',labels=six?['菜單','團體訂位','預點','營業資訊','導航','聯絡']:['菜單','取貨時間','地圖'];
 let responses=six?['主餐、甜點、飲料，想先看哪一類？','預計哪一天來？請告訴我們人數與時段。','先傳餐點和份數，再一起確認取餐時間。','今天供餐到晚上七點。','門市導航會開啟店家設定的地圖。','請在對話中留言，我們會盡快回覆。']:['雙人 1,280 元，四人 2,380 元。','2 月 5 日下午兩點到五點取餐。','正式版可連結門市地圖。'];
 card.innerHTML='<div class="msgbox"><span>門市小幫手</span><strong aria-live="polite">點選下方選單，試試自動回覆。</strong></div><div class="live-pad">'+photo(six?'six-A.webp':'line.webp')+labels.map((l,j)=>'<button aria-label="'+l+'" style="grid-column:'+(j%3+1)+';grid-row:'+(j<3?1:2)+'"></button>').join('')+'</div>';
 many('.live-pad button').forEach((b,i)=>b.onclick=()=>{many('.live-pad button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));at('strong').textContent=responses[i];animateEl(at('strong'))});return
 }
 if(id==='seat'){
 let owner=[null,null,null],user=0;
 card.innerHTML='<h4>週六・預約時段</h4><div class="slotlist"></div><p aria-live="polite"></p>';
 function draw(msg){at('.slotlist').innerHTML=owner.map((a,j)=>'<div><b>'+(13+j)+':00</b><button '+(a!=null&&a!==user?'disabled':'')+'>'+(a==null?'預約一席':a===user?'取消預約':'已額滿')+'</button></div>').join('');many('.slotlist button').forEach((b,j)=>b.onclick=()=>{owner[j]=owner[j]==null?user:null;draw((13+j)+':00 '+(owner[j]==null?'已釋出座位':'已保留，可切換會員驗證'))});at('p').textContent=msg}
 options(['會員 A','會員 B'],i=>{user=i;draw('每個時段一席，兩位會員共用名額。')});return
 }
 if(id==='road'){
 const cars=[['GT 02',229,2,'汽油'],['GT 04',198,4,'汽油'],['EV 05',158,5,'純電'],['H 07',176,7,'油電'],['H 05',128,5,'油電'],['EV 06',168,5,'純電']];
 card.innerHTML='<h4>車款快選 <small>示例規格</small></h4>'+scale('預算上限',120,240,180,5)+'<div class="found"></div>';
 slider('input',v=>{at('output').textContent=v+' 萬';let list=cars.filter(x=>x[1]<=v).sort((a,b)=>a[1]-b[1]);at('.found').innerHTML=(list.slice(0,3).map(([n,p,k,t])=>'<div><b>'+n+'</b>'+t+'・'+k+' 座<strong>'+p+' 萬</strong></div>').join('')||'<p>目前無符合車款，請增加預算。</p>')+'<small>符合 '+list.length+' 款</small>';liveState.road=[v]});return
 }
 if(id==='deliver'){
 let qty=30;card.innerHTML='<h4>茶禮分送 <small>共 120 份</small></h4><div class="shipment">'+[45,40,30].map((n,j)=>'<div><span>第 '+(j+1)+' 批</span><strong>'+n+' 份</strong></div>').join('')+'</div>'+scale('調整第三批',20,50,qty)+'<p aria-live="polite"></p>';
 slider('input',n=>{at('output').textContent=n+' 份';at('.shipment div:last-child strong').textContent=n+' 份';at('p').textContent=n===35?'數量相符，可以安排出貨':(n>35?'超出 ':'還差 ')+Math.abs(n-35)+' 份，暫緩出貨';liveState.deliver=[n]});return
 }
 if(id==='studio'){
 let sel=new Set();card.innerHTML='<h4>客片初選 <small>示範靜物</small></h4><div class="pickphotos">'+['affogato','gelato','espresso'].map((f,i)=>'<button aria-label="選取相片 '+(i+1)+'" aria-pressed="false">'+photo(f+'.webp')+'</button>').join('')+'</div><p>點選要保留的照片，可複選。</p>';
 many('.pickphotos button').forEach((b,i)=>b.onclick=()=>{if(sel.has(i))sel.delete(i);else sel.add(i);b.setAttribute('aria-pressed',String(sel.has(i)));at('p').textContent='已選 '+sel.size+' 張，可進入選片工具下載清單。';liveState.studio=[...sel]});return
 }
 if(id==='volley'){
 let c=6,r=0;card.innerHTML='<h4>球場輪替 <small>15 位球員</small></h4><div class="teams"></div><button class="round">換下一場</button>';
 function draw(){let lineup=Array.from({length:15},(_,j)=>String((r+j)%15+1).padStart(2,'0'));at('.teams').innerHTML=[0,1].map(j=>'<div>'+(j?'B':'A')+' 隊<strong>'+lineup.slice(c*j,c*(j+1)).join('　')+'</strong></div>').join('')}
 at('.round').onclick=()=>{r=(r+Math.min(15-2*c,c))%15;draw();animateEl(at('.teams'))};options(['2 對 2','3 對 3','6 對 6'],i=>{c=[2,3,6][i];r=0;draw()},2);return
 }
 if(id==='flow'||id==='markets'){
 let isOrder=id==='flow';
 card.innerHTML='<h4>'+(isOrder?'跨通路對帳':'快訊去重')+'</h4><div class="checklist"></div><button class="runCheck"></button>';
 let checked=false;
 function draw(){let rows=isOrder?[['官網・A01','$1,200'],['市集・A01','$880'],['官網・A01','$1,200']]:[['10:00','量價條件'],['10:00','量價條件'],['11:00','量能變化']];
 let seen=new Set();at('.checklist').innerHTML=rows.map(([k,v])=>{const key=isOrder?k:k+v;const dup=checked&&seen.has(key);seen.add(key);return '<div class="'+(dup?'duped':'')+'">'+k+'<b>'+(dup?'重複，已排除':v)+'</b></div>'}).join('')+'<small>'+(checked?(isOrder?'去重後銷售額 $2,080':'3 筆通知，保留 2 筆'):(isOrder?'同通路、同編號的訂單只能計一次。':'相同時間與條件的快訊只留一筆。'))+'</small>';at('.runCheck').textContent=checked?'重設範例':isOrder?'核對訂單':'合併重複快訊'}
 at('.runCheck').onclick=()=>{checked=!checked;draw();animateEl(at('.checklist'))};draw();return
 }
 if(id==='spring'||id==='letter'){
 const text=id==='spring'?'春光入室':'夜班圖書員';card.innerHTML='<div class="customwrite">'+(id==='spring'?photo('spring.webp'):'<small>四封來信　／　互動教案</small>')+'<b></b></div><label>'+(id==='spring'?'改寫賀詞':'自訂遊戲名稱')+'<input maxlength="'+(id==='spring'?6:12)+'" type="text" value="'+text+'"></label>';
 let input=at('input');input.oninput=()=>{at('b').textContent=input.value||text;liveState[id]=input.value||text};input.oninput();return
 }
 if(id==='story'){
 card.innerHTML='<h4>紀念影片・開場</h4><div class="storystrip">'+['gelato','espresso','affogato'].map(x=>photo(x+'.webp')).join('')+'</div>'+scale('90 秒內的照片數量',3,60,18)+'<p></p>';
 slider('input',n=>{at('output').textContent=n+' 張';at('p').textContent='扣除 4 秒章名，每張約 '+(86/n).toFixed(2)+' 秒。'});return
 }
 if(id==='game'){
 card.innerHTML='<small>夜班圖書員</small><h4>讀者想找老街舊照，該去哪裡？</h4><div class="answer">'+['電子書區','數位典藏區','視聽媒體區'].map(x=>'<button>'+x+'</button>').join('')+'</div><p aria-live="polite">選一個館藏區，試答第一題。</p>';
 many('.answer button').forEach((b,i)=>b.onclick=()=>{many('.answer button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));at('p').textContent=i===1?'答對了！這裡有老照片與歷史文書。':'再找找看，哪一區保存歷史資料？'});return
 }
 if(id==='menu'||id==='caption'){
 card.innerHTML='<div class="comparelive">'+photo(id==='menu'?'menu.svg':'boat.webp')+'<div></div></div>';
 options(id==='menu'?['原始公告','排版成品']:['原字幕','校對後'],i=>{if(id==='menu'){at('.comparelive img').hidden=!i;at('.comparelive div').textContent=i?'':'除夕外帶有雙人、四人與六人三組套餐，售價 1,280、2,380、3,680 元。預購到 1 月 28 日，2 月 5 日下午兩點至五點取餐。'}else at('.comparelive div').textContent=i?'今天來到東港，這盒只要 680 元。':'今天來到東鋼，這盒只要六百八。';animateEl(at('.comparelive'))},1);return
 }
 if(id==='print'){
 card.innerHTML='<div class="paperlive"></div>';options(['單價','中英對照','點單'],i=>{at('.paperlive').innerHTML='<h4>飲品與甜點</h4>'+['濃縮咖啡','拿鐵咖啡','抹茶歐蕾','香草布丁'].map((s,k)=>'<label>'+(i===2?'<input type="checkbox" value="'+[90,130,145,110][k]+'">':'')+s+(i===1?'<small>'+['Espresso','Latte','Matcha','Pudding'][k]+'</small>':'')+'<b>'+[90,130,145,110][k]+'</b></label>').join('')+(i===2?'<output>合計 $0</output>':'');at('.paperlive').onchange=()=>{at('output').textContent='合計 $'+many(':checked').reduce((n,e)=>n+Number(e.value),0)}});return
 }
 if(id==='posters'){
 card.innerHTML='<div class="printwall"></div>';options(w[7].slice(0,3),i=>{at('.printwall').innerHTML=cover(id,i);animateEl(at('.printwall'))});return
 }
 if(w[6]==='image'){
 card.innerHTML='<div class="artside"></div>';
 options(w[7].map(x=>x[0]),i=>{let el=at('.artside');el.innerHTML=photo(w[7][i][1],w[7][i][0]);el.dataset.variant=i;animateEl(el)});return
 }
}
function installPortfolio(){
 const grid=q('#gallery');
 grid.innerHTML=works.map(([id,cat,num,title,kind])=>'<article class="project" data-cat="'+cat+'" data-key="'+id+'" aria-label="'+title+'"><div class="live lv-'+id+'"></div><button class="fullcase" data-demo="'+id+'" aria-label="開啟完整作品，'+title+'"><span><b class="workname">'+title+'</b><small>'+kind+'</small></span><span class="openLabel">'+({affogato:'切換版本',sale:'看全片',sound:'看全片',explainer:'影片集',studio:'完整選片',letter:'編輯教案',editorial:'自由搭配',road:'比較規格',cue:'校對室',ocean:'看實機',shop:'完整試算',print:'看菜單',game:'完整遊戲',caption:'看短片',coastal:'換風格'}[id]||'完整作品')+'<svg viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></span></button></article>').join('');
 all('.project').forEach((el,i)=>setupCard(el,works[i]));
}
function activateLibrary(){
 const root=q('#briefs');root.hidden=false;root.innerHTML='<button class="library" data-demo="directory">'+icons('grid')+'開啟行業工具庫</button>';
}
function directory(){
 modal.classList.add('wide');panel.innerHTML=deskHeader('行業工具庫',7,'搜尋要解決的問題，點選工具即可試算。')+'<section id="toolLibrary"></section>';initDirectory()
}
function enterMainTool(id){
 let state=liveState[id];if(!state)return;
 if(id==='shop'||id==='cue'||id==='letter'){
 const frame=q('#sandbox');if(!frame)return;
 const sync=()=>{if(frame.isConnected)frame.contentWindow.postMessage({name:'ET-preview',id,state},location.origin)};
 frame.addEventListener('load',sync,{once:true});return
 }
 if(id==='editorial'){q('.presets').children[state[0]].click()}
 if(id==='road'){const price=q('#carPrice');price.min=120;price.value=state[0];price.oninput()}
 if(id==='studio')state.forEach(k=>{q('#roll').children[k].click();q('#pick').click()})
 if(id==='spring'){let field=q('.settings input');field.value=state;field.dispatchEvent(new Event('input'))}
 if(id==='deliver'){let field=all('#workdata input').at(-1);field.value=state[0];field.dispatchEvent(new Event('input',{bubbles:true}))}
}
function syncNav(){
 const menu=q('.hamburger'),nav=q('#nav'),top=q('.mast');
 const update=()=>{const active=q('#sheets:not([hidden])>section:not([hidden])')?.id||'works';all('#nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};
 new MutationObserver(update).observe(q('#sheets'),{subtree:true,attributes:true,attributeFilter:['hidden']});update();
 document.addEventListener('focusin',e=>{if(!top.contains(e.target))activateNav(false)});
 matchMedia('(max-width:740px)').addEventListener('change',()=>activateNav(false));
 menu.onclick=()=>{const on=!nav.classList.contains('open');activateNav(on);if(on&&animate())gsap.timeline({defaults:{ease:'power3.out'}}).fromTo(nav,{y:-10,opacity:.5},{y:0,opacity:1,duration:.21,clearProps:'all'}).fromTo('#nav a',{x:-9,opacity:.4},{x:0,opacity:1,duration:.26,stagger:.04,clearProps:'all'},.05);if(on)nav.querySelector('a').focus({preventScroll:true})};
}

