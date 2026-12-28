// Apex / rides & track sessions. This trial writes only to this browser.
(() => {
  'use strict';
  const key = 'racer.paddock.calendar.v1';
  const esc = value => window.Pit.escape(value);
  const icon = (...args) => window.Pit.icon(...args);
  const toast = msg => window.Pit.toast(msg);
  const pad = n => String(n).padStart(2, '0');
  const zone = 8*60*60*1000;
  const tw = () => new Date(Date.now()+zone);
  const day = n => new Date(tw().getTime()+n*86400000).toISOString().slice(0,10);
  const sat = n => day(6-tw().getUTCDay()+7*n);
  const types = {track:'賽道日',ride:'車友約騎'};
  const ended = e => Date.parse(e.date+'T'+e.start+':00+08:00') <= Date.now();
  const week = e => '週'+'日一二三四五六'[new Date(e.date+'T12:00+08:00').getUTCDay()];
  const labels = {track:['初體驗組','自由練習組'],ride:['輕鬆組','一般組']};
  const checks = {
    track:['確認分組與場次','核對主辦方裝備規定','確認報到文件','安排車輛運送與停放','記下賽前簡報時間'],
    ride:['確認集合點與路線','留意天氣與行程異動','確認休息點與補給','記下領隊與集合暗號']
  };
  const seed = (id,type,date,title,start,end,place,agenda,notes,caps,load) => ({
    id,type,date,title,start,end,place,agenda,notes,live:true,open:true,ticks:[],
    groups:labels[type].map((name,i)=>({name,cap:caps[i]})),
    entries:load.flatMap((count,i)=>Array.from({length:count},(_,j)=>({
      id:'demo'+i+'-'+j,group:i,name:'Rider '+pad(i*10+j+1),bike:['RS 660','R4','R7','CBR650R'][j%4],demo:true
    })))
  });
  function examples(){
    return [
      seed('apex','track',sat(1),'賽道分組練習日','08:00','16:30','賽道維修區入口',
        '08:00 報到與車檢\n08:45 車手簡報\n09:30 分組下場\n12:00 午休\n13:30 下午場\n16:30 收車',
        '第一次下場可以選初體驗組，想練習熟悉的路線可以選自由練習組。此為分組示範，實際分組與入場資格由主辦單位確認。',[8,12],[5,7]),
      seed('coast','ride',sat(2),'海岸晨騎與人車外拍','06:30','10:30','濱海停車場',
        '06:30 集合點名\n07:00 分組出發\n08:15 海邊休息與拍攝\n09:30 車友早餐\n10:30 原地解散',
        '想沿途停下來拍照，選輕鬆組。想直接到休息點會合，選一般組。兩組最後一起吃早餐。',[6,6],[4,6])
    ]
  }
  let state;
  function read(){
    try { const data=JSON.parse(localStorage.getItem(key)); if(Array.isArray(data)) state=data; } catch {}
    if (!state) { state=examples(); try{localStorage.setItem(key,JSON.stringify(state))}catch{} }
    return state;
  }
  function save(event){
    const next=read().filter(r=>r.id!==event.id).concat(event);
    try{localStorage.setItem(key,JSON.stringify(next));state=next;return true}
    catch{toast('瀏覽器無法儲存，請檢查裝置空間或網站資料權限');return false}
  }
  const all=()=>read().slice().sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
  const get=id=>read().find(r=>r.id===id);
  const groupEntries=(e,i)=>e.entries.filter(r=>r.group===i);
  const free=(e,i)=>Math.max(0,e.groups[i].cap-groupEntries(e,i).length);
  const seats=e=>e.groups.reduce((sum,g,i)=>sum+free(e,i),0);
  const status=e=>!e.live?'已下架':ended(e)?'已出發':!e.open?'已截止':seats(e)?'剩 '+seats(e)+' 席':'候補中';
  const count=e=>e.groups.reduce((a,g)=>a+g.cap,0);
  const rank=(e,r)=>groupEntries(e,r.group).findIndex(x=>x.id===r.id)+1-e.groups[r.group].cap;
  const position=(e,r)=>rank(e,r)>0?'候補 '+rank(e,r):'正取';
  const btn=(cmd,text,x='',cls='')=>`<button type="button" class="ev-btn ${cls}" data-ev="${cmd}" data-key="${x}">${text}</button>`;
  const label=(txt,s)=>`<label>${txt}${s}</label>`;
  const field=(name,value='',attrs='')=>`<input name="${name}" value="${esc(String(value))}" required ${attrs}>`;
  const linkAll=()=>`<a class="ev-link" href="#events">查看全部 ${icon('arrow',18)}</a>`;
  function dateBlock(e) {
    return `<time class="ev-date" datetime="${e.date}">${e.date.slice(5,7)}<span>/</span>${e.date.slice(8)}</time>`;
  }
  function moveMonth(month,step){
    const d=new Date(month+'-01T00:00:00Z');
    d.setUTCMonth(d.getUTCMonth()+step);
    return d.getUTCFullYear()>9999||d.getUTCFullYear()<1 ? month : d.toISOString().slice(0,7);
  }
  function monthGrid(month,selected,events){
    const [year,mm]=month.split('-');
    const start=new Date(month+'-01T00:00:00Z'),offset=start.getUTCDay();
    start.setUTCMonth(start.getUTCMonth()+1,0);
    const cells=Array.from({length:start.getUTCDate()},(_,i)=>{
      const date=month+'-'+pad(i+1);
      const n=events.filter(e=>e.date===date).length;
      const current=date===day(0)?' aria-current="date"':'';
      return n?`<button type="button" data-ev="date" data-key="${date}"${current} aria-pressed="${date===selected}" aria-label="${mm} 月 ${i+1} 日，${n} 場">${i+1}${n>1?`<sup>${n}</sup>`:''}</button>`:`<span${current}>${i+1}</span>`;
    });
    return `<section class="ev-cal" aria-label="活動月曆">
      <div class="ev-cal-nav">
        <button type="button" aria-label="上個月" data-ev="month" data-key="-1">${icon('chevron')}</button>
        <strong aria-live="polite">${year} <i>/</i> ${mm}</strong>
        <button type="button" aria-label="下個月" data-ev="month" data-key="1">${icon('chevron')}</button>
      </div>
      <div class="ev-grid">${[...'日一二三四五六'].map(w=>'<small>'+w+'</small>').join('')}${'<span></span>'.repeat(offset)}${cells.join('')}</div>
      <div class="ev-cal-foot"><small>點選有標記的日期</small>${btn('all-days','看整月','','ev-link')}</div>
    </section>`;
  }
  function list(root,home,filter,cal){
    const events=all().filter(e=>e.live&&(filter==='all'||filter===e.type));
    let rows=events.filter(e=>!ended(e)).concat(home?[]:events.filter(ended).reverse());
    let left='',bar='';
    if(home)rows=rows.slice(0,3);
    else if(cal.open){
      cal.month ||= (rows[0]?.date||day(0)).slice(0,7);
      const monthRows=events.filter(e=>e.date.startsWith(cal.month));
      rows=monthRows.filter(e=>!cal.selected||e.date===cal.selected);
      left=monthGrid(cal.month,cal.selected,monthRows);
      const title=(cal.selected||cal.month).split('-').map(Number);
      bar=`<div class="ev-cal-summary" aria-live="polite"><h2>${title[1]} 月${title[2]?' '+title[2]+' 日':''}活動</h2><small>${rows.length} 場 · 台灣時間</small></div>`;
    }
    const tag=home?'h2':'h1';
    root.innerHTML=`<div class="ev-heading"><div><${tag}>約騎與賽道日</${tag}><span class="ev-code">RIDE CALENDAR</span></div>
      ${home?linkAll():`<div class="ev-tabs">${Object.entries({all:'全部',...types}).map(([k,v])=>`<button type="button" aria-pressed="${k===filter}" data-ev="filter" data-key="${k}">${v}</button>`).join('')}
      <button type="button" data-ev="calendar" data-key="" aria-expanded="${cal.open}">${icon('calendar',17)} ${cal.open?'切換列表':'展開月曆'}</button></div>`}</div>
      ${left?'<div class="ev-planner">'+left+'<div>'+bar:''}
      <div class="ev-rows">${rows.map(e=>`<a class="ev-row" href="#events/${e.id}">
      ${dateBlock(e)}<div class="ev-time">${week(e)} <br>${e.start}</div>
      <div class="ev-title"><span>${types[e.type]} · 示範</span><strong>${esc(e.title)}</strong></div>
      <span class="ev-stop">${icon('location',16)}${esc(e.place)}</span>
      <span class="ev-left">${status(e)}</span><span class="ev-arrow">${icon('upRight',22)}</span></a>`).join('')||'<p class="ev-note">目前沒有符合的活動。</p>'}</div>
      ${left?(rows.length||!events.length?'':btn('nearest','查看最近場次 '+icon('arrow',16),'','ev-link'))+'</div></div>':''}
      <p class="ev-note">正式場次待公布。以上日期與名額僅供試填，不會成立實際報名。</p>`;
  }
  function entryRow(e,r) {
    return `<div class="ev-rider"><span>${esc(r.name)}${r.demo?' · 範例':''}<small>${esc(r.bike)}</small></span><span>${esc(e.groups[r.group].name)}<small>${position(e,r)}</small></span>${btn('remove','取消',r.id,'ev-link')}</div>`;
  }
  function signup(e){
    const my=e.entries.filter(r=>!r.demo);
    return `<div class="ev-board"><span class="ev-code">ENTRY</span><h2>分組報名試填</h2>
    <p class="ev-note">請用測試暱稱與車型。只存在這個瀏覽器，不會通知主辦、保留真實名額或收費。</p>
    ${my.length?`<h3>我試填的名單</h3>${my.map(r=>entryRow(e,r)).join('')}`:''}
    ${e.open&&!ended(e)?`<form data-form="join">
    <fieldset><legend>選擇組別</legend>${e.groups.map((g,i)=>`<label class="ev-group"><input type="radio" name="group" value="${i}" ${i===0?'checked':''}><span>${esc(g.name)}</span><small>${free(e,i)?'剩 '+free(e,i)+' / '+g.cap+' 席':'額滿，可候補'}</small></label>`).join('')}</fieldset>
    <div class="ev-pair">${label('測試暱稱',field('nickname','','maxlength="20" autocomplete="off" placeholder="例如 小白"'))}${label('車型',field('bike','','maxlength="32" autocomplete="off" placeholder="例如 R4"'))}</div>
    <button class="ev-btn ev-red" type="submit">加入試填名單 ${icon('arrow',17)}</button></form>`:'<strong>本場已停止報名。</strong>'}
    </div>`;
  }
  function detail(root,e){
    if(!e||!e.live){root.innerHTML='<p>此場次已下架，請查看其他活動。</p>'+linkAll();return}
    const tasks=checks[e.type];
    const cover=window.PitPhotos.visible().find(p=>p.id===(e.type==='track'?'corner':'road'))?.src;
    root.innerHTML=`<div class="ev-heading"><a class="ev-link" href="#events">← 回到活動列表</a><span class="ev-note">示範活動 · 不接受正式報名</span></div>
    <div class="ev-detail"><div>
      <div class="ev-cover">${cover?`<img src="${esc(cover)}" alt="">`:''}<div><span class="ev-code">${types[e.type]} &nbsp; / &nbsp; ${e.date.slice(0,4)}</span>${dateBlock(e)}</div></div>
      <h1>${esc(e.title)}</h1>
      <p class="ev-info">${icon('clock',17)}${week(e)}　${e.start} – ${e.end}（台灣時間）</p>
      <p class="ev-info">${icon('location',17)}${esc(e.place)}</p>
      <p class="ev-notes">${esc(e.notes)}</p>
      <div class="ev-section"><h2>當天行程</h2>${btn('ics',icon('calendar',17)+' 加入行事曆','','ev-link')}</div>
      ${e.agenda.split('\n').map(s=>`<div class="ev-slot"><b>${esc(s.slice(0,5))}</b>${esc(s.slice(6))}</div>`).join('')}
    </div><aside>${signup(e)}
      <div class="ev-section"><h2>我的行前清單</h2><b class="ev-meter">${e.ticks.length} / ${tasks.length}</b></div>
      ${tasks.map((t,i)=>`<label class="ev-task"><input type="checkbox" data-task="${i}" ${e.ticks.includes(i)?'checked':''}><span>${t}</span></label>`).join('')}
    </aside></div>`;
  }
  function download(e){
    const stamp=t=>new Date(t).toISOString().split('.')[0].replace(/[-:]/g,'')+'Z';
    const date=t=>stamp(e.date+'T'+t+':00+08:00');
    const safe=s=>s.replace(/\\/g,'\\\\').replace(/[;,]/g,m=>'\\'+m).replace(/\r?\n/g,'\\n');
    const utf=new TextEncoder();
    function fold(line){
      let len=0,out='';
      for(const ch of line){const n=utf.encode(ch).length;if(len+n>75){out+='\r\n ';len=1}out+=ch;len+=n}
      return out;
    }
    const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//APEX//Paddock//TW','BEGIN:VEVENT',
      'UID:'+e.id+'@racer.demo','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+date(e.start),'DTEND:'+date(e.end),
      'SUMMARY:【試作】'+safe(e.title),'LOCATION:'+safe(e.place),'DESCRIPTION:此為示範行程，非正式活動。\\n'+safe(e.agenda),
      'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));
    a.download='APEX-'+e.date+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  }
  function admin(root) {
    root.innerHTML=`<div class="ev-heading"><h2>約騎與賽道日</h2>${btn('new',icon('plus',16)+' 新增活動','','ev-red')}</div>
    <p class="ev-note">調整後只在這個瀏覽器生效。下架會保留名單，重新上架即可找回。</p>
    ${all().map(e=>`<div class="ev-record"><div><b>${esc(e.title)}</b><small>${e.date}　${types[e.type]}　${status(e)}</small></div>
    <div class="ev-tools">${btn('people','名單 '+e.entries.length,e.id)}${btn('edit','編輯',e.id)}${btn('pause',e.open?'截止':'開放',e.id)}${btn('toggle',e.live?'下架':'上架',e.id)}</div></div>`).join('')}`;
  }
  function ridersCSV(e){
    const rows=[['試用場次','日期','組別','車友暱稱','車型','報名結果','資料來源']];
    e.groups.forEach((g,i)=>groupEntries(e,i).forEach(r=>rows.push([e.title,e.date,g.name,r.name,r.bike,position(e,r),r.demo?'範例':'本機試填'])));
    const quote=v=>'"'+String(v).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"';
    const url=URL.createObjectURL(new Blob(['\uFEFF',rows.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url;link.download='APEX-riders-'+e.date+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  function roster(root,e){
    const ready=e.entries.filter(r=>rank(e,r)<=0).length;
    root.innerHTML=`<div class="ev-heading"><h2>${esc(e.title)}</h2>${btn('admin','返回管理列表')}</div>
    ${btn('riders',icon('download',16)+' 匯出名單 CSV','','ev-link')}<p class="ev-note">正取 ${ready} / ${count(e)} 人　候補 ${e.entries.length-ready} 人。取消正取時，該組候補會依序遞補。</p>
    ${e.groups.map((g,i)=>`<div class="ev-section"><h3>${esc(g.name)}</h3><b>${g.cap} 席</b></div>
    ${groupEntries(e,i).map(r=>entryRow(e,r)).join('')||'<p class="ev-note">目前尚無人試填</p>'}`).join('')}`;
  }
  function editor(root,e){
    const d=e||{title:'',type:'ride',place:'',date:sat(3),start:'07:00',end:'11:00',agenda:'07:00 集合\n11:00 解散',notes:'',groups:labels.ride.map(name=>({name,cap:6}))};
    root.innerHTML=`<div class="ev-heading"><h2>${e?'編輯':'新增'}活動</h2>${btn('admin','返回管理列表')}</div>
    <form class="ev-editor" data-form="edit">
    <div class="ev-pair">${label('類型',`<select name="type" ${e?'disabled':''}>${Object.entries(types).map(([k,t])=>`<option value="${k}" ${k===d.type?'selected':''}>${t}</option>`).join('')}</select>`)}
    ${label('日期',field('date',d.date,'type="date" min="'+day(0)+'" max="9999-12-31"'))}</div>
    ${label('活動名稱',field('title',d.title,'maxlength="35"'))}
    ${label('集合地點',field('place',d.place,'maxlength="60"'))}
    <div class="ev-pair">${label('集合時間',field('start',d.start,'type="time"'))}${label('結束時間',field('end',d.end,'type="time"'))}</div>
    ${label('行程表（每行填入 24 小時制 HH:MM、空格及內容）',`<textarea required name="agenda" rows="5" maxlength="700">${esc(d.agenda)}</textarea>`)}
    ${label('分組與行程備註',`<textarea name="notes" rows="3" maxlength="300">${esc(d.notes)}</textarea>`)}
    ${d.groups.map((g,i)=>`<div class="ev-pair">${label('組別 '+(i+1),field('name'+i,g.name,'maxlength="14"'))}
    ${label('名額',field('cap'+i,g.cap,'type="number" min="1" max="300"'))}</div>`).join('')}
    <p class="ev-note">名額增加時依序遞補。請勿填寫真實住址或聯絡資料。</p>
    <button type="submit" class="ev-btn ev-red">${e?'儲存修改':'在本機建立活動'}</button>
    </form>`;
  }
  function build(raw,e){
    const {title,place,date,start,end,notes}=raw,type=e?.type||raw.type;
    if(![title,place,raw.name0,raw.name1].every(Boolean))throw Error('請填寫名稱、地點和組別');
    if(raw.name0===raw.name1)throw Error('兩個組別須有不同名稱');
    if(start>=end)throw Error('請將結束時間設在同一天集合時間之後');
    if(ended({date,start}))throw Error('請選擇未來的日期與時間');
    const groups=[0,1].map(i=>({name:raw['name'+i],cap:Number(raw['cap'+i])}));
    if(e&&groups.some((g,i)=>g.cap<Math.min(groupEntries(e,i).length,e.groups[i].cap)))throw Error('名額不能少於該組正取人數');
    let last=start;
    const agenda=raw.agenda.split('\n').map(l=>l.trim()).filter(Boolean).map(s=>{
      const m=s.match(/^([01]\d:[0-5]\d|2[0-3]:[0-5]\d)\s+(.+)$/);
      if(!m)throw Error('行程格式範例「07:00 集合」');
      if(m[1]<last||m[1]>end)throw Error('請將行程排在活動時段內，並依時間排序');
      last=m[1];return m[1]+' '+m[2];
    }).join('\n');
    if(!agenda)throw Error('請填寫當天行程');
    return {...(e||{id:'r'+Date.now().toString(36),entries:[],ticks:[],open:true,live:true}),title,type,date,start,end,agenda,notes,groups,place};
  }
  function mount(el,mode='list',id){
    const root=document.createElement('div');
    el.replaceChildren(root);root.className='ev-root';
    let view=mode,current=id,filter='all';
    const cal={open:true,month:'',selected:''};
    function render(){
      if(view==='detail')detail(root,get(current));
      else if(view==='people')roster(root,get(current));
      else if(view==='admin')admin(root);
      else if(view==='new'||view==='edit')editor(root,view==='new'?null:get(current));
      else list(root,mode==='home',filter,cal);
    }
    const reroute=v=>{view=v;render();if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})};
    root.addEventListener('click',ev=>{
      const b=ev.target.closest('button[data-ev]');if(!b)return;
      const cmd=b.dataset.ev,k=b.dataset.key;
      if(['calendar','filter','month','date','all-days','nearest'].includes(cmd)){
        if(cmd==='calendar')cal.open=!cal.open;
        if(cmd==='filter')filter=k;
        if(cmd==='nearest'||cmd==='filter')cal.month='';
        if(cmd==='month')cal.month=moveMonth(cal.month,Number(k));
        cal.selected=cmd==='date'&&cal.selected!==k?k:'';
        render();
        (root.querySelector(`[data-ev="${cmd}"][data-key="${k}"]`)||root.querySelector('[data-ev="all-days"]'))?.focus({preventScroll:true});
        return;
      }
      if(['new','edit','people','admin'].includes(cmd)){current=k;reroute(cmd);return}
      const e=get(['pause','toggle'].includes(cmd)?k:current);if(!e)return;
      if(cmd==='ics')return download(e);
      if(cmd==='riders')return ridersCSV(e);
      if(cmd==='remove'){
        const r=e.entries.find(r=>r.id===k);if(!r)return;
        if(!b.hasAttribute('data-verify')){b.dataset.verify='1';b.textContent='確認取消';setTimeout(()=>{delete b.dataset.verify;b.textContent='取消'},3500);return}
        e.entries=e.entries.filter(x=>x.id!==k);
      }
      if(cmd==='pause')e.open=!e.open;
      if(cmd==='toggle')e.live=!e.live;
      if(save(e)){toast(cmd==='remove'?'已取消試填':'已更新活動');render()}
    });
    root.addEventListener('change',ev=>{
      const input=ev.target;
      if(input.name==='type'&&view==='new'){
        labels[input.value].forEach((v,i)=>input.form.elements['name'+i].value=v);
      }
      if(input.dataset.task!==undefined){
        const e=get(current),n=Number(input.dataset.task);
        e.ticks=e.ticks.filter(x=>x!==n);if(input.checked)e.ticks.push(n);
        if(save(e))root.querySelector('.ev-meter').textContent=e.ticks.length+' / '+checks[e.type].length;
        else input.checked=!input.checked;
      }
    });
    root.addEventListener('submit',ev=>{
      ev.preventDefault();
      const form=ev.target,raw=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
      if(form.dataset.form==='edit'){
        try{if(save(build(raw,view==='edit'?get(current):null))){toast('已儲存到本機');reroute('admin')}}
        catch(err){toast(err.message)}
        return;
      }
      const e=get(current),group=Number(raw.group);
      if(!e||!e.live||!e.open||ended(e)){render();toast('這個場次已停止報名');return}
      if(!raw.nickname||!raw.bike)return toast('請填寫測試暱稱與車型');
      if(e.entries.some(r=>r.name.toLowerCase()===raw.nickname.toLowerCase()))return toast('同一場次不能重複使用暱稱');
      const r={id:'p'+Date.now().toString(36),name:raw.nickname,bike:raw.bike,group};
      e.entries.push(r);
      if(save(e)){render();toast('本機試填完成 · '+position(e,r));root.querySelector('.ev-board').scrollIntoView({block:'nearest'})}
    });
    render();
  }
  window.PitEvents={mount};
})();
