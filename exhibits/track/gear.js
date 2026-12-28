(() => {
  'use strict';
  const key = 'racer.gear.v1';
  const samples = [
    ['boots','車靴','BOOTS','EU 36,EU 37,EU 38,EU 39,EU 40,EU 41,EU 42','車靴用歐碼登記，試穿時可把平常穿的車襪與褲管厚度一起考量。'],
    ['gloves','手套','GLOVES','XS,S,M,L,XL','先記下平常配戴的手套尺寸。確認實際款式後，再依廠商的掌圍與指長對照表選碼。'],
    ['helmet','安全帽','HELMETS','S,M,L,XL','這裡只登記尺寸意向，不代表已完成試戴。請依實際帽款、頭型與內襯重新確認。']
  ].map(([id,name,group,sizes,desc])=>({
    id,name,group,color:'',price:null,desc,img:'',link:'',open:true,
    sizes:sizes.split(',').map((s,i)=>({s,n:[2,3,4,1,0,2,3][i]}))
  }));
  let db = {products:samples, lines:[], orders:[]};
  let el,mode,id,editing,units,chosen,tab,scope,uploading,latest='';
  let volatile=false, version=null;
  const e = x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name,size=18)=>Pit.icon(name,size);
  const price = value=>value===null?'待公布':'NT$ '+value.toLocaleString('en-US');
  const qty = rows=>rows.reduce((n,l)=>n+l.qty,0);
  const num = n=>String(n).padStart(2,'0');
  const product = i=>db.products.find(p=>p.id===i);
  const stock = (p,s)=>p?.sizes.find(v=>v.s===s);
  const subtotal=(l)=>l.price===null?null:l.qty*l.price;
  const total = rows=>rows.some(r=>r.price===null)?null:rows.reduce((n,l)=>n+l.qty*l.price,0);
  const code = i=>'G'+num(1+db.products.findIndex(p=>p.id===i));
  const find = q=>el.querySelector(q);
  function market(value){
    if(!value)return '';
    try{
      const u=new URL(value);
      return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';
    }catch{return ''}
  }
  function readData(raw){
    if(!raw)return {products:samples,lines:[],orders:[]};
    const obj=JSON.parse(raw);
    const ids=new Map();
    const isCount=n=>Number.isSafeInteger(n)&&n>=0;
    const validPrice=v=>v===null||(isCount(v)&&v>=1&&v<=999999);
    for(const p of obj.products){
      if(!/^[a-z0-9]+$/.test(p.id)||ids.has(p.id)||!validPrice(p.price)||!Array.isArray(p.sizes)||!p.sizes.length||
         p.sizes.some(v=>typeof v.s!=='string'||!v.s||!isCount(v.n)))throw Error();
      p.link=market(p.link);
      if(typeof p.img!=='string'||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+={0,2}$/.test(p.img))p.img='';
      ids.set(p.id,p);
    }
    const validLine=l=>ids.has(l.id)&&typeof l.s==='string'&&isCount(l.qty)&&l.qty>0;
    if(!Array.isArray(obj.products)||!Array.isArray(obj.lines)||!Array.isArray(obj.orders)||
       !obj.lines.every(validLine)||!obj.orders.every(o=>Array.isArray(o.lines)&&o.lines.every(l=>
         validLine(l)&&validPrice(l.price)&&(o.status==='已取消'||stock(ids.get(l.id),l.s)))))throw Error();
    return obj;
  }
  function reload(){
    if(volatile)return;
    try{
      const raw=localStorage.getItem(key);
      if(raw!==version){db=readData(raw);version=raw}
    }catch{volatile=true}
  }
  reload();
  function save(next){
    if(!volatile){
      try{
        if(localStorage.getItem(key)!==version){
          reload();editing=null;uploading=null;latest='';units=1;
          chosen=product(id)?.sizes.find(r=>available(product(id),r.s)>0)?.s??'';
          render();Pit.toast('另一分頁已更新，請重新確認商品。');return false;
        }
        const raw=JSON.stringify(next);
        localStorage.setItem(key,raw);
        version=raw;
      }catch(error){
        if(error.name==='QuotaExceededError'){
          Pit.toast('本機空間不足，請先移除商品照或改用較小的圖片。這次修改尚未儲存。');return false;
        }
        volatile=true;
      }
    }
    db=next;
    window.dispatchEvent(new CustomEvent('pit:gear-change',{detail:qty(db.lines)}));
    return true;
  }
  const button = (act,txt,style='',disabled=false)=>`<button type="button" class="yg-btn ${style}" data-yg-action="${act}" ${disabled?'disabled':''}>${txt}</button>`;
  const bag = ()=>`<a class="yg-btn" href="#gear/bag">${icon('bag')} 團購清單 <span class="yg-count">${qty(db.lines)}</span></a>`;
  const heading=(subtitle,title,right='')=>`<div class="yg-head"><div><h2>${title}</h2><div class="yg-kicker">${subtitle}</div></div>${right}</div>`;
  const image=p=>!p.img?'':`<img src="${e(p.img)}" alt="${e(p.color+' '+p.name)}" loading="lazy">`;
  function status(p){return p.open?p.sizes.some(r=>r.n)?'開放試填':'已額滿':'已收單'}

  function shelf(list){
   const shot=window.PitPhotos.visible().find(p=>p.id==='black');
   return `<div class="dropGrid">
    ${shot?`<figure><button aria-label="放大騎乘外拍" data-photo="black"><img src="${shot.src}" alt="${e(shot.title)}"></button><figcaption>車隊的人車外拍　/　非商品照</figcaption></figure>`:''}
    <div class="rack">${list.map(p=>`<article>
      <a class="rackName" href="#gear/${p.id}">${image(p)}<div><span>${code(p.id)}　/　${e(p.group)}</span><h3>${e(p.name)} ${icon('upRight',19)}</h3></div>
      <div class="avail">${price(p.price)}<small>${status(p)}</small></div></a>
      <div class="quickSize">${p.sizes.map(({s,n})=>available(p,s)>0?`<a aria-label="${e(p.name)} ${e(s)} 剩 ${available(p,s)} 件" href="#gear/${p.id}?size=${encodeURIComponent(s)}">${e(s)}</a>`:`<span title="${!p.open?'已收單':n?'已選完':'額滿'}">${e(s)}</span>`).join('')}</div>
    </article>`).join('')}</div>
    </div>`+recent();
  }
  function catalog(){
    const home=mode==='home';
    const list=db.products.filter(p=>p.open).concat(db.products.filter(p=>!p.open)).slice(0,home?3:Infinity);
    if(!home)return heading('GEAR DROPS','裝備開團',bag())+'<p class="yg-note">點選尺寸查看剩餘件數。以下品項僅供本機試填，沒有實際販售。</p>'+shelf(list);
    return heading('GEAR DROPS','裝備開團',home?`<a class="yg-link" href="#gear">查看全部 ${icon('arrow')}</a>`:bag())+
       `<p class="yg-note">示範登記 · 以下為試填類別，非實際開團。尺寸及名額僅供體驗。</p>
       <div class="yg-catalog">${list.map(p=>`
       <a class="yg-item" href="#gear/${p.id}">
         <span class="yg-number">${code(p.id)}</span>
         <div class="yg-name">${image(p)}<div><h3>${e(p.name)}</h3><span>${e(p.group)}${p.color?' / '+e(p.color):''}</span></div></div>
         <span class="yg-range">${p.sizes.length>1?e(p.sizes[0].s)+' — '+e(p.sizes.at(-1).s):e(p.sizes[0].s)}</span>
         <span class="yg-price">${price(p.price)}</span>
         <span class="yg-tag">${status(p)}</span>${icon('arrow',24)}
       </a>`).join('')}</div>
       ${home?'':recent()}`;
  }
  const back=()=>`<div class="yg-back"><a class="yg-link" href="#gear">${icon('arrow')} 全部裝備</a>${id==='bag'?'':bag()}</div>`;
  const inCart = (i,s)=>db.lines.find(l=>l.id===i&&l.s===s)?.qty||0;
  const available = (p,s)=>p.open?(stock(p,s)?.n||0)-inCart(p.id,s):0;
  const stepper=(n,max,idx='')=>`<div class="yg-step"><button type="button" data-yg-action="dec" data-row="${idx}" aria-label="減少一件" ${n<=1?'disabled':''}>${icon('minus',16)}</button><strong>${n}</strong><button type="button" data-yg-action="inc" data-row="${idx}" aria-label="增加一件" ${n>=max?'disabled':''}>${icon('plus',16)}</button></div>`;
  function detail(){
    const p=product(id);
    if(!p)return back()+'<p>找不到這件裝備，請回到全部裝備重新選擇。</p>';
    const max=available(p,chosen);
    return back()+`<div class="yg-split"><div class="yg-display">
         <div class="yg-number">${code(p.id)} / 示範登記</div>
         ${p.img?image(p):`<div class="yg-product">${e(p.group)}</div>`}
         <div class="yg-desc"><strong>選款筆記</strong><p>${e(p.desc)}</p></div></div>
      <div class="yg-detail">
       <div class="yg-kicker">${e(p.group)} / ${status(p)}</div>
       <h2>${e(p.name)}</h2><p>${e(p.color)} &nbsp; <strong>${price(p.price)}</strong></p>
       <div class="yg-between"><b>選擇尺寸</b><span>${chosen?'可再選 '+Math.max(0,max)+' 件':'依規格顯示餘量'}</span></div>
       <div class="yg-sizes">${p.sizes.map(({s,n},i)=>`<button type="button" data-yg-action="size" data-row="${i}" aria-pressed="${chosen===s}" ${available(p,s)<=0?'disabled':''}>${e(s)}<small>${!p.open?'已收單':n===0?'售完':available(p,s)<=0?'已選完':'剩 '+available(p,s)}</small></button>`).join('')}</div>
       <div class="yg-between">${stepper(units,max)}<b>小計　${price(p.price===null?null:units*p.price)}</b></div>
       ${button('add',icon('bag')+(p.open?(max>0?'加入團購清單':'暫無可選尺寸'):'已收單'),'yg-primary yg-wide',max<1)}
       ${p.link?`<a href="${e(p.link)}" rel="noopener noreferrer" target="_blank" class="yg-btn yg-wide">前往外部賣場 ${icon('upRight')}</a>`:''}
       <p class="yg-note">非實際開團。僅供尺寸與數量試填，未公布價格不計總價，不收款、不出貨。</p>

      </div></div>`;
  }
  function snapshot(){
    return db.lines.map(l=>{
      const p=product(l.id),max=p?.open?stock(p,l.s)?.n||0:0;
      return {...l,p,price:p.price,name:p.name,color:p.color,max};
    });
  }
  const linesText=rows=>rows.map(l=>[l.name,l.color,l.s,'× '+l.qty,price(subtotal(l))].filter(Boolean).join(' / ')).join('\n');
  const orderText=o=>[o.no+' · '+o.alias+' · '+o.status,linesText(o.lines),'示範小計 '+price(total(o.lines))].join('\n');
  function basket(){
    const rows=snapshot(),bad=rows.some(l=>l.qty>l.max);
    return back()+heading('MY KIT','團購清單')+(rows.length?`<div class="yg-checkout"><div>${rows.map((l,i)=>`
      <article class="yg-row"><a href="#gear/${l.id}">${image(l.p)||code(l.id)}</a>
       <div><h3>${e(l.name)}</h3><p>${e(l.color)}　${e(l.s)}</p>${stepper(l.qty,l.max,i)}</div>
       <div>${button('remove:'+i,icon('x',16)+'移除','yg-plain')}<b>${price(subtotal(l))}</b></div>
       ${l.qty>l.max?`<p class="yg-error">${l.max?'只剩 '+l.max+' 件，請減少數量。':'這個規格已無法跟團，請移除。'}</p>`:''}</article>`).join('')}
       </div>
       <form data-yg-form="order"><div class="yg-between"><b>${qty(rows)} 件合計</b><strong>${price(total(rows))}</strong></div>
       <label>試用車友代號<select name="alias">${['RIDER 01','RIDER 02','RIDER 03','RIDER 04'].map(n=>'<option>'+n+'</option>').join('')}</select></label>
       <p class="yg-note">這是本機試填。提交只會更新這台裝置的試用名單及庫存，不會通知團主、收費或出貨。</p>
       <button class="yg-btn yg-primary yg-wide" ${bad?'disabled':''}>送出試填 ${icon('arrow')}</button>
       ${button('copy',icon('copy')+'複製清單','yg-wide',bad)}</form>
    </div>`:`<p class="yg-note">${latest?'試填完成，編號 '+e(latest)+'，可在下方核對明細。':'還沒挑選裝備，先回到開團頁選尺寸吧。'}</p><a class="yg-btn" href="#gear">繼續選裝備 ${icon('arrow')}</a>`)+recent();
  }
  function recent(admin=false){
    if(!db.orders.length)return admin?'<p class="yg-note">目前沒有試填單。可從前台試填一筆來預覽。</p>':'';
    return `<div class="yg-history"><h3>${admin?'跟團明細':'我的試填紀錄'}</h3>${db.orders.map((o,i)=>`
    <details ${o.no===latest?'open':''}><summary>${icon('down',15)} <b>${e(o.no)}</b> ${e(o.alias)} · ${e(o.status)} <span>${price(total(o.lines))}</span></summary>
    <p class="yg-note">${e(o.time)}</p><p class="yg-pre">${e(linesText(o.lines))}</p>
    <div class="yg-tools">${button('ordercopy:'+i,'複製明細')}${admin&&o.status==='待彙整'?button('done:'+i,'標記已彙整','yg-primary'):''}
    ${o.status==='待彙整'||(admin&&o.status==='已彙整')?button('cancel:'+i,'取消試填並回補數量'):''}</div></details>`).join('')}</div>`;
  }
  function admin(){
    if(editing)return editor();
    const active=db.orders.filter(o=>o.status!=='已取消');
    const sums=new Map();
    for(const o of active)for(const l of o.lines){
      const k=l.id+'@'+l.s;
      sums.set(k,{...l,qty:l.qty+(sums.get(k)?.qty||0)});
    }
    return heading('GEAR DESK','開團管理','<a class="yg-link" href="#gear">查看前台 '+icon('upRight')+'</a>')+
      `<p class="yg-note">只會修改此瀏覽器的示範資料。已取消的試填不列入備貨。</p><div class="yg-tools">
      ${button('items','商品與剩餘庫存',tab==='items'?'yg-primary':'')}
      ${button('orders','試填明細（'+active.length+'）',tab==='orders'?'yg-primary':'')}</div>`+
      (tab==='orders'?`<div class="yg-tally"><div class="yg-between"><h3>備貨合計 · ${qty([...sums.values()])} 件</h3>${button('csv',icon('download')+'匯出明細', '',!db.orders.length)}</div>
       ${[...sums.values()].map(l=>`<p>${e(l.name)}　${e(l.s)}　× ${l.qty}</p>`).join('')}</div>${recent(true)}`:
       `<div class="yg-tools">${button('new',icon('plus')+'新增商品')}</div>${db.products.map((p,i)=>`
         <div class="yg-stock"><a href="#gear/${p.id}">${image(p)||code(p.id)}</a>
         <div><h3>${e(p.name)}</h3><p>${status(p)} · ${price(p.price)} · 尚餘 ${p.sizes.reduce((n,v)=>n+v.n,0)} 件</p></div>
         <div class="yg-tools">${button('edit:'+i,'編輯商品')}${button('toggle:'+i,p.open?'收單':'重新開團')}</div></div>`).join('')}`);
  }
  const stockInput=(s='',n='')=>`<div class="yg-variant"><input required aria-label="尺寸" placeholder="尺寸，例如 EU 38" maxlength="18" value="${e(s)}"><input required type="number" min="0" max="9999" aria-label="剩餘件數" placeholder="件數" value="${e(n)}">${button('drop',icon('minus',15)+'刪除')}</div>`;
  function editor(){
    const p=editing;
    return heading('GEAR / EDIT',product(p.id)?'編輯商品':'新增商品',button('discard','返回管理'))+
      `<form data-yg-form="product" class="yg-editor"><div>
      <img class="yg-preview" alt="商品圖片預覽" ${p.img?'src="'+e(p.img)+'"':'hidden'}>
      <div class="yg-remove" ${p.img?'':'hidden'}>${button('clearimage',icon('x')+'移除商品照','yg-plain')}</div>
      <label>商品照（選填，建議橫式 4:3）<input type="file" name="photo" accept="image/jpeg,image/webp,image/png"></label>
      <p class="yg-note">照片只存於本機，接受 12 MB 內的 JPG、PNG 或 WebP。請使用已獲授權的圖片。</p>
      <label>商品名稱<input name="title" maxlength="42" required value="${e(p.name)}"></label>
      <label>顏色或款式（選填）<input name="color" maxlength="30" value="${e(p.color)}"></label>
      <label>單價（NT$，選填）<input name="price" type="number" min="1" max="999999" placeholder="待公布" value="${p.price??''}"></label>
      </div><div>
      <label>選款筆記<textarea name="description" rows="3" maxlength="350" required>${e(p.desc)}</textarea></label>
      <label>外部賣場（選填）<input type="url" name="link" placeholder="https://" value="${e(p.link)}"></label>
      <label>尺寸與可供跟團件數</label><div class="yg-variants">${p.sizes.map(v=>stockInput(v.s,v.n)).join('')}</div>
      <div class="yg-tools">${button('more',icon('plus')+'新增尺寸')}</div>
      <label class="yg-tick"><input type="checkbox" name="open" ${p.open?'checked':''}> 開放跟團試填</label>
      <button class="yg-btn yg-primary yg-wide" type="submit">儲存商品 ${icon('check')}</button></div></form>`;
  }

  function render(){
    if(!el)return;
    const output=mode==='admin'?admin():mode==='detail'?(id==='bag'?basket():detail()):catalog();
    const notice=volatile?'<p class="yg-note" role="status">無法讀寫本機資料。裝備變更暫存於此分頁，重新整理或關閉後即會消失。</p>':'';
    el.innerHTML='<section class="yg">'+notice+output+'</section>';
  }
  function beginEdit(p){
    uploading=null;
    editing=p;
    render();
    el.scrollIntoView({block:'start'});
  }
  async function upload(file){
    if(!file||!file.size)return null;
    if(file.size>12000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('請選 12 MB 以下 JPG、PNG 或 WebP 圖檔');
    const bitmap=await createImageBitmap(file);
    if(!bitmap.width||!bitmap.height){bitmap.close();throw Error()}
    const ratio=Math.min(1,960/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(bitmap.width*ratio)); canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#151516'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height); bitmap.close();
    return canvas.toDataURL('image/jpeg',.84);
  }
  async function change(event){
    if(event.target.name!=='photo'||!editing)return;
    const f=event.target,source=editing;
    if(!f.files.length)return;
    uploading=f;
    f.disabled=true;
    try{
      const img=await upload(f.files[0]);
      if(img&&source===editing&&uploading===f){
        source.img=img;
        const target=find('.yg-preview');
        target.src=img; target.hidden=false; find('.yg-remove').hidden=false;
      }
    }catch(error){if(uploading===f){f.value='';Pit.toast(error.message.startsWith('請選')?error.message:'無法讀取圖片，請重選')}}
    finally{if(uploading===f)uploading=null;f.disabled=false}
  }
  function submit(event){
    const form=event.target;
    if(!form.dataset.ygForm)return;
    event.preventDefault();
    const data=new FormData(form),next=structuredClone(db);
    if(form.dataset.ygForm==='order'){
      const rows=snapshot();
      if(!rows.length||rows.some(l=>l.qty>l.max))return Pit.toast('請先確認庫存');
      for(const row of rows)stock(next.products.find(p=>p.id===row.id),row.s).n-=row.qty;
      const no='YU-'+String(db.orders.length+1).padStart(4,'0');
      next.orders.unshift({no,alias:data.get('alias'),time:new Date().toLocaleString('zh-TW',{hour12:false}),status:'待彙整',lines:rows.map(({id,name,color,s,qty,price})=>({id,name,color,s,qty,price}))});
      next.lines=[];
      if(save(next)){latest=no;render();el.scrollIntoView({block:'start'});Pit.toast('試填完成 · '+no)}
      return;
    }
    if(uploading)return Pit.toast('正在處理圖片，請稍候');
    const sizes=[...form.querySelectorAll('.yg-variant')].map(row=>{
      const [s,n]=row.querySelectorAll('input');
      return {s:s.value.trim().toUpperCase(),n:Number(n.value)};
    });
    if(!sizes.length||sizes.some(v=>!v.s)||new Set(sizes.map(v=>v.s)).size!==sizes.length)return Pit.toast('尺寸請勿重複或留空。');
    const p={...editing,name:data.get('title').trim(),price:data.get('price')?Number(data.get('price')):null,color:data.get('color').trim(),desc:data.get('description').trim(),link:data.get('link').trim(),open:data.has('open'),sizes};
    if(!p.name||!p.desc)return Pit.toast('請補齊品名與選款筆記');
    if(p.link&&!market(p.link))return Pit.toast('外部賣場請填寫完整的 https 網址');
    p.link=market(p.link);
    if(next.orders.some(o=>o.status!=='已取消'&&o.lines.some(l=>l.id===p.id&&!stock(p,l.s))))return Pit.toast('有試填紀錄的尺寸請保留，可將剩餘件數設為 0。');
    const i=next.products.findIndex(x=>x.id===p.id);
    if(i<0)next.products.push(p);
    else next.products[i]=p;
    if(save(next)){beginEdit(null);Pit.toast('商品已儲存')}
  }
  function exportCSV(){
    const rows=[['試填單號','車友代號','試填時間','狀態','裝備','顏色','尺寸','數量','單價','小計']];
    for(const o of db.orders)for(const l of o.lines)rows.push([o.no,o.alias,o.time,o.status,l.name,l.color,l.s,l.qty,l.price??'待公布',subtotal(l)??'待公布']);
    const quote=v=>'"'+String(v).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"';
    const url=URL.createObjectURL(new Blob(['\uFEFF',rows.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url;link.download='APEX-gear-orders.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function click(event){
    const btn=event.target.closest('[data-yg-action]');
    if(!btn||btn.disabled)return;
    const [act,idx]=btn.dataset.ygAction.split(':'),i=Number(btn.dataset.row),p=product(id);
    const next=structuredClone(db),order=next.orders[idx];
    switch(act){
      case 'size':chosen=p.sizes[i].s;units=1;break;
      case 'inc':
      case 'dec':{
        const delta=act==='inc'?1:-1;
        if(id!=='bag')units+=delta;
        else{next.lines[i].qty+=delta;if(!save(next))return}
        break;
      }
      case 'add':{
        if(!chosen||units<1||units>available(p,chosen))return;
        const row=next.lines.find(l=>l.id===id&&l.s===chosen);
        if(row)row.qty+=units;
        else next.lines.push({id,s:chosen,qty:units});
        if(save(next)){location.hash='gear/bag';Pit.toast('已加入團購清單')}
        return;
      }
      case 'remove':next.lines.splice(idx,1);latest='';if(!save(next))return;break;
      case 'copy':return Pit.copy('裝備試填清單\n'+linesText(snapshot())+'\n示範合計 '+price(total(snapshot())));
      case 'ordercopy':return Pit.copy(orderText(order));
      case 'orders':case 'items':tab=act;break;
      case 'more':find('.yg-variants').insertAdjacentHTML('beforeend',stockInput());find('.yg-variants').lastElementChild.querySelector('input').focus();return;
      case 'drop':if(find('.yg-variants').children.length===1)return Pit.toast('請保留至少一個尺寸。');btn.closest('.yg-variant').remove();return;
      case 'clearimage':
        if(uploading)return Pit.toast('正在處理圖片，請稍候');
        editing.img='';
        find('.yg-preview').removeAttribute('src');
        find('.yg-preview').hidden=true;
        find('.yg-remove').hidden=true;
        find('[name="photo"]').value='';
        return;
      case 'discard':return beginEdit(null);
      case 'new':return beginEdit({id:'g'+Date.now().toString(36),name:'',group:'GEAR',color:'',price:null,desc:'',link:'',img:'',open:true,sizes:[{s:'',n:''}]});
      case 'edit':return beginEdit(structuredClone(db.products[idx]));
      case 'toggle':next.products[idx].open=!next.products[idx].open;if(!save(next))return;Pit.toast(next.products[idx].open?'已重新開團':'已收單');break;
      case 'csv':return exportCSV();
      case 'cancel':
        if(order.status==='已取消')return;
        if(!confirm('取消 '+order.no+' 並將數量退回可跟團庫存？'))return;
        for(const l of order.lines)stock(next.products.find(p=>p.id===l.id),l.s).n+=l.qty;
        order.status='已取消';
        if(!save(next))return;
        latest=order.no;Pit.toast('已取消並回補數量');break;
      case 'done':order.status='已彙整';if(!save(next))return;latest=order.no;break;
      default:return;
    }
    const selector=btn.dataset.ygAction,which=btn.dataset.row;
    render();
    if(['size','inc','dec'].includes(act))find('[data-yg-action="'+selector+'"][data-row="'+which+'"]')?.focus({preventScroll:true});
  }
  function teardown(){scope?.abort();el=null;editing=null;uploading=null}
  function mount(node,page,item){
    teardown();
    reload();
    scope=new AbortController();
    el=node;mode=page;id=item;units=1;tab='items';latest='';
    const p=product(id);
    const desired=new URLSearchParams(location.hash.split('?')[1]).get('size');
    chosen=p?.sizes.find(r=>r.s===desired&&available(p,r.s)>0)?.s??p?.sizes.find(r=>available(p,r.s)>0)?.s??'';
    const opts={signal:scope.signal};
    node.addEventListener('click',click,opts);
    node.addEventListener('submit',submit,opts);
    node.addEventListener('change',change,opts);
    render();
  }
  window.PitGear={mount,teardown,count:()=>qty(db.lines)};
})();
