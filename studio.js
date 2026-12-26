'use strict';
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const modal=q('#modal'),panel=q('#panel'),menu=q('.hamburger'),nav=q('#nav');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const animate=()=>window.gsap&&!motion.matches;
const icons=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
let clean=()=>{},sourceFocus=null,current='',mark,subMotion;
function activateNav(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'關閉導覽':'開啟導覽')}
menu.onclick=()=>activateNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))activateNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){activateNav(false);menu.focus()}});
function tabs(labels){return '<div class="switch">'+labels.map((x,i)=>'<button aria-pressed="'+(i===1)+'">'+x+'</button>').join('')+'</div>'}
function toggle(fn){const btns=all('.switch button');btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(el=>el.setAttribute('aria-pressed',String(b===el)));fn(i)})}
function menuDemo(){
 panel.innerHTML='<div class="visual"><div class="raw" hidden><h3>原始公告</h3><p>除夕只開放外帶，雙人暖桌是 1,280 元，另有六人團圓，預購到 1 月 28 日。取餐是 2 月 5 日下午兩點到五點。四人小聚是 2,380 元，六人則是 3,680 元。麻煩私訊小編套餐和數量，也請記得註明取餐時間。</p></div><img width="1080" height="1350" src="menu.svg" alt="餐飲示例雙人 1,280 元、四人 2,380 元、六人 3,680 元，1 月 28 日截止預購。">'+tabs(['原始公告','完成圖卡'])+'</div>'+talk(0);
 toggle(i=>{q('.raw').hidden=!!i;q('.visual img').hidden=!i;const elem=i?q('.visual img'):q('.raw');if(animate())gsap.fromTo(elem,{opacity:.3,y:4},{opacity:1,y:0,duration:.23,overwrite:true})});
}
function lineDemo(){
 const items=['看菜單','取貨時間','門市地圖'];
 panel.innerHTML='<div class="visual line-bg"><div class="chatbox"><div class="chathead">餐飲示例</div><div class="bubbles"><span>您好，想了解哪一項呢？</span><span id="asked"></span><span id="reply" aria-live="polite"></span></div><div class="controls"><img src="line.webp" width="2500" height="843" alt="三格圖文選單">'+items.map(x=>'<button aria-label="'+x+'"></button>').join('')+'</div></div><p>點選底下的三格，看看個別回應。</p></div>'+talk(1);
 const btns=all('.controls button');
 function swap(i){btns.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));q('#asked').textContent=items[i];q('#reply').textContent=['雙人 1,280 元、四人 2,380 元、六人 3,680 元。1 月 28 日截止預購。','2 月 5 日下午兩點到五點可以到店取貨。請告訴我品項、數量和取餐時間。','正式版會開啟您提供的門市地圖，讓顧客從 LINE 直接導航到店。'][i];if(animate())gsap.fromTo('#asked,#reply',{opacity:.25,y:7},{y:0,opacity:1,duration:.27,stagger:.08,overwrite:true})}
 btns.forEach((b,i)=>b.onclick=()=>swap(i));swap(1)
}
function subDemo(){
 panel.innerHTML='<div class="visual caption-bg"><div class="film"><img src="boat.webp" width="907" height="636" alt="東港夕陽與小帆船"><span id="words"></span></div><div class="transport"><button id="run">播放</button><input type="range" aria-label="字幕時間" min="0" max="7" step="0.01" value="0"><span id="timer"></span></div>'+tabs(['原字幕','校對後'])+'</div>'+talk(2);
 const cues=[['今天來到東鋼，','這盒只要六百八。','自取和宅配的截止日不同。'],['今天來到東港，','這盒只要 680 元。','自取和宅配的截止日不同。']];
 let v=1,sec=0,start,raf;
 const track=q('.transport input'),btn=q('#run');
 function render(){q('#words').textContent=cues[v][sec<2?0:sec<4.4?1:2];track.value=String(sec);q('#timer').textContent='0:0'+Math.floor(sec)+' / 0:07'}
 function tick(now){sec=Math.min(7,Math.max(0,(now-start)/1000));render();if(sec>=7)stop();else raf=requestAnimationFrame(tick)}
 function stop(){cancelAnimationFrame(raf);raf=null;btn.textContent=sec>=7?'重播':'播放';if(subMotion)subMotion.pause()}
 btn.onclick=()=>{if(raf){stop();return}if(sec>=7)sec=0;start=performance.now()-sec*1000;btn.textContent='暫停';raf=requestAnimationFrame(tick);if(animate()){if(subMotion)subMotion.kill();subMotion=gsap.fromTo('.film img',{scale:1.045,xPercent:-1.5},{scale:1.13,xPercent:3,duration:7,ease:'none'}).time(sec)}};
 track.oninput=()=>{sec=Number(track.value);stop();render();if(subMotion)subMotion.time(sec)};
 toggle(i=>{v=i;render()});render();clean=()=>{stop();if(subMotion)subMotion.kill();subMotion=null};
}
const getArt=(name,alt='')=>'<img loading="lazy" decoding="async" src="'+name+'" alt="'+alt+'">';
const car=(i=0)=>`<svg class="car" viewBox="0 0 500 162" fill="none" aria-hidden="true">
<defs><linearGradient id="ch${i}" x2=".14" y2="1"><stop stop-color="#818c99"/><stop offset=".33" stop-color="#fefefe"/><stop offset=".55" stop-color="#97a4ab"/><stop offset="1" stop-color="#27313e"/></linearGradient></defs>
<ellipse cx="252" cy="137" rx="231" ry="7" fill="#120b08" opacity=".45"/>
<path d="M20 112 27 86Q34 72 131 61L203 ${i?21:36}Q238 ${i?3:13} ${i?366:294} ${i?12:25}L404 57 462 66 474 110 455 122H32Z" fill="url(#ch${i})" stroke="#172028" stroke-width="2"/>
<path d="M151 61L211 ${i?24:39} Q246 ${i?11:19} ${i?352:298} ${i?20:33} L380 55Z" fill="#16232e" stroke="#596a73" stroke-width="3"/>
<path d="M252 24 245 57M332 19 343 55" stroke="silver" stroke-width="5"/>
<path d="M166 66Q135 87 166 112L334 109Q330 82 360 61M249 61V104M23 102 51 94M27 88 77 77 58 89ZM412 67 466 77" stroke="#1a242d" stroke-width="2"/><path d="M231 71h10M39 85l27-6" stroke="white" stroke-width="4"/>
${[103,395].map(x=>`<g transform="translate(${x} 111)"><circle r="36" fill="#0b1016"/><circle r="24" fill="#202a34" stroke="#b7c3ca" stroke-width="3"/>${Array.from({length:10},(_,k)=>'<path transform="rotate('+36*k+')" d="M0 0 3 23" stroke="#c9d1d4" stroke-width="2.5"/>').join('')}<circle r="5" fill="#56595c"/></g>`).join('')}</svg>`;
function linePlot(i=0){let pts=[105,91,93,66,74,94,89,85,92,69,56,60,42,46,25,29,21,32,18,39,44,65,61,76,62,43,54,28,35,25,31,26,12,18,6,11];
return '<svg class="chart" viewBox="0 0 350 120" preserveAspectRatio="none"><path d="M0 25h350M0 60h350M0 95h350" stroke="#2c3747" stroke-width=".7" stroke-dasharray="2 2"/><polyline points="'+pts.map((y,x)=>x*10+','+(i===1?118-y:i===2?y*.74+16*Math.sin(x)+15:y)).join(' ')+'" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>'}
const themes=['#213e38','#813f36','#121e3a','#6d412c','#7e2c32','#33577a'];
function face(id,i=0){
const obj=works.find(w=>w[0]===id),label=obj[7]?.[i],img=getArt;
switch(id){
case 'affogato':return img('affogato.webp')+'<span class="espresso">Affogato</span><em>ESPRESSO &nbsp; × &nbsp; GELATO</em><div class="movie">'+icons('play')+'</div>';
case 'coastal':return ['A','B'].map((v,j)=>'<div class="device d'+j+'"><b></b><div class="msg">今天，想去哪裡？</div>'+img('six-'+v+'.webp')+'</div>').join('');
case 'markets':return '<div class="terminal"><div class="toolbar"><b>◈ &nbsp;MARKET</b><span>Overview</span><span>Watchlist</span></div><div class="metric">Market overview<br><strong>'+['28,406.52','13,516.20','5,602.31'][i]+'</strong> <span>'+['+ 2.46%','− 1.18%','+ 0.58%'][i]+'</span>'+linePlot(i)+'</div><div class="signals"><b>VOL</b>'+Array.from({length:52},(_,j)=>'<i style="height:'+(20+Math.abs(Math.cos(j*7)*Math.sin(j*2))*80)+'%"></i>').join('')+'</div></div>';
case 'road':return '<em>THE MOTOR COLLECTION</em><strong>'+['COUPÉ','SPORT UTILITY','TOURING'][i]+'</strong>'+car(i);
case 'citrus':return img('1080x1080.svg');
case 'ocean':return img('Board.webp');
case 'shop':return '<div class="sheet"><small>套餐促銷試算</small><strong>1,339 <small>組</small></strong><div class="cols">'+[36,64,52,80,71,95].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div></div><div class="yen">＄</div>';
case 'print':return '<div class="leaflet"><em>CAFÉ &nbsp; / &nbsp; MENU</em><h4>飲品與甜點</h4>'+['濃縮咖啡','拿鐵咖啡','抹茶歐蕾','香草布丁'].map((x,k)=>'<p>'+x+'<span>'+[90,130,145,110][k]+'</span></p>').join('')+'</div>';
case 'menu':return img('menu.svg');
case 'line':return img('line.webp');
case 'caption':return img('boat.webp')+'<strong>港邊散步</strong><div class="movie">'+icons('play')+'</div>';
case 'editorial':return '<em>LOOKBOOK</em><b>'+['Everyday','Leisure','Evening'][i]+'</b><svg viewBox="0 0 160 160" class="shirt"><path d="M52 19 72 12 84 12 102 19 125 26 147 70 126 80 115 64 118 136Q77 145 37 136L41 62 29 78 8 68 30 27Z" fill="'+['#a4b19d','#f7f2da','#302823'][i]+'" stroke="#5d5948"/><path d="M72 12 78 34 84 12M78 34V138M50 22 62 46 78 34 94 46 106 22M86 60h21v19l-9 6-12-6Z" fill="none" stroke="#686356"/>'+[46,62,78,94,110].map(y=>'<circle cx="74" cy="'+y+'" r="1.7" fill="white"/>').join('')+'</svg>';
case 'studio':return '<span class="sun"></span><span class="hills"></span><b>Still Light</b><em>LANDSCAPE &nbsp; COLLECTION</em>';
case 'flow':return '<div class="sheet"><small>WORKSPACE</small><h4>專案進度</h4>'+['需求確認','製作排程','交付檢查'].map((x,j)=>'<p>'+x+'<i style="width:'+(42-12*j)+'%"></i></p>').join('')+'</div>';
case 'sound':return img('speaker.webp');
case 'cell':return img('dark.svg');
case 'deliver':return '<div class="parcel"></div><b>分批配送</b><em>ORDER MANAGEMENT</em>';
case 'cue':return '<strong>字幕對軸</strong><span class="track">00:01,800</span><span class="track">00:02,000</span>';
case 'spring':return img('spring.webp')+'<b>春光入室</b><em>HAPPY NEW YEAR</em>';
case 'sale':return img('safe.webp')+'<div class="movie">'+icons('play')+'</div>';
case 'letter':return '<div class="envelope"></div><b>四封來信</b><em>THE LETTERS</em>';
case 'posters':if(i>3)return '<div style="background:'+['#11332f','#813f36','#1c4933'][i-4]+'"><em>CAFÉ　/　PROMOTION</em><b style="font-size:5cqw">'+['降價 21 元','差 9,800 元','需賣 1,339 組'][i-4]+'</b><span>'+['多賣兩成夠嗎？','92,000 − 82,200','追平原本的貢獻額'][i-4]+'</span></div>';return '<div style="background:'+themes[i]+'"><em>SEASONAL &nbsp; EDITION</em><b>'+label+'</b><span>'+['1.28 截止','手作・限定','14:00 — 17:00','每桌 90 分鐘','春暖時光','本週新品'][i]+'</span></div>';
case 'explainer':return '<div class="cup"></div><b>COFFEE<br>BREAK.</b>';
case 'seat':return '<div class="cal"><b>SEPTEMBER</b><div>'+Array.from({length:30},(_,j)=>'<span>'+(j+1)+'</span>').join('')+'</div></div>';
case 'game':return '<b>Night<br>Library</b><div class="books">'+[65,78,69,91,82].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>';
case 'volley':return '<b>MATCH<br>DAY</b><div class="ball"></div>';
case 'story':return '<div class="clapper"><i></i>STORYBOARD<br><span>TAKE &nbsp; / &nbsp; 03</span></div>';
}}
const cover=(id,i=0)=>'<div class="cover '+id+' variant'+i+'">'+face(id,i)+'</div>';
const screenArt={"cue":"subtitle","flow":"orders","shop":"pricing","game":"library","story":"film","seat":"seat","markets":"record","letter":"builder","editorial":"editorial","road":"road","studio":"studio","volley":"volley","deliver":"deliver"};
const feature=id=>id==='editorial'?'<div class="cover lookCover"><em>WARDROBE</em><b>Summer<br>Edition</b><img src="item6.webp" class="dress" alt=""><img src="item4.webp" class="bag" alt=""><img src="item7.webp" class="hat" alt=""></div>':screenArt[id]?'<div class="cover sheetShot shot-'+id+'">'+getArt('previews/'+screenArt[id]+'.webp')+'</div>':cover(id);
const actionCopy={cue:'開啟字幕校對室',flow:'匯入訂單',shop:'比較促銷價',game:'開始遊戲',story:'製作排片表',seat:'預約與扣點',markets:'檢查重複快訊',letter:'編輯並匯出遊戲',editorial:'搭配單品',road:'篩選與比較',studio:'挑選照片',volley:'編排隊伍',deliver:'核對分貨',affogato:'播放雙版本',coastal:'試按六格選單',line:'試按選單',caption:'字幕對照',menu:'原稿對照',print:'切換版型',ocean:'查看實機畫面',citrus:'比較尺寸',cell:'檢視識別',explainer:'播放短片',sound:'播放圖解',posters:'瀏覽系列',spring:'編輯賀詞',sale:'播放短片'};
function renderGallery(){
 const order=['shop','cue','editorial','affogato','ocean','coastal','road','seat','studio','flow','game','letter'];
 works.sort((a,b)=>(order.includes(a[0])?order.indexOf(a[0]):100)-(order.includes(b[0])?order.indexOf(b[0]):100));
 q('#filters').innerHTML=categories.map((name,k)=>'<button data-filter="'+k+'" aria-pressed="'+(!k)+'">'+name+'</button>').join('');
 installPortfolio();
 q('#serviceList').innerHTML=services.map(([name,desc],k)=>k?'<div class="service"><h3>'+name+'</h3><p>'+desc+'</p><button data-ask="'+k+'">洽詢報價</button></div>':'').join('');
 all('[data-filter]').forEach(btn=>btn.onclick=()=>{
 const cat=+btn.dataset.filter;
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
 all('.project').forEach(b=>b.hidden=!!cat&&+b.dataset.cat!==cat);
 q('#briefs').hidden=!!cat&&cat!==4;all('#gallery video').forEach(v=>v.pause());
 if(animate())gsap.fromTo('.project:not([hidden]) .live',{opacity:.4,y:6},{opacity:1,y:0,overwrite:true,duration:.28});
 });
}
let reference='';
function talk(i,title,kind,info){
 if(!title){const w=works.find(r=>r[0]===current);i=w[2];title=w[3];kind=w[4];info=w[5]}
 reference=title;
 return '<div class="about"><div class="kicker">'+kind+'</div><h2 id="modalTitle">'+title+'</h2><p>'+info+'</p><button class="solid" data-ask="'+i+'">'+icons('conversation')+'洽詢類似專案</button><small>依專案內容與交付規格報價</small></div>'
}
function project(w){
 let [id,c,num,title,kind,info,mode,items]=w;
 panel.innerHTML='<div class="visual case"><div id="screen"></div><div class="versions">'+(items||[]).map((x,i)=>'<button aria-pressed="'+(i===0)+'">'+(Array.isArray(x)?x[0]:x)+'</button>').join('')+'</div></div>'+talk(num,title,kind,info);
 const screen=q('#screen'),btns=all('.versions button');
 function display(i){
 clean();clean=()=>{};btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const label=items?.[i],hero=()=>cover(id,i),settings=(content)=>screen.innerHTML='<div class="settings">'+content+'</div>',result='<output aria-live="polite" id="result"></output>',input=(name,value,k=0)=>'<label>'+name+'<input type="number" min="0" max="999999" step="1" value="'+value+'" id="val'+k+'"></label>';
 function update(fn){const fields=all('#screen input');const f=()=>{q('#result').textContent=fields.some(x=>!x.value||!x.checkValidity())?'請填入有效的非負整數。':fn(...fields.map(x=>Number(x.value)))};fields.forEach(x=>x.oninput=f);f()}
 switch(mode){
 case 'film':screen.innerHTML='<video controls muted playsinline preload="metadata" src="'+label[1]+'.mp4#t=0.01" aria-label="'+title+' '+label[0]+'"></video>';const v=q('#modal video');clean=()=>v.pause();if(!motion.matches)v.play().catch(()=>{});break;
 case 'image':screen.innerHTML='<div class="picture '+(id==='cell'?'logoStudy v'+i:'')+'"><img src="'+label[1]+'" alt="'+title+' '+label[0]+'"></div>';break;
 case 'six':{screen.innerHTML='<div class="pad">'+getArt('six-'+'ABC'[i]+'.webp')+['查看菜單','團體訂位','預點須知','營業資訊','交通導航','聯絡我們'].map(x=>'<button aria-label="'+x+'"></button>').join('')+'</div><p class="feedback" aria-live="polite"></p>';const btns=all('.pad button');btns.forEach((b,j)=>b.onclick=()=>{btns.forEach(k=>k.setAttribute('aria-pressed',String(b===k)));q('.feedback').textContent=['提供主餐、甜點與飲品，點入可查看完整菜單。','請留下預計到店的日期、時段與用餐人數。','多人餐點可先確認品項，再約定供餐時間。','今日供餐時間為 11:00 至 19:00。','點選後會開啟門市地圖與導航。','請在對話中留下問題，方便店家回覆。'][j]});btns[0].click();break}
 case 'market':case 'road':case 'studio':case 'editorial':case 'posters':screen.innerHTML=hero()+'<p class="feedback">'+({market:['同步比較走勢與成交量','切換技術指標與區間圖','標記事件時間，方便回看波動'],road:['兩門四座　／　汽油動力','五門七座　／　油電混合','五門五座　／　純電動力'],studio:['晨光・山脊','午後・丘陵','暮色・薄霧'],editorial:['鼠尾草綠襯衫 × 直筒西裝褲','米白罩衫 × 水洗牛仔褲','黑色緞面上衣 × 同色長裙'],posters:items})[mode][i]+'</p>';break;
 case 'print':{const food=[['濃縮咖啡','Espresso',90],['西西里咖啡','Lemon Coffee',125],['拿鐵咖啡','Café Latte',130],['抹茶歐蕾','Matcha Latte',145],['香草布丁','Vanilla Pudding',110],['檸檬塔','Lemon Tart',140]];
 screen.innerHTML='<div class="dinner v'+i+'"><small>CAFÉ　/　'+['MENU','ORDER','DINNER'][i]+'</small><h3>'+['飲品與甜點','點餐單','晚間甜點'][i]+'</h3>'+food.map(([z,e,n])=>'<p><span>'+(i===1?'□　':'')+z+(i===1?'':'<small>'+e+'</small>')+'</span>'+n+'</p>').join('')+'</div>';break}
 case 'volley':{let n=[2,3,6][i];settings('<h3>'+label+'</h3>'+input('報名人數',9)+result);update(x=>'A 隊 '+Math.min(n,Math.ceil(x/2))+' 人　B 隊 '+Math.min(n,Math.floor(x/2))+' 人　候補 '+Math.max(x-2*n,0)+' 人');break}
 case 'spring':settings('<div class="greet"><img src="spring.webp" alt="金色日輪與新春住宅"><b>春光入室</b></div><label>賀卡標題<input maxlength="6" type="text" value="春光入室"></label>');q('.settings input').oninput=e=>q('.greet b').textContent=e.target.value;break;
 case 'letter':{const options=['菜單編排','字幕校對','預約系統','促銷試算'],ans=[2,0,3,1][i];settings('<h3>'+label+'</h3><p>'+['我們的體驗課有兩位客人同時選到最後一個名額，該怎麼避免？','我們有四十種飲料，希望外國旅客也看得懂品名和甜度。','套餐折價後，需要多賣多少份，才能和原來一樣？','短片裡的地名辨識錯了，第二句也太早出現。'][i]+'</p><div id="letters">'+options.map(s=>'<button>'+s+'</button>').join('')+'</div>'+result);all('#letters button').forEach((b,k)=>b.onclick=()=>{q('#result').textContent=k===ans?'答對了，這就是來信者需要的服務。':'再試一次，找找看來信中最需要解決的問題。'});break}

 }}
 btns.forEach((b,i)=>b.onclick=()=>display(i));display(0)
}
function reel(){
 panel.innerHTML='<h2 id="modalTitle" hidden>ET.工作坊 18 秒作品短片</h2><video src="reel.mp4" controls playsinline preload="metadata" muted aria-label="ET.工作坊 18 秒作品短片"></video>';
 const v=q('#modal video');v.play().catch(()=>{});clean=()=>v.pause()
}
const draft={day:'',message:''};
function form(i){
 if(!services[i])i=0;
 const ref=reference;
 panel.innerHTML='<div class="contact"><h2 id="modalTitle">洽詢合作</h2><p>留下需求，再選擇開啟郵件或複製到 Instagram。訊息由你確認後送出。</p>'+(ref?'<p class="ref">參考作品　'+ref+'</p>':'')+'<label>服務項目<select id="kind">'+services.map(([name],k)=>'<option value="'+k+'">'+name+'</option>').join('')+'</select></label><label>希望完成日期（選填）<input type="date" id="when"></label><label>專案需求（選填）<textarea id="need" maxlength="600" rows="3" placeholder="想做什麼、預計用在哪裡、手邊有哪些素材？"></textarea></label><button class="solid" id="send">'+icons('copy')+'複製詢問訊息</button><div class="channel"><a id="byMail" href="mailto:carterchiangqw@gmail.com">開啟郵件草稿</a><a href="https://www.instagram.com/182._.yiting/" target="_blank" rel="noopener">Instagram 私訊</a></div><output aria-live="polite"></output><textarea id="backup" aria-label="詢問訊息" rows="5" readonly hidden></textarea></div>';
 const sel=q('#kind'),day=q('#when'),need=q('#need'),out=q('.contact output'),backup=q('#backup');
 sel.value=String(i);day.value=draft.day;need.value=draft.message;
 let dt=new Date();dt.setMinutes(dt.getMinutes()-dt.getTimezoneOffset());day.min=dt.toISOString().slice(0,10);
 sel.onchange=day.oninput=need.oninput=()=>{draft.day=day.value;draft.message=need.value;out.textContent='';backup.hidden=true};
 function letterText(){
 const text='ET.工作坊您好，我想洽詢「'+services[sel.selectedIndex][0]+'」。'+(ref?'\n參考作品　'+ref:'')+(day.value?'\n希望完成日期　'+day.value:'')+(need.value.trim()?'\n需求　'+need.value.trim():'')+'\n想請您評估報價、時程和需要準備的資料，謝謝！';
 return text}
 q('#byMail').onclick=e=>{if(!day.reportValidity()){e.preventDefault();return}e.currentTarget.href='mailto:carterchiangqw@gmail.com?subject='+encodeURIComponent('專案洽詢｜'+services[+sel.value][0])+'&body='+encodeURIComponent(letterText())};
 q('#send').onclick=async()=>{if(!day.reportValidity())return;const text=letterText();backup.value=text;try{await navigator.clipboard.writeText(text);out.textContent='已複製。請回到原本的對話貼上並送出。'}catch{backup.hidden=false;out.textContent='請選取下方文字複製，再貼回原本的對話。';backup.focus();backup.select()}}
}
syncNav();
const choices={directory,menu:menuDemo,line:lineDemo,caption:subDemo,reel,ask:form};
works.filter(w=>w[6]).forEach(w=>choices[w[0]]=()=>project(w));
briefs.forEach((_,i)=>choices['brief-'+(i+1)]=()=>showBrief(i));
for(const [id,list] of Object.entries(embedWorks)){const w=works.find(x=>x[0]===id);choices[id]=()=>embedApp(w[3],w[2],list)}
if(typeof addExperiences==='function')addExperiences(choices);

if(q('.intro')&&window.gsap)gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.from('.intro>*',{opacity:.2,y:12,duration:.64,stagger:.06,ease:'power3.out'});


});
motion.addEventListener('change',()=>{subMotion?.kill();all('.visual img').forEach(img=>img.style.transform='')});
function show(view,i=0){
 if(!Object.hasOwn(choices,view))return;
 if(!modal.open)sourceFocus=document.activeElement;
 clean();clean=()=>{};modal.classList.remove('wide');modal.dataset.view=current=view;all("#gallery video").forEach(v=>v.pause());choices[view](i);enterMainTool(view);
 if(!modal.open)modal.showModal();modal.scrollTop=0;q('#dismiss').focus({preventScroll:true});
 if(animate())gsap.fromTo(panel,{y:10,opacity:.75},{y:0,opacity:1,duration:.32,overwrite:true});
}
function hide(){
 if(!modal.open)return;clean();clean=()=>{};modal.close();panel.replaceChildren();current='';reference='';if(sourceFocus?.isConnected)sourceFocus.focus({preventScroll:true})
}
function go(view,i){if(!current){history.pushState({fromStudio:true,choice:i,returnHash:location.hash},'','#'+view)}else{history.replaceState({...history.state,choice:i,enteredFrame:history.state?.enteredFrame||!!q('#sandbox')},'','#'+view)}show(view,i)}
function closeView(){const prev=history.state?.returnHash||'';if(history.state?.fromStudio&&!history.state.enteredFrame&&!q('#sandbox')&&current!=='letter'){history.back();return}history.replaceState(null,'',location.pathname+location.search+prev);hide()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-demo],[data-ask]');if(b)go(b.dataset.demo||'ask',Number(b.dataset.ask||0))});
q('#dismiss').onclick=closeView;modal.addEventListener('cancel',e=>{e.preventDefault();closeView()});modal.addEventListener('click',e=>{if(e.target===modal)closeView()});
function route(){const n=location.hash.slice(1);if(Object.hasOwn(choices,n)){if(n!==current)show(n,history.state?.choice||0)}else hide()}
window.addEventListener('hashchange',route);
