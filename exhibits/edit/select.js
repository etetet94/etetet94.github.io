'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const btn=(act,id,label,style='',more='')=>'<button type="button" data-act="'+act+'" data-id="'+id+'" class="'+style+'" '+more+'>'+label+'</button>';
const pressed=(v)=>'aria-pressed="'+!!v+'"';
const groups=['圓領','半高領'],colors=['白','淺灰','冷灰','深灰','黑','淺咖','深咖','紅','淺藍','深藍'],hex=['#f8f6ef','#d2d0ce','#9ca5b0','#545352','#191918','#bea184','#58382e','#9d2432','#adcee8','#212d47'];
const dot=c=>'<span class="dot" style="--c:'+hex[c]+'"></span>';
const looks=[
 ['look4.svg','Dark Brown','深咖 × 黑短褲',16,'半高領配短褲，白襪從黑靴上方露出一截。',38],
 ['side.svg','Soft White','白色 × 短牛仔',0,'圓領配銀鍊，上衣側邊的抓皺落在褲頭附近。',40],
 ['look5.svg','Berry Red','紅色 × 黑短裙',17,'棒球帽呼應上衣，黑裙和長靴把紅色襯得更亮。',36],
 ['look2.svg','All Black','黑色 × 落地褲',14,'短上衣配寬長褲，把視線留在腰線和項鍊。',31],
 ['look3.svg','White Detail','白色 × 寬牛仔',10,'近看半高領和側邊的皺摺，搭配抽繩牛仔褲。',27]];
const stories=[
 ['park.svg','湖邊的白色疊穿','薄外套和蕾絲背心用不同紋理疊出層次，搭配刷色牛仔裙。'],
 ['grey.svg','深灰配銀飾','一條貼近領口，一條落在胸前。素色短袖也能搭出兩層線條。'],
 ['self.svg','白上衣與短牛仔','短版長袖接著低腰牛仔短褲，留一條細長項鍊當重點。'],
 ['eye.svg','臥蠶怎麼畫？','用細緻的光澤點在眼下。'],
 ['camera.svg','隨手帶的自拍棒','把拍攝配件收進外出的小包。']];
const shopURL='#bag',hub='#select';
const seed={main:0,paused:false,hidden:[],off:[],intro:'本期・圓領、半高領，十色可選。'};
function read(k,d){try{return JSON.parse(localStorage.getItem('EDITselect.'+k))??d}catch{return d}}
function write(k,x){try{localStorage.setItem('EDITselect.'+k,JSON.stringify(x));return true}catch{notify('無法儲存，請確認瀏覽器允許網站資料');return false}}
const dlg=$('#overlay'),panel=$('#panel');
let cfg=read('config',seed),bag=read('bag',{}),saved=read('saved',[]),current=cfg.main,variant=looks[current][3],qty=1,compareIds=[],dailyPage=0,timer;
const active=()=>looks.map((_,i)=>i).filter(i=>!cfg.hidden.includes(i)), available=v=>!cfg.off.includes(v), ids=()=>Object.keys(bag).map(Number), total=()=>Object.values(bag).reduce((a,b)=>a+b,0);
const label=(v,orig=false)=>(v>=10&&orig?'高領':groups[+(v>=10)])+' · '+colors[v%10];
const unavailable=()=>ids().some(v=>!available(v));
const image=(i)=>'<img draggable="false" src="'+looks[i][0]+'" alt="'+looks[i][2]+'實穿" style="--y:'+looks[i][5]+'%">';
const link=(url,t,cls='outline')=>'<a class="'+cls+'" target="_blank" rel="noopener" href="'+url+'">'+t+'</a>';
function notify(t){const target=$('#toast');(dlg.open?dlg:document.body).append(target);target.textContent=t;clearTimeout(timer);timer=setTimeout(()=>target.textContent='',2400)}
function openPanel(title,content,wide=false){$('#title').textContent=title;panel.innerHTML=content;dlg.className=wide?'wide':'';if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function close(){if(dlg.open)dlg.close()}
function jump(){close();if(location.hash!=='#select')location.hash='select';$('#select').scrollIntoView()}
dlg.addEventListener('close',()=>{if(['#bag','#admin'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)});
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
function lineArt(tall){return '<svg viewBox="0 0 68 48" aria-hidden="true"><g stroke="#161715" stroke-width="1.45" fill="white"><path d="M5 43 7 20Q7 16 13 14L23 10Q34 8 45 10L56 14Q61 16 61 20L63 43M14 43 13 32Q14 25 9 17M54 43 55 32Q54 25 59 17"/>'+(tall?'<path d="M23 12 24 3Q34 1 44 3L45 12Q34 18 23 12Z"/><path fill="none" d="M24 5Q34 8 44 5M23 14Q34 20 45 14"/>':'<path d="M21 11Q34 6 47 11Q44 28 34 27Q24 28 21 11Z"/><path d="M24 10Q34 15 44 10Q42 24 34 24Q26 24 24 10Z"/>')+'<path d="M14 39q4 -1 8 1M54 39q-4 -1 -8 1"/></g></svg>'}
function step(n,id){return '<div class="step">'+btn('less',id,icon('minus'),'','aria-label="減少件數" '+(n===1?'disabled':''))+'<span>'+n+'</span>'+btn('more',id,icon('plus'),'','aria-label="增加件數" '+(n>=99?'disabled':''))+'</div>'}
function count(){$('#total').textContent=total();$('[data-act=save]').setAttribute('aria-pressed',saved.includes(current))}
function picture(){
 const l=looks[current];$('#shot').innerHTML=image(current);$('#photoInfo').innerHTML='<h2>'+l[1]+'</h2><p>'+l[2]+'</p>';
 $('#film').innerHTML=active().map(i=>btn('look',i,image(i),'',pressed(i===current)+' aria-label="看'+looks[i][2]+'"')).join('');
 $$('[data-act=compare]').forEach(e=>e.hidden=active().length<2);count()
}
function controls(){
 const n=+(variant>=10), c=variant%10;
 $('#lead').textContent=cfg.paused?'本期已收單。可先記下喜歡的搭配，等下一團再確認。':cfg.intro;
 $('#neck').innerHTML=groups.map((g,i)=>btn('neck',i,lineArt(i)+'<span>'+g+'<small>'+['Crew neck','Mock neck'][i]+'</small></span>','',pressed(i===n)+' aria-label="'+g+'"')).join('');
 $('#tone').textContent=colors[c];
 $('#tones').innerHTML=colors.map((s,i)=>btn('tone',i,dot(i),available(n*10+i)?'':'off',pressed(i===c)+' title="'+s+'" aria-label="'+s+(available(n*10+i)?'':'，暫停提供')+'"')).join('');
 $('#swatch').innerHTML=dot(c);$('#selection').textContent=label(variant);$('#qty').innerHTML=step(qty,-1);
 $('#add').disabled=!available(variant);$('#add').innerHTML=icon('plus')+(available(variant)?'加入清單':'此規格已停');
 $('#shoplink').href=cfg.paused||!available(variant)?hub:shopURL;$('#shoplink').textContent=cfg.paused?'回到本期選品':!available(variant)?'看其他開團':'檢視選款清單';
 $('#notice').textContent=!available(variant)?'這個組合暫停提供，請改選其他顏色或領型。':cfg.paused?'清單保留在這台裝置，不會送出訂單。':(variant===looks[current][3]?'實穿搭配為近似色參考。':'目前只更改選款，實穿照保留原色。')+'價格與庫存以賣場為準。';
}
function show(i){current=i;variant=looks[i][3];qty=1;picture();controls()}
function turn(d){let a=active();show(a[(a.indexOf(current)+d+a.length)%a.length])}
let start,block=0;
$('#stage').addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]});
$('#stage').addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0];if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.clientY-start[1])){turn(dx<0?1:-1);block=Date.now()+260}start=null});
$('#shot').onclick=()=>{if(Date.now()>block)zoom()};
function zoom(){openPanel(looks[current][2],'<img class="zoom" data-act="large" src="'+looks[current][0]+'" alt="點選切換原圖大小"><div class="controls">'+btn('prev',0,icon('left'),'','aria-label="上一張"')+'<span>'+looks[current][1]+'</span>'+btn('next',0,icon('right'),'','aria-label="下一張"')+'</div>',true)}
function compare(reset){
 if(reset)compareIds=[current,active().find(i=>i!==current&&Math.floor(looks[i][3]/10)!==Math.floor(looks[current][3]/10))??active().find(i=>i!==current)];
 if(compareIds[1]==null)return;
 openPanel('實穿對照','<div class="pair">'+compareIds.map((i,j)=>'<figure>'+image(i)+'<select aria-label="'+(j?'右':'左')+'側實穿" data-side="'+j+'">'+active().map(k=>'<option value="'+k+'" '+(k===i?'selected':'')+'>'+looks[k][2]+'</option>').join('')+'</select><p>'+looks[i][4]+'</p>'+btn('pick',i,'選'+label(looks[i][3]),'outline')+'</figure>').join('')+'</div><small>依實穿照片搭配相近色，領型及顏色請以原賣場為準。</small>',true);
 $$('[data-side]').forEach(s=>s.onchange=()=>{let i=+s.dataset.side;if(+s.value===compareIds[1-i])compareIds.reverse();else compareIds[i]=+s.value;compare(false);$('[data-side="'+i+'"]').focus({preventScroll:true})})
}
function matrix(edit=false){
 return '<div class="matrix"><strong>顏色</strong><strong>圓領</strong><strong>半高領</strong>'+colors.map((c,i)=>'<div class="order">'+dot(i)+c+'</div>'+[i,i+10].map(v=>edit?'<button type="button" data-v="'+v+'" aria-label="'+label(v)+'" '+pressed(available(v))+'>'+(available(v)?'提供':'暫停')+'</button>':btn('variant',v,!available(v)?'暫停':(v===variant?icon('check')+'已選':bag[v]?bag[v]+' 件':'選擇'),'',pressed(v===variant)+' aria-label="'+label(v)+'" '+(available(v)?'':'disabled'))).join('')).join('')+'</div>'
}
function saveBag(next){if(!write('bag',next))return false;bag=next;count();return true}
$('#shoplink').onclick=e=>{if(e.currentTarget.getAttribute('href')==='#bag'){e.preventDefault();bagView()}}
function bagView(tab=0){
 const pins=saved.filter(i=>active().includes(i));let body=btn('bag',0,'選款清單 ('+total()+')','',pressed(!tab))+btn('pins',1,'實穿收藏 ('+pins.length+')','',pressed(tab));
 body='<div class="subnav">'+body+'</div>';
 if(tab)body+=pins.length?pins.map(i=>'<div class="line">'+btn('pick',i,image(i)+'<span>'+looks[i][2]+'<small>看這套搭配</small></span>','order')+btn('unpin',i,icon('x'),'icon','aria-label="取消收藏'+looks[i][2]+'"')+'</div>').join(''):'<div class="empty"><h3>還沒收藏實穿照</h3><p>點商品名稱旁的書籤，留下喜歡的搭配。</p>'+btn('close',0,'回去挑選','outline')+'</div>';
 else if(!ids().length)body+='<div class="empty"><h3>想帶哪幾色？</h3><p>選領型和顏色後按「加入清單」，可以一次整理不同款式。</p>'+btn('close',0,'開始選款','black')+'</div>';
 else{
 body+=ids().map(v=>'<div class="line"><div class="order">'+dot(v%10)+'<div>'+label(v)+'<small class="'+(available(v)?'':'warn')+'">'+(available(v)?(v>=10?'賣場標示高領':'圓領款'):'暫停提供')+'</small></div></div>'+step(bag[v],v)+btn('remove',v,icon('x'),'icon','aria-label="移除'+label(v)+'"')+'</div>').join('');
 body+='<div class="panel-actions">'+(unavailable()?'<p class="warn">清單中有暫停提供的規格，請移除後再前往賣場。</p>':'')+btn('copy',0,'複製清單，依賣場規格命名','black')+(cfg.paused?link(hub,'已收單，查看下次開團'):unavailable()?'':btn('matrix',0,'查看選款','outline'))+'<small>清單只記在本機。賣場不會自動帶入，請對照清單重新選款。</small>'+btn('close',0,'繼續選款','text')+'</div>';
 }
 const scroll=dlg.open&&$('#title').textContent==='我的選品'?dlg.scrollTop:0;openPanel('我的選品',body);dlg.scrollTop=scroll
}
async function copyText(t){try{await navigator.clipboard.writeText(t);notify('已複製')}catch{openPanel('請長按複製','<textarea readonly class="fallback">'+esc(t)+'</textarea>');$('.fallback').select()}}
function editor(){
 openPanel('開團管理試用','<form id="editor" class="edit"><p class="copy">這裡只控制本機試作。設定不會改動正式賣場或其他訪客的頁面。</p><label>主打實穿<select name="main">'+looks.map((l,i)=>'<option value="'+i+'" '+(cfg.main===i?'selected':'')+'>'+l[2]+'</option>').join('')+'</select></label><details><summary>顯示實穿圖</summary>'+looks.map((l,i)=>'<label><input type="checkbox" name="photo" value="'+i+'" '+(active().includes(i)?'checked':'')+'> '+l[2]+'</label>').join('')+'</details><label>開團短文<textarea name="intro" maxlength="100" rows="2" required>'+esc(cfg.intro)+'</textarea></label><label><input type="checkbox" name="paused" '+(cfg.paused?'checked':'')+'> 已收單，關閉正式賣場入口</label><p>點格子切換本期提供的款式。</p>'+matrix(true)+'<p class="warn" role="alert"></p><div class="bottom"><button class="black" type="submit">套用並查看前台</button>'+btn('announce',0,'複製本期開團文案','text')+'</div></form>');
 const form=$('#editor'); for(const b of $$('[data-v]'))b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=v?'提供':'暫停'};
 form.onsubmit=e=>{e.preventDefault();const next=editing();if(!next||!write('config',next))return;cfg=next;show(cfg.main);jump();notify('已套用至本機前台')};
}
function editing(){
 const f=new FormData($('#editor')),main=+f.get('main'),hidden=looks.map((_,i)=>i).filter(i=>!f.getAll('photo').includes(String(i))),intro=f.get('intro').trim(),off=$$('[data-v][aria-pressed=false]').map(b=>+b.dataset.v),paused=f.has('paused');
 const err=hidden.includes(main)||hidden.length>3?'請顯示主打照，並保留至少兩套實穿供比較。':!intro?'請填開團短文。':off.length===20&&!paused?'全部款式暫停時，請勾選已收單。':'';
 $('#editor .warn').textContent=err;if(err){$('#editor .warn').scrollIntoView({block:'center'});return}
 return {main,hidden,intro,off,paused}
}
function storiesView(i){
 dailyPage=i;$('#sections').innerHTML=['穿搭','彩妝與小物'].map((t,j)=>btn('storytab',j,t,'',pressed(i===j))).join('');
 $('#stories').innerHTML=stories.map(([file,t,d],j)=>((j>=3)!==!!i)?'':'<article>'+btn('story',j,'<img src="'+file+'" alt="'+t+'" loading="lazy">')+'<div><h3>'+t+'</h3><p>'+d+'</p>'+link(file,i?'查看圖片':'放大圖片','text')+'</div></article>').join('')
}
function menu(on){$('#nav').classList.toggle('show',on);$('#hamb').setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(b?.dataset.act!=='menu')menu(false);if(!b||b.disabled)return;
 const a=b.dataset.act,i=Number(b.dataset.id);let back=false;
 switch(a){
 case 'menu':menu(!$('#nav').classList.contains('show'));break;
 case 'look':if(Date.now()>block)show(i);back=true;break;
 case 'compare':compare(true);break;
 case 'pick':show(i);jump();break;
 case 'zoom':zoom();break;
 case 'large':b.classList.toggle('big');break;
 case 'prev':case 'next':turn(a==='prev'?-1:1);zoom();back=true;break;
 case 'close':close();break;
 case 'matrix':openPanel('兩種領型・十色','<p>選一個組合帶回選款頁。數字是已加入清單的件數。</p>'+matrix());break;
 case 'variant':variant=i;qty=1;close();controls();break;
 case 'tone':case 'neck':variant=a==='tone'?10*Math.floor(variant/10)+i:i*10+variant%10;controls();back=true;break;
 case 'less':case 'more':{const d=a==='less'?-1:1;if(i===-1){qty+=d;controls()}else if(saveBag({...bag,[i]:bag[i]+d}))bagView();back=true;break}
 case 'add':{const n=(bag[variant]||0)+qty;if(n>99){notify('同款最多記錄 99 件');break}if(available(variant)&&saveBag({...bag,[variant]:n})){qty=1;controls();bagView()}break}
 case 'remove':{const next={...bag};delete next[i];if(saveBag(next))bagView();break}
 case 'bag':bagView();break;
 case 'pins':bagView(1);break;
 case 'save':case 'unpin':{let k=a==='save'?current:i;const next=saved.includes(k)?saved.filter(j=>j!==k):[...saved,k];if(write('saved',next)){saved=next;count();if(dlg.open)bagView(1);else notify(saved.includes(k)?'已存入選款清單的實穿收藏':'已取消收藏')}break}
 case 'copy':copyText('衣間｜側抓皺長袖上衣\n'+ids().map(v=>label(v,true)+' × '+bag[v]+(available(v)?'':'（暫停提供）')).join('\n')+'\n合計 '+total()+' 件\n'+new URL(hub,location.href).href);break;
 case 'announce':{const f=editing();if(f)copyText(f.paused?'側抓皺長袖上衣本期已收單，下次團購請看 '+new URL(hub,location.href).href:'側抓皺長袖上衣\n'+f.intro+'\n'+groups.map((s,n)=>s+'款｜'+(colors.filter((c,k)=>!f.off.includes(n*10+k)).join('、')||'本期暫停')).join('\n')+'\n查看本期選品 '+new URL(hub,location.href).href);break}
 case 'storytab':storiesView(i);back=true;break;
 case 'story':{const [file,t,p]=stories[i];openPanel(t,'<div class="story"><img src="'+file+'" alt="'+t+'"><p>'+p+'</p>'+link(file,'查看大圖')+'</div>');break}
 }
 if(back)(dlg.open?dlg:document).querySelector('[data-act="'+a+'"][data-id="'+i+'"]')?.focus({preventScroll:true})
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function route(){if(location.hash==='#bag')bagView();else if(location.hash==='#admin')editor();else if($('#editor'))close()}
window.addEventListener('hashchange',route);show(current);storiesView(0);route();
