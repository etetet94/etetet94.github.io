(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const icon = key => `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${{
      up:'M5 15l7-7 7 7', down:'M5 9l7 7 7-7', add:'M12 4v16M4 12h16', del:'M5 5l14 14M5 19L19 5',
      open:'M5 19L19 5M6 5h13v13', check:'M4 12l5 5L20 6'
    }[key]}"/></svg>`;
  const views = ['作品集', '自我介紹', '私心選物'];

  window.renderAdmin = (root, data, api) => {
    const series = data.series, shop = data.shop, uploads = {}, urls = {};
    let tab = 0, current = series.find(s => !s.hidden) || series[0], dirty = false, busy = '';
    const host = document.createElement('div');
    host.className = 'editor';
    const get = sel => host.querySelector(sel);
    const pic = id => esc(urls[id] || api.photo(id));
    const controller = new AbortController();
    const release = () => {
      for (const src of Object.values(urls)) URL.revokeObjectURL(src);
      controller.abort();
    };
    host.innerHTML = `
      <div class="je-title">
        <h1><i lang="en">Studio</i> 作品編輯台</h1>
        <p>免登入試用。儲存後只會更新此瀏覽器的前台，不會公開發佈。</p>
      </div>
      <div class="je-tabs" role="group" aria-label="選擇編輯項目">
        ${views.map((name,i) => `<button type="button" data-je="tab" data-n="${i}">${name}</button>`).join('')}
      </div>
      <div class="je-body"></div>
      <div class="je-bar">
        <p role="status" aria-live="polite"></p>
        <div class="je-cta">
          <button type="button" data-je="reset">還原範例</button>
          <a href="${esc(api.link('home'))}" class="je-preview">預覽前台 ${icon('open')}</a>
          <button type="button" data-je="save">儲存變更</button>
        </div>
      </div>`;
    root.replaceChildren(host);
    const observer = new MutationObserver(() => {
      if (!host.isConnected) { observer.disconnect(); release(); }
    });
    observer.observe(root, {childList:true});
    const notice = (msg, error = false) => {
      const el = get('.je-bar p');
      el.classList.toggle('je-error', error);
      el.textContent = msg || busy || (dirty ? '還有變更尚未儲存' : '已載入本機內容');
      get('[data-je="save"]').disabled = !!busy || !dirty;
      get('[data-je="reset"]').disabled = !!busy;
      get('.je-tabs').inert = get('.je-body').inert = !!busy;
    };
    const changed = () => { dirty = true; notice(); };
    const fail = msg => notice(msg, true);
    const field = (name, label, value, max, rows = 0) =>
      `<label class="je-field">${label}${rows
        ? `<textarea data-edit="${name}" maxlength="${max}" rows="${rows}">${esc(value)}</textarea>`
        : `<input data-edit="${name}" maxlength="${max}" value="${esc(value)}">`}</label>`;
    function book() {
      const first = series.find(s => !s.hidden);
      return `<div class="je-split">
        <div class="je-list" role="group" aria-label="編排系列">
          ${series.map((s,i) => `<div class="je-row ${s===current ? 'je-active' : ''}">
            <button type="button" data-je="select" data-n="${i}" aria-pressed="${s===current}">
              <img src="${pic(s.photos[0])}" alt="">
              <span><strong>${esc(s.title || '未命名')}</strong><small>${s.hidden?'已隱藏':s===first?'首頁主圖':esc(s.category)} · ${s.photos.length} 張</small></span>
            </button>
            ${['up','down'].map((dir,j) => `<button type="button" data-je="${dir}" data-n="${i}"
              aria-label="${j?'下':'上'}移第 ${i+1} 組" ${i===(j?series.length-1:0)?'disabled':''}>${icon(dir)}</button>`).join('')}
          </div>`).join('')}
          <p>用箭頭調整順序。排在最前面的可見系列，封面就會出現在首頁。</p>
        </div>
        <div class="je-details">
          <div class="je-heading">
            <h2>系列內容</h2>
            <label class="je-toggle"><input type="checkbox" data-edit="show" ${current.hidden?'':'checked'}>顯示在前台</label>
          </div>
          <div class="je-fields">
            ${field('title','系列名稱',current.title,20)}
            ${field('en','英文名稱',current.en,36)}
          </div>
          ${field('description','作品說明',current.description,180,3)}
          <div class="je-heading">
            <h2>照片</h2>
            <button type="button" data-je="add">${icon('add')} 新增照片</button>
            <input type="file" hidden accept="image/jpeg,image/png,image/webp" multiple>
          </div>
          <p>每張限 8 MB 以內的 JPG、PNG 或 WebP，請使用已獲授權的照片。</p>
          <div class="je-photos">
            ${current.photos.map((id,i) => `<div>
              <img src="${pic(id)}" alt="${esc(current.title)}第 ${i+1} 張">
              <button type="button" data-je="cover" data-n="${i}" ${!i?'disabled':''}>${!i?icon('check')+' 系列封面':'設為封面'}</button>
              ${current.photos.length>1?`<button type="button" data-je="del" data-n="${i}" aria-label="移除第 ${i+1} 張">${icon('del')}</button>`:''}
            </div>`).join('')}
          </div>
        </div>
      </div>`;
    }
    function info() {
      return `<div class="je-feature">
        <img src="${pic(tab===1?'warm':'blue')}" alt="">
        <div>${tab === 1 ? `
          <h2>關於映畫</h2>
          ${field('intro','自我介紹',data.intro,360,7)}
          <p>可以寫下最近喜歡的穿搭、拍攝風格，或想嘗試的合作。</p>` : `
          <div class="je-heading">
            <h2>小背心團購</h2>
            <label class="je-toggle"><input type="checkbox" data-edit="open" ${shop.open?'checked':''}>開放選款</label>
          </div>
          <p>關閉後只展示穿搭，隱藏價格和購買連結。</p>
          ${field('name','團購名稱',shop.name,32)}
          <div class="je-fields je-prices">
            ${['單件','兩款各一','三款各一'].map((label,i)=>`<label class="je-field">${label}（元）
              <input data-edit="price" data-n="${i}" value="${esc(shop.prices[i])}" type="text" inputmode="numeric" maxlength="6">
            </label>`).join('')}
          </div>
          <label class="je-field">賣貨便網址（唯讀）<input readonly value="${esc(shop.url)}"></label>
          <p>價格僅供前台試算，不會修改賣貨便的售價或庫存。</p>`}</div>
      </div>`;
    }
    function draw() {
      host.querySelectorAll('[data-je="tab"]').forEach((button,i) =>
        button.setAttribute('aria-pressed', String(tab===i)));
      get('.je-body').innerHTML = tab===0 ? book() : info();
      const a = get('.je-preview');
      a.href = api.link(['home','about','picks'][tab]);
      a.innerHTML = ['預覽前台','預覽介紹','預覽選物'][tab]+icon('open');
      notice();
    }
    function validate() {
      const focus = (index, name, msg, s) => {
        tab=index;
        if (s) current=s;
        draw();
        const control = host.querySelectorAll('[data-edit]')[name];
        control?.focus();
        fail(msg);
        return false;
      };
      for(const s of series) {
        if (!s.title.trim()) return focus(0,1,'請填寫系列名稱。',s);
        if (!s.en.trim()) return focus(0,2,'請填寫英文名稱。',s);
      }
      if(!data.intro.trim()) return focus(1,0,'請填寫自我介紹。');
      if(!shop.name.trim()) return focus(2,1,'請填寫團購名稱。');
      const bad = shop.prices.findIndex(price=>!/^\d{1,6}$/.test(String(price)) || Number(price)<1);
      if(bad!==-1) return focus(2,bad+2,'請填入 1 至 999999 的整數價格。');
      shop.prices = shop.prices.map(Number);
      return true;
    }
    async function addFiles(files) {
      if(!files.length) return;
      if(files.length+current.photos.length>16) return fail('每組最多 16 張，請減少選取數量。');
      busy='正在檢查照片…'; notice();
      const ready = [];
      try {
        for(const file of files) {
          if(file.size>8*1024*1024 || !['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error();
          const url=URL.createObjectURL(file);
          ready.push({file,url});
          const image=new Image();
          image.src=url;
          await image.decode();
        }
        if(!host.isConnected) throw Error();
        for(const {file,url} of ready) {
          const id='local-'+crypto.randomUUID();
          current.photos.push(id);
          uploads[id]=file;
          urls[id]=url;
        }
        busy=''; changed(); draw();
        notice(`已加入 ${ready.length} 張照片，請儲存變更。`);
      } catch {
        for (const {url} of ready) URL.revokeObjectURL(url);
        busy=''; fail('無法加入照片，請確認格式、檔案大小或圖片是否損毀。');
      }
    }
    host.addEventListener('input', ({target:t}) => {
      const key = t.dataset.edit;
      if(!key || busy) return;
      if(key==='show') {
        if(!t.checked && series.filter(s=>!s.hidden).length===1) {
          t.checked=true; return fail('請至少保留一組作品顯示在前台。');
        }
        current.hidden=!t.checked;
        changed(); draw(); get('[data-edit="show"]').focus(); return;
      }
      if(key==='intro') data.intro=t.value;
      else if(key==='open') shop.open=t.checked;
      else if(key==='name') shop.name=t.value;
      else if(key==='price') shop.prices[Number(t.dataset.n)]=t.value;
      else if(['title','en','description'].includes(key)) {
        current[key]=t.value;
        if(key==='title') get('.je-active strong').textContent=t.value || '未命名';
      }
      changed();
    });
    host.addEventListener('change', ({target:t}) => {
      if(t.type==='file' && !busy) {
        const files=Array.from(t.files);
        t.value='';
        addFiles(files);
      }
    });
    host.addEventListener('click', async e => {
      const button = e.target.closest('[data-je]');
      if(!button || busy) return;
      const key = button.dataset.je, n=Number(button.dataset.n);
      if(key==='tab') { tab=n; draw(); return; }
      if(key==='select') {
        current=series[n]; draw();
        if(matchMedia('(max-width: 760px)').matches) get('.je-details').scrollIntoView({block:'start'});
        else get('.je-active button').focus({preventScroll:true});
        return;
      }
      if(key==='add') return get('input[type="file"]').click();
      if(key==='save' || key==='reset') {
        const reset=key==='reset';
        if(reset && !confirm('還原全部範例內容？這會清空此瀏覽器的選片夾，並移除編輯紀錄和新增照片。')) return;
        if(!reset && !validate()) return;
        busy=reset?'還原中…':'儲存中…'; notice();
        try {
          if(reset) await api.reset();
          else await api.save(data,uploads);
          busy=''; dirty=false; notice(reset?'已還原範例':'已儲存至此瀏覽器');
        } catch {
          busy=''; fail('未能寫入本機，請確認瀏覽器允許儲存，或減少照片後再試。');
        }
        return;
      }
      if(key==='up' || key==='down') {
        current=series[n];
        series.splice(n,1);
        series.splice(n+(key==='up'?-1:1),0,current);
      } else if(key==='cover') {
        current.photos.unshift(current.photos.splice(n,1)[0]);
      } else if(key==='del') {
        if(current.photos.length<2 || !confirm('從這組作品移除這張照片？儲存後才會更新前台。')) return;
        const id=current.photos.splice(n,1)[0];
        if(urls[id]) { URL.revokeObjectURL(urls[id]); delete urls[id]; delete uploads[id]; }
      } else return;
      changed(); draw();
      if(key==='up' || key==='down') get('.je-active button').focus({preventScroll:true});
    });
    document.addEventListener('click', e => {
      if(!host.isConnected || !e.target.closest('a[href]') || e.target.closest('a[target="_blank"]')) return;
      if (busy || (dirty && !confirm('離開將放棄未儲存的變更。確定離開嗎？'))) {
        e.preventDefault(); e.stopImmediatePropagation();
      }
    }, {capture:true, signal:controller.signal});
    window.addEventListener('beforeunload', e => {
      if(host.isConnected && dirty) {e.preventDefault();e.returnValue=true;}
    }, {signal:controller.signal});
    draw();
  };
})();
