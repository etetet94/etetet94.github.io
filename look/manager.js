/* 選品室 · browser-local tryout. No writes outside the supplied store. */
(() => {
  'use strict';
  const clone = item => JSON.parse(JSON.stringify(item));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const values = s => Array.from(new Set(s.split(/[,，、\n]/).map(v => v.trim()).filter(Boolean)));
  const icon = name => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ({
    back:'<path d="M20 12H4m7-7-7 7 7 7"/>', add:'<path d="M4 12h16m-8-8v16"/>',
    up:'<path d="m5 14 7-7 7 7"/>', down:'<path d="m5 10 7 7 7-7"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>', check:'<path d="m4 13 5 5L20 6"/>',
    local:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M10 17h4"/>',
    star:'<path d="m12 2.5 2.9 6.16 6.8.84-5 4.7 1.35 6.8L12 17.55 5.95 21l1.35-6.8-5-4.7 6.8-.84Z"/>',
    edit:'<path d="m4 16 12.5-12.5a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/>',
    photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 6-6 8 10m-3-4 4-4 3 3"/><circle cx="15" cy="9" r="1"/>'
  })[name] + '</svg>';
  const options = (items, selected) => items.map(([value,label]) =>
    `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(label)}</option>`).join('');
  const tabs = ['選品管理', '開團設定', '私服誌與封面'];
  const category = ['上衣', '褲款', '鞋履', '其他'];
  const imageInput = '<input class="m-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>';
  const fmt = v => 'NT$ ' + Number(v).toLocaleString('zh-TW');
  const shopTitles = { basic:'Daily', weekend:'Weekend', studio:'Studio' };
  const shopTitle = (key,s) => shopTitles[key] || s.name;
  const deadline = until => {
    if (!until) return '';
    const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
    const days = (Date.parse(until)-Date.parse(today))/86400000;
    return days===0?'今天截止':days===1?'明天截止':days===2?'後天截止':'';
  };
  const orbit = `<svg class="m-orbit" width="55" height="45" viewBox="0 0 60 50" fill="none" aria-hidden="true">
    <defs><linearGradient id="mgr-chrome" x1="0" y1="0" x2=".36" y2="1">
      <stop stop-color="#435171"/><stop offset=".23" stop-color="#899aba"/><stop offset=".44" stop-color="#f7f9ff"/>
      <stop offset=".51" stop-color="#43475e"/><stop offset=".72" stop-color="#8194be"/><stop offset="1" stop-color="#dce9ff"/>
    </linearGradient></defs>
    <ellipse cx="30" cy="25" rx="30" ry="9.4" transform="rotate(-26 30 25)" stroke="#323d52" stroke-width="3"/>
    <ellipse cx="30" cy="25" rx="30" ry="9.4" transform="rotate(-26 30 25)" stroke="url(#mgr-chrome)" stroke-width="2.2"/>
    <path d="M29 3C32 19 34 22 48 25 34 27 32 30 29 47 26 30 24 27 10 25 24 22 26 19 29 3Z" fill="url(#mgr-chrome)" stroke="#44516d"/>
    <path d="M29 3 30 24 48 25 29 26 29 47 27 25 10 25 28 23Z" fill="#fff"/>
  </svg>`;
  const openName = (p, shop) => p.hidden ? '已隱藏' : shop.paused ? '整團暫停' :
    p.paused ? '單品暫停' : p.until && new Date(p.until+'T23:59:59.999+08:00') < new Date() ? '已結團' : '展示中';

  // Strip file metadata and keep even phone photographs suitable for local storage.
  async function readPhoto(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 20*1024*1024) throw Error();
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const scale = Math.min(1, 1600 / Math.max(img.naturalWidth,img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth*scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight*scale));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f7f8fa';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const result = canvas.toDataURL('image/jpeg',0.88);
      if (!result.startsWith('data:image/jpeg;base64,')) throw Error();
      return result;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  window.renderManager = function(container, data, { save, reset, image, go, spreads }) {
    const root = document.createElement('section');
    root.className = 'mgr';
    root.setAttribute('aria-label','選品室管理試用');
    container.replaceChildren(root);
    let current = clone(data), tab = 0, busy = false, dirty = false, toastTimer, scope = '';
    const $ = (s, el=root) => el.querySelector(s);
    const all = (s, el=root) => [...el.querySelectorAll(s)];
    const src = file => esc(image(file));
    const confirmDiscard = () => !dirty || window.confirm('還有未儲存的變更，確定要放棄嗎？');
    root.innerHTML = `
      <div class="m-wrap">
        <header class="m-mast">
          <div class="m-brand">${orbit}<i>FIT CHECK</i><span>選品管理室</span></div>
          <button type="button" data-act="home">${icon('back')}回前台</button>
        </header>
        <div class="m-nav">
          <nav aria-label="後台分頁">${tabs.map((t,i)=>`<button type="button" data-act="tab" data-n="${i}">${t}</button>`).join('')}</nav>
          <div class="m-local">${icon('local')}免登入試用，修改僅存於此瀏覽器</div>
        </div>
        <section class="m-content"></section>
        <footer class="m-foot">
          <span>試用內容與原賣場分開，不會更動訂單、庫存或售價。</span>
          <button type="button" data-act="reset">還原全部示範資料</button>
        </footer>
      </div>
      <div class="m-toast" role="status" aria-live="polite" hidden></div>
      <dialog class="m-editor" aria-labelledby="m-edit-title"></dialog>`;
    const panel = $('.m-content'), dialog = $('.m-editor'), toast = $('.m-toast');
    function announce(message, problem=false) {
      const target = dialog.open ? $('.m-feedback', dialog) : toast;
      if (!target) return;
      target.hidden = false;
      target.textContent = message;
      target.classList.toggle('m-problem',problem);
      if (target === toast) {
        clearTimeout(toastTimer);
        toastTimer = setTimeout(()=> { toast.hidden = true; }, problem ? 6500 : 2900);
      }
    }
    function lock(yes) {
      busy = yes;
      const target = dialog.open ? $('form',dialog) : $('.m-wrap');
      target.inert = yes;
      target.setAttribute('aria-busy',String(yes));
    }
    async function persist(next, message='已儲存到這個瀏覽器', focus='', restore=false) {
      if (busy) return;
      lock(true);
      try {
        if (restore) next = await reset();
        else await save(clone(next));
        current = clone(next);
      } catch {
        lock(false);
        announce('未能儲存。請確認允許瀏覽器儲存資料，或移除幾張照片後再試。',true);
        return;
      }
      lock(false);
      dirty = false;
      if (dialog.open) dialog.close();
      render();
      if (focus) {
        const item = $(focus);
        item?.focus({preventScroll:true});
        item?.scrollIntoView({block:'nearest'});
      }
      announce(message);
    }
    // Sorting inside one store must not displace any other store's pieces.
    function orderedSlots() {
      return current.products.flatMap((p,i)=>!scope||scope===p.shop?[i]:[]);
    }
    function shopSummary(shop,items) {
      if (shop.paused) return '整團暫停';
      if (!items.length) return '暫無款式';
      return items.filter(p=>openName(p,shop)==='展示中').length+' / '+items.length+' 可選';
    }
    function productsPanel() {
      const { products, shops, featured } = current;
      const slots = orderedSlots();
      const groups = [['',null],...Object.entries(shops)];
      return `
        <div class="m-title">
          <h1>我的選品 <small>${products.length} 款</small></h1>
          <button type="button" class="m-solid" data-act="add">${icon('add')}新增款式</button>
        </div>
        ${current.looks?.length?'<p class="m-lead">私服誌使用自訂穿搭。換主打款後，請在「私服誌與封面」切回自動搭配，才會按主打款排版。</p>':''}
        <div class="m-scopes" role="group" aria-label="按賣場篩選款式">
          ${groups.map(([key,s])=>{
            const items = key ? products.filter(p=>p.shop===key) : products;
            const status = key ? shopSummary(s,items) : products.filter(p=>openName(p,shops[p.shop])==='展示中').length+' 款可選';
            return `<button type="button" data-act="scope" data-key="${esc(key)}" aria-pressed="${key===scope}">
              <strong>${key?esc(shopTitle(key,s)):'全部賣場'}</strong><span class="${s?.paused?'m-stopped':''}">${status}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="m-list">
          <div class="m-head m-grid" aria-hidden="true"><span>款式與規格</span><span>單價</span><span>前台狀態</span><span>首頁主打</span><span>排序</span><span></span></div>
          ${slots.map((i,slot)=>{
            const p = products[i];
            const state = openName(p, shops[p.shop]);
            const selected = featured===p.id;
            const timing = state==='展示中' ? deadline(p.until) : '';
            const variants = [shopTitle(p.shop,shops[p.shop]),p.colors.length?p.colors.length+' 色':'',p.sizes.length===1?p.sizes[0]:p.sizes.length>1?p.sizes[0]+' – '+p.sizes.at(-1):''].filter(Boolean);
            return `<article class="m-grid m-row">
              <button type="button" class="m-item" data-act="edit" data-n="${i}">
                <img loading="lazy" alt="" src="${src(p.images[0])}">
                <span><strong>${esc(p.name)}</strong>
                <small>${esc(variants.join('　·　'))}</small></span>
              </button>
              <span class="m-price">${fmt(p.price)}</span>
              <span class="m-state ${timing?'m-soon':state==='展示中'?'m-on':''}">${timing||state}${p.until ? `<small>${esc(p.until)} 截止</small>` : ''}</span>
              <button class="m-feature" type="button" data-act="feature" data-n="${i}" aria-pressed="${selected}" ${p.hidden?'disabled':''}
                aria-label="${esc(p.name)}${selected?'為目前主打':'設為主打'}">${icon('star')}${selected?'主打中':'設主打'}</button>
              <div class="m-move">
                <button type="button" data-act="up" data-n="${i}" aria-label="上移${esc(p.name)}" ${slot===0?'disabled':''}>${icon('up')}</button>
                <button type="button" data-act="down" data-n="${i}" aria-label="下移${esc(p.name)}" ${slot===slots.length-1?'disabled':''}>${icon('down')}</button>
              </div>
              <button type="button" class="m-edit" data-act="edit" data-n="${i}" aria-label="編輯${esc(p.name)}">${icon('edit')}編輯</button>
            </article>`;
          }).join('') || '<p class="m-empty">這個賣場還沒有款式。選「新增款式」就能加入第一件。</p>'}
        </div>
        <p class="m-hint">主打與排序會立即儲存。${scope?'排序只調整這個賣場的款式。':''}點選款式可換照片、改價格或設定收單日。</p>`;
    }
    function shopsPanel() {
      return `<div class="m-title"><h1>開團設定</h1></div>
        <p class="m-lead">暫停整團時會保留商品頁與各款設定。恢復後，已結團或單獨暫停的款式仍不開放。</p>
        <form class="m-shops">
          ${Object.entries(current.shops).map(([key,shop],i)=>{
            const products = current.products.filter(p=>p.shop===key);
            return `<div class="m-shop">
              <div><h2>${esc(shop.name)}</h2>
              <div class="m-shop-summary">${products.slice(0,4).map(p=>`<img src="${src(p.images[0])}" alt="${esc(p.name)}">`).join('')}
              <span aria-live="polite">${shopSummary(shop,products)}</span></div></div>
              <label>出貨說明<input name="shipping${i}" type="text" required maxlength="120" value="${esc(shop.shipping)}"></label>
              <label class="m-check"><input type="checkbox" name="pause${i}" ${shop.paused?'checked':''}>暫停整團</label>
            </div>`;
          }).join('')}
          <div class="m-actions"><button type="submit" class="m-solid">儲存開團設定</button></div>
        </form>`;
    }
    let cover, pages, stash;
    const garment = id => current.products.find(p=>p.id===id);
    const categories = ['上衣','褲款'];
    const pickable = p=>p && openName(p,current.shops[p.shop])==='展示中';
    const choicesFor = slot=>current.products.filter(p=>p.category===categories[slot]&&pickable(p));
    const selectPiece = (p,color)=>({id:p.id,color:p.colors.includes(color)?color:p.colors[0]||''});
    function automatic() {
      return typeof spreads==='function' ? spreads({...current,featured:$('[name=featured]').value,looks:null}).slice(0,4) : [];
    }
    function unusedPage() {
      const tops = choicesFor(0), pants = choicesFor(1);
      for (const top of tops) for (const bottom of pants) {
        for (const a of top.colors.length?top.colors:['']) for (const b of bottom.colors.length?bottom.colors:['']) {
          const pair = [selectPiece(top,a),selectPiece(bottom,b)];
          if (!pages?.some(row=>pair.every((q,i)=>q.id===row[i]?.id&&q.color===row[i]?.color))) return pair;
        }
      }
      return null;
    }
    function lookEditor(focus='') {
      const custom = !!pages, rows = pages || automatic();
      const ready = choicesFor(0).length && choicesFor(1).length;
      const hero = $('[name=featured]');
      hero.disabled = custom;
      $('.m-custom-note').hidden = !custom;
      const piece = (item,i,slot)=>{
        const p=garment(item.id);
        const img=p && (Object.hasOwn(p.colorImages||{},item.color)&&p.colorImages[item.color] || p.images[0]);
        const choices=choicesFor(slot).map(q=>[q.id,q.name]);
        if (!choices.some(([id])=>id===item.id)) choices.unshift([item.id,p?.name||'已移除，請重選']);
        const colors=p?.colors.length?p.colors.map(c=>[c,c]):[['','單色']];
        const field = (label,kind,list,value)=>`<select aria-label="第 ${i+1} 頁${categories[slot]}${label}" data-look="${kind}" data-page="${i}" data-slot="${slot}" ${kind==='color'&&list.length===1?'disabled':''}>${options(list,value)}</select>`;
        return `<div class="m-piece">${img?`<img alt="" src="${src(img)}">`:'<span></span>'}<div>
          <small>${esc(custom?categories[slot]:p?.category)}</small>
          ${custom?field('款式','id',choices,item.id)+field('顏色','color',colors,item.color):`<strong>${esc(p?.name)}</strong><small>${esc(item.color||'單色')}</small>`}
        </div></div>`;
      };
      const draw = (row,i)=>{
        const inactive=custom && row.some((item,s)=>{const p=garment(item.id);return !pickable(p)||p.category!==categories[s];});
        const move = (act,title,disabled)=>`<button type="button" data-act="look-${act}" data-n="${i}" aria-label="${title}第 ${i+1} 頁" ${disabled?'disabled':''}>${icon(act)}</button>`;
        return `<li><div class="m-order"><span>第 ${i+1} 頁</span>${inactive?'<small>此頁暫停展示，請換款或恢復收單</small>':''}
          ${custom?`<div>${move('up','上移',i===0)}${move('down','下移',i===rows.length-1)}${move('close','移除',false)}</div>`:''}</div>
          <div class="m-pair">${row.map((item,s)=>piece(item,i,s)).join('')}</div></li>`;
      };
      $('.m-looks').innerHTML=`
        <div class="m-look-heading"><h2>私服誌</h2><div role="group" aria-label="搭配模式">
          <button type="button" data-act="look-auto" aria-pressed="${!custom}">自動搭配</button>
          <button type="button" data-act="look-custom" aria-pressed="${custom}" ${!ready&&!stash&&!custom?'disabled':''}>自己搭</button>
        </div></div>
        <p class="m-hint">${custom?'每頁選一件上衣和一件褲款，最多四頁。若所有頁面都無法展示，前台會自動搭配。':ready?'依主打款產生穿搭。選「自己搭」可從現有的上下身組合開始改款、換色。':'至少開放一件上衣及一件褲款，就能自行搭配。'}</p>
        <ol>${rows.map(draw).join('')}</ol>
        ${custom?`<button class="m-outline" type="button" data-act="look-add" ${rows.length>=4||!unusedPage()?'disabled':''}>${icon('add')}新增穿搭（${rows.length}/4）</button>`:''}`;
      if (focus) $(focus)?.focus({preventScroll:true});
    }
    function profilePanel() {
      cover = current.cover;
      pages = current.looks?.length ? clone(current.looks).map(row=>row.map(item=>garment(item.id)?selectPiece(garment(item.id),item.color):item)) : null;
      stash = null;
      return `<div class="m-title"><h1>私服誌與封面</h1></div>
        <form class="m-profile">
          <div class="m-preview"><img src="${src(cover)}" alt="目前封面預覽"></div>
          <div class="m-stack">
            <div>
              <div class="m-buttons">${imageInput}
                <button type="button" class="m-outline" data-act="upload">${icon('photo')}更換封面</button>
                <button type="button" class="m-plain" data-act="default">使用原圖</button>
              </div><small>建議使用主體置中的 JPG、PNG 或 WebP，單張上限 20 MB。</small>
            </div>
            <div><label>主打款式<select name="featured">${options(current.products.filter(p=>!p.hidden).map(p=>[p.id,p.name]),current.featured)}</select></label>
            <small class="m-custom-note" hidden>私服誌正在使用自訂穿搭，切回自動搭配後才會採用主打款。</small></div>
            <label>關於選品室<textarea name="intro" rows="4" maxlength="120" required>${esc(current.intro)}</textarea></label>
          </div>
          <section class="m-looks" aria-label="私服誌編排"></section>
          <div class="m-actions"><button type="submit" class="m-solid">儲存私服誌與封面</button></div>
        </form>`;
    }
    function render() {
      all('.m-nav button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===tab)));
      panel.innerHTML = [productsPanel,shopsPanel,profilePanel][tab]();
      if(tab===2) lookEditor();
    }
    let editing, product;
    function photoList() {
      const cards = product.images.map((img,i)=>`
        <li>
          <button type="button" class="m-thumb" data-act="first" data-n="${i}" aria-label="${i===0?'目前首圖':'設為首圖'}，第 ${i+1} 張" aria-pressed="${i===0}">
            <img src="${src(img)}" alt=""><span>${i===0?'首圖':'第 '+(i+1)+' 張'}</span>
          </button>
          <button type="button" class="m-remove" data-act="remove" data-n="${i}" aria-label="移除第 ${i+1} 張">${icon('close')}</button>
        </li>`).join('');
      $('.m-photos',dialog).innerHTML = cards || '<li class="m-photo-empty">先加一張照片作為商品首圖。</li>';
      colorMapping();
    }
    function colorMapping() {
      const colors = values($('input[name=colors]',dialog).value);
      const block = $('.m-colors',dialog);
      const choices = [['','首圖'], ...product.images.map((f,i)=>[String(i),'第 '+(i+1)+' 張'])];
      block.hidden = !colors.length || product.images.length<2;
      block.innerHTML = colors.map(c=>{
        const index = product.images.indexOf(product.colorImages[c]);
        return `<label>${esc(c)}<select data-color="${esc(c)}">${options(choices,index<0?'':String(index))}</select></label>`;
      }).join('');
      $('.m-map',dialog).hidden = block.hidden;
    }
    function edit(i) {
      editing = i;
      const isNew = i === -1;
      product = isNew ? {
        id:'item-'+Date.now().toString(36), name:'', shop:scope||Object.keys(current.shops)[0],
        category:'上衣', price:'', images:[], colors:[], sizes:[], colorImages:{}, chart:null
      } : clone(current.products[i]);
      const p = product;
      p.colorImages = Object.assign(Object.create(null),p.colorImages);
      dialog.innerHTML = `
        <form class="m-product">
          <div class="m-dialog-top">
            <h2 id="m-edit-title">${isNew?'新增款式':'編輯款式'}</h2>
            <button type="button" data-act="cancel" aria-label="關閉編輯">${icon('close')}</button>
          </div>
          <div class="m-fields">
            <div>
              <div class="m-label m-photo-label">商品照片<button type="button" data-act="upload">${icon('add')}加照片</button></div>${imageInput}
              <ul class="m-photos"></ul>
              <small>點照片設為首圖。JPG、PNG 或 WebP，每張上限 20 MB。</small>
            </div>
            <div class="m-two">
              <label>款式名稱<input name="title" required maxlength="48" value="${esc(p.name)}"></label>
              <label>單價（NT$）<input name="price" type="number" inputmode="numeric" min="1" step="1" max="999999" required value="${esc(p.price)}"></label>
              <label>賣場<select name="shop">${options(Object.entries(current.shops).map(([key,s])=>[key,s.name]),p.shop)}</select></label>
              <label>分類<select name="category">${options(category.map(c=>[c,c]),p.category||'其他')}</select></label>
              <label>顏色<input name="colors" maxlength="120" placeholder="例：黑、藏藍" value="${esc(p.colors.join('、'))}"></label>
              <label>尺寸<input name="sizes" maxlength="100" placeholder="例：S、M、L" value="${esc(p.sizes.join('、'))}"></label>
            </div>
            <small>多個規格用頓號或逗號分隔，無選項可留白。${p.chart?'展示尺寸表僅供參考，修改選項不會改動表格。':''}</small>
            <details class="m-map"><summary>各顏色對應照片</summary><div class="m-colors"></div></details>
            <div class="m-two m-publish">
              <label>收單日（台灣時間，含當日）<input type="date" name="until" max="9999-12-31" value="${esc(p.until)}"></label>
              <div>
                <label class="m-check"><input name="pause" type="checkbox" ${p.paused?'checked':''}>暫停這一款</label>
                <label class="m-check"><input name="hide" type="checkbox" ${p.hidden?'checked':''}>從前台隱藏</label>
              </div>
            </div>
            <div class="m-result"><span aria-live="polite"></span><button type="button" data-act="clear-date">取消期限</button></div>
          </div>
          <div class="m-dialog-actions">
            <div class="m-feedback" role="alert" hidden></div>
            <div class="m-actions">
              ${!isNew && p.id.startsWith('item-')?'<button type="button" class="m-delete" data-act="delete">刪除自訂款</button>':''}
              <button type="button" data-act="cancel">取消</button>
              <button type="submit" class="m-solid">儲存款式</button>
            </div>
          </div>
        </form>`;
      photoList();
      previewAvailability();
      toast.hidden = true;
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    function previewAvailability() {
      const fields = $('form',dialog).elements;
      const draft = { until:fields.until.value, hidden:fields.hide.checked, paused:fields.pause.checked };
      const state = openName(draft,current.shops[fields.shop.value]);
      const detail = draft.until ? (deadline(draft.until)||draft.until+' 截止') : '未設截止日';
      $('.m-result span',dialog).textContent = state==='展示中'?'前台可選，'+detail:state==='已隱藏'?'儲存後不會在前台展示':state+'，前台暫不可選';
      $('.m-result button',dialog).disabled = !draft.until;
    }
    function closeEditor() {
      if (busy || !confirmDiscard()) return;
      dirty = false;
      dialog.close();
    }
    function finishEdit(next) {
      const visible = next.products.filter(p=>!p.hidden);
      if (!visible.length) return announce('請至少保留一款在前台展示。',true);
      const change = !visible.some(p=>p.id===next.featured);
      if (change) next.featured = visible[0].id;
      const index = editing === -1 ? next.products.length-1 : Math.min(editing,next.products.length-1);
      if (scope && next.products.length>=current.products.length && next.products[index].shop!==scope) scope='';
      return persist(next,change?'已儲存，主打款改為「'+visible[0].name+'」':'已儲存選品',`.m-item[data-n="${index}"]`);
    }
    dialog.addEventListener('cancel',event=> { event.preventDefault(); closeEditor(); });
    dialog.addEventListener('close',()=>{ if (!dialog.open) { dialog.replaceChildren(); product = null; } });
    root.addEventListener('click',event=>{
      const button = event.target.closest('button[data-act]');
      if (!button || busy) return;
      const act = button.dataset.act, i = Number(button.dataset.n);
      if (act==='home' && confirmDiscard()) return go('home');
      if (act==='tab' && i!==tab && confirmDiscard()) {
        dirty = false;
        tab = i;
        render();
      }
      if (act==='add') return edit(-1);
      if (act==='edit') return edit(i);
      if (act.startsWith('look-')) {
        let focus = '';
        if (act==='look-custom' && !pages) {
          pages = stash || automatic().filter(row=>row.length===2 && row.every((v,j)=>garment(v.id)?.category===categories[j])).map(row=>clone(row));
          if (!pages.length) {
            const pair=unusedPage();
            if (!pair) { pages=null; return; }
            pages.push(pair);
          }
        } else if (act==='look-auto' && pages) {
          stash=pages;
          pages=null;
        } else if (act==='look-add' && pages?.length<4) {
          const pair=unusedPage();
          if (!pair) return;
          pages.push(pair);
          focus=`[data-look=id][data-page="${pages.length-1}"]`;
        } else if (act==='look-close') {
          if (pages.length===1 && !window.confirm('移除最後一頁後將改為自動搭配，確定移除嗎？')) return;
          pages.splice(i,1);
          if (!pages.length) {pages=null;stash=null;}
        } else if (act==='look-up'||act==='look-down') {
          const dest=i+(act==='look-up'?-1:1);
          [pages[i],pages[dest]]=[pages[dest],pages[i]];
          focus=`[data-look=id][data-page="${dest}"]`;
        } else return;
        dirty=true;
        lookEditor(focus);
        if(focus) $(focus)?.closest('li')?.scrollIntoView({block:'nearest'});
        return;
      }
      if (act==='scope') {
        scope = button.dataset.key;
        render();
        all('[data-act=scope]').find(b=>b.dataset.key===scope)?.focus({preventScroll:true});
      }
      if (act==='feature') {
        const next = clone(current);
        const item = next.products[i];
        if (next.featured===item.id) return announce('這款已是首頁主打');
        if (item.hidden) return;
        next.featured = item.id;
        return persist(next,next.looks?.length?'已更新主打款，切回自動搭配後生效':'主打已換成「'+item.name+'」',`.m-feature[data-n="${i}"]`);
      }
      if (act==='clear-date') {
        $('input[name=until]',dialog).value = '';
        dirty = true;
        previewAvailability();
      }
      if (act==='up'||act==='down') {
        const next = clone(current);
        const slots = orderedSlots();
        const destination = slots.indexOf(i)+(act==='up'?-1:1);
        const other = slots[destination];
        if (!next.products[other]) return;
        [next.products[i],next.products[other]] = [next.products[other],next.products[i]];
        return persist(next,'已移至第 '+(destination+1)+' 位',`.m-item[data-n="${other}"]`);
      }
      if (act==='reset' && window.confirm('還原全部示範資料？這個瀏覽器裡的選品、照片與開團設定都會回到初始版本。')) {
        scope = '';
        return persist(null,'已還原示範資料','',true);
      }
      if (act==='cancel') return closeEditor();
      if (act==='delete' && window.confirm('確定刪除「'+product.name+'」與這一款的照片？')) {
        const next = clone(current);
        next.products.splice(editing,1);
        return finishEdit(next);
      }
      if (act==='upload') return $('.m-file',button.closest('form')).click();
      if (act==='default') {
        cover = 'issue.svg';
        $('.m-preview img').src = image(cover);
        dirty = true;
      }
      if (act==='first'||act==='remove') {
        if (act==='first' && !i) return;
        const photo = product.images.splice(i,1)[0];
        if (act==='first') product.images.unshift(photo);
        dirty = true;
        photoList();
        ($('.m-thumb',dialog)||$('[data-act=upload]',dialog)).focus();
      }
    });
    root.addEventListener('input',event=>{
      if (!event.target.matches('.m-file')) dirty = true;
      if (event.target.name==='colors') colorMapping();
      if (event.target.setCustomValidity) event.target.setCustomValidity('');
    });
    root.addEventListener('change',async event=>{
      const el = event.target;
      if (el.name==='featured') lookEditor();
      if (el.dataset.look && pages) {
        const {page,slot,look}=el.dataset;
        const item=pages[page][slot];
        pages[page][slot] = look==='id'? selectPiece(garment(el.value),item.color) : {...item,color:el.value};
        dirty=true;
        lookEditor(`[data-look="${look}"][data-page="${page}"][data-slot="${slot}"]`);
        return;
      }
      if (dialog.open && ['shop','until','pause','hide'].includes(el.name)) previewAvailability();
      if (el.closest('.m-shops') && el.type==='checkbox') {
        const key = Object.keys(current.shops)[Number(el.name.slice(5))];
        const summary = shopSummary({ paused:el.checked },current.products.filter(p=>p.shop===key));
        $('.m-shop-summary span',el.closest('.m-shop')).textContent = summary+(!!current.shops[key].paused===el.checked?'':' · 待儲存');
      }
      if (el.hasAttribute('data-color')) {
        product.colorImages[el.dataset.color] = el.value==='' ? null : product.images[Number(el.value)];
        dirty = true;
      }
      if (!el.matches('.m-file') || busy || !el.files.length) return;
      const file = el.files[0];
      el.value = '';
      lock(true);
      try {
        const pic = await readPhoto(file);
        if (dialog.open) {
          product.images.push(pic);
          photoList();
          $('.m-feedback',dialog).hidden = true;
          const list = $('.m-photos',dialog);
          list.scrollLeft = list.scrollWidth;
        } else {
          cover = pic;
          $('.m-preview img').src = pic;
        }
        dirty = true;
      } catch {
        announce('無法讀取這張照片，請選擇 20 MB 內的 JPG、PNG 或 WebP。',true);
      } finally { lock(false); }
    });
    root.addEventListener('submit',event=>{
      event.preventDefault();
      if (busy) return;
      const form = event.target, f = form.elements;
      const field = name => f.namedItem(name);
      const next = clone(current);
      for (const el of all('[required]',form)) {
        if (!el.value.trim()) {
          el.setCustomValidity('請填寫這個欄位。');
          el.reportValidity();
          return;
        }
      }
      if (form.matches('.m-profile')) {
        next.cover = cover;
        next.intro = field('intro').value.trim();
        next.featured = field('featured').value;
        next.looks=pages ? clone(pages) : null;
        return persist(next,'已儲存私服誌、封面與簡介');
      }
      if (form.matches('.m-shops')) {
        Object.values(next.shops).forEach((shop,i)=>{
          shop.shipping = field('shipping'+i).value.trim();
          shop.paused = field('pause'+i).checked;
        });
        return persist(next,'已儲存開團設定');
      }
      if (!product.images.length) return announce('請至少加入一張商品照片。',true);
      const shop = field('shop').value;
      const colors = values(field('colors').value);
      if (colors.some(c=>['constructor','prototype','__proto__','toString','valueOf'].includes(c))) {
        return announce('請改用其他顏色名稱。',true);
      }
      const updated = {
        ...product, name:field('title').value.trim(), price:Number(field('price').value),
        shop, url:next.shops[shop].url, category:field('category').value,
        colors, sizes:values(field('sizes').value),
        colorImages:Object.fromEntries(colors.filter(c=>product.images.includes(product.colorImages[c])).map(c=>[c,product.colorImages[c]])),
        until:field('until').value, hidden:field('hide').checked, paused:field('pause').checked
      };
      if (editing===-1) next.products.push(updated);
      else next.products[editing] = updated;
      return finishEdit(next);
    });
    render();
  };
})();


