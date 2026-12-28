(() => {
  const photos = [
    ['blue','羅紋背心・霧藍','插圖示範霧藍背心，配同色短裙與白襪'],
    ['cream','羅紋背心・奶杏','奶杏羅紋背心配水藍針織外套與白裙'],
    ['flower','春日小碎花','碎花背心配米白裙的鏡前穿搭'],
    ['detail1','藍、杏兩色平拍','霧藍與奶杏兩件背心的肩帶與版型'],
    ['detail2','胸墊與內裡','翻開藍色背心，展示內裡與胸墊'],
    ['detail3','蕾絲與印花','羅紋圖案、領口蕾絲與蝴蝶結細節']
  ];
  // Keys are the sum of blue (1), cream (2) and floral (4).
  const specs = ['', '霧藍單件','奶杏單件','霧藍與奶杏','碎花單件','碎花與霧藍','碎花與奶杏','三件組'];
  const names = ['霧藍','奶杏','小碎花'];
  const money = n => 'NT$ ' + n.toLocaleString('zh-TW');
  const arrow = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  const tick = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m4 10 4 4 8-9"/></svg>';

  window.renderPicks = (root, shop) => {
    const host = document.createElement('section');
    host.className = 'fm-picks';
    const find = q => host.querySelector(q);
    const all = q => [...host.querySelectorAll(q)];
    const opened = shop.open === true;
    let url = '';
    try {
      const target = new URL(shop.url);
      if (target.origin === 'https://myship.7-11.com.tw' && !target.username && !target.password) url = target.href;
    } catch {}
    const prices = [490,880,1190].map((base, i) => {
      const amount = Number(shop.prices?.[i]);
      return Number.isSafeInteger(amount) && amount > 0 ? amount : base;
    });
    host.innerHTML = `
      <div class="jp-gallery">
        <div class="jp-strip" role="group" aria-label="實穿與細節照片">
          ${photos.map(([,name]) => `<button type="button" aria-label="看${name}"><img alt=""></button>`).join('')}
        </div>
        <figure>
          <div class="jp-photo"><img></div>
          <figcaption aria-live="polite"><span></span><i></i></figcaption>
        </figure>
      </div>
      <div class="jp-panel">
        <h1></h1>
        <p class="jp-lede">${opened ? '羅紋背心和春日碎花，三款都附胸墊。' : '本團已結束，還可以翻看款式與細節照。'}</p>
        ${opened ? `
          <div class="jp-prices">${prices.map((price,i) => `<div>${['單件','任兩款','三款各一'][i]}<strong>${money(price)}</strong></div>`).join('')}</div>
          <div class="jp-controls"><span>選款，可複選</span><button type="button" class="jp-all">全選三款</button></div>
          <div class="jp-options" role="group" aria-label="每款限選一件">
            ${names.map((name,i) => `<button type="button" class="jp-choice"><span class="jp-swatch jp-s${i}"><img alt=""></span>${name}<span class="jp-tick">${tick}</span></button>`).join('')}
          </div>
          <div class="jp-total" aria-live="polite"><span></span><strong></strong></div>
          <div class="jp-actions">
            <button type="button" class="jp-copy">複製規格名稱</button>
            ${url ? `<a rel="noopener noreferrer" target="_blank">前往賣貨便${arrow}</a>` : '<span>賣場連結待更新</span>'}
          </div>
          <p class="jp-note" role="status"></p>
          <input type="text" aria-label="賣場規格名稱，請手動複製" readonly hidden>
        ` : ''}
        <details ${opened ? '' : 'open'}>
          <summary>尺寸與細節</summary>
          <p>衣長 33　胸圍 58　腰圍 52</p>
          <p>三款都附胸墊。尺寸依賣場標示，挑選前請向賣家確認量法。</p>
        </details>
      </div>`;
    find('h1').textContent = shop.name;
    const thumbs = all('.jp-strip button');
    const hero = find('.jp-photo img');
    let current = -1;
    function show(index) {
      index = (index + photos.length) % photos.length;
      if (index === current) return;
      const animate = current !== -1 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      current = index;
      const [id, caption, alt] = photos[index];
      hero.alt = alt;
      hero.src = window.photo(id);
      if (animate && hero.animate) {
        hero.getAnimations().forEach(a => a.cancel());
        hero.animate([{opacity: .75, transform:'scale(1.035)'}, {opacity:1, transform:'scale(1)'}],
          {duration:350, easing:'cubic-bezier(.2,.75,.15,1)'});
      }
      find('figcaption span').textContent = caption;
      find('figcaption i').textContent = String(index+1).padStart(2,'0') + ' / 06';
      thumbs.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    thumbs.forEach((button,i) => {
      button.querySelector('img').src = window.photo(photos[i][0]);
      button.onclick = () => show(i);
    });
    let start = null;
    hero.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
    hero.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy)*1.5)) show(current - Math.sign(dx));
      start = null;
    });
    show(0);
    root.replaceChildren(host);
    if (!opened) return;
    if (url) find('.jp-actions a').href = url;
    const choices = all('.jp-choice');
    const note = find('.jp-note');
    const copy = find('.jp-copy');
    const manual = find('input');
    let mask = 1;
    function update() {
      const included = names.filter((_,i) => mask & (1<<i));
      const count = included.length;
      choices.forEach((b,i) => b.setAttribute('aria-pressed', String(!!(mask & (1<<i)))));
      find('.jp-all').textContent = mask === 7 ? '全部取消' : '全選三款';
      find('.jp-total span').textContent = count ? included.join('、') + '　共 ' + count + ' 件' : '請先選款';
      find('.jp-total strong').textContent = money(prices[count-1] || 0);
      note.textContent = '需到賣貨便重新選款，售價與庫存以賣場為準。';
      copy.disabled = !count;
      manual.hidden = true;
    }
    choices.forEach((button,i) => {
      button.querySelector('img').src = window.photo(['detail3','detail3','flower'][i]);
      button.onclick = () => {
        mask ^= 1<<i;
        if (mask & (1<<i)) show(i);
        else if (mask && current === i) show(names.findIndex((_,n) => mask & (1<<n)));
        update();
      };
    });
    find('.jp-all').onclick = () => { mask = mask === 7 ? 0 : 7; update(); };
    copy.onclick = async () => {
      const value = specs[mask];
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        if (specs[mask] === value) note.textContent = '已複製「' + value + '」。請到賣場選擇相同規格。';
      } catch {
        if (specs[mask] !== value) return;
        manual.value = value;
        manual.hidden = false;
        manual.select();
        note.textContent = '請手動複製下方文字，再到賣場選擇相同規格。';
      }
    };
    update();
  };
})();
