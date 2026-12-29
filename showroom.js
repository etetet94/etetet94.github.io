(()=>{
'use strict'
const axis='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
services.push(['3D 場景與產品互動','讓客人旋轉商品、拆開結構，換零件、材質或燈光，邊挑選邊看價格。依裝置提供低負載版本。'],['AI 助理與社群機器人','協助管理訊息、整理待辦和安排提醒，依權限設計審核流程與管理介面。'])
companies.forEach(([i,n])=>{briefs[i][0]=n+'・'+briefs[i][0]})
const legacy=works.map(([id,cat,svc,title,kind,info])=>({id,cat,svc,title,kind,info}))
const forms=briefs.map(([title,fields],i)=>({id:'brief-'+(i+1),cat:4,svc:7,title,kind:'行業工具',info:labDetail(i),terms:fields.join(' ')}))
const rows=[...extraProjects.slice(0,9),...legacy,...extraProjects.slice(9),...forms]
const spot={id:'spot',title:'ET 現貨戰情室',kind:'現貨回測與即時行情',cat:4,svc:6,
 file:'/et-quant-card/spot-lab/',
 info:'回放幣安現貨 120 天的權益與成交筆數，對照手續費、滑價和回撤。切到即時行情查看公開報價。僅展示研究結果，沒有下單功能。',
 terms:'現貨戰情室 Spot Lab 幣安 Binance USDT 高頻交易 量化研究 回測 風控 即時報價 交易成本'}
const granny={id:'hush-granny',title:'阿嬤還在睡',kind:'多人派對遊戲・開發中',cat:5,svc:8,
 file:'studies/hush-granny.html',
 info:'一人抬一邊，誰來看阿嬤？和隊友合搬鋼琴，想辦法避開追兵，把家具平安送上車。看三張地圖的開發中實機畫面。',
 terms:'Hush Granny 阿嬤還在睡 多人連線 合作派對 3D 遊戲 海景豪宅 學校 體育館 Three.js',
 features:['多人合作','物理搬運','潛行追逐']}
rows.push(spot,granny)
extraProjects.push(spot,granny)
const byId=new Map(rows.map(x=>[x.id,x]))
const forId=id=>byId.get(id)
const exhibits={road:'motors',studio:'studio',editorial:'edit'}
for(const [id,dir] of Object.entries(exhibits)){
 const item=forId(id);item.file='exhibits/'+dir+'/index.html'
 choices[id]=()=>openExtra(item)
}
const openExtra=x=>{
 const title=escape(x.title),info=escape(x.info)
 if(x.file){
   reference=x.title
   modal.classList.add('wide')
   const repo=x.repo?'<a target="_blank" rel="noopener noreferrer" href="https://github.com/etetet94/'+x.repo+'">GitHub '+axis+'</a>':''
   const demo=x.file.startsWith('exhibits/')
   const admin=demo?x.file.replace('index.html',x.id==='road'?'admin/':['studio','casting','closet','palette'].includes(x.id)?'admin.html':'#admin'):''
   const controls=demo?'<a href="'+admin+'" target="_blank" rel="noopener noreferrer">管理試用 '+axis+'</a>':''
   const note=demo?'資料僅存本機':x===spot?x.kind:x.file.startsWith('studies/')?x.kind:(x.file.startsWith('edits/')?'匿名試作':'互動試作')
   panel.innerHTML='<div class="glassbar"><b id="modalTitle">'+title+'</b><small>'+escape(note)+'</small>'+repo+controls+'<a target="_blank" rel="noopener noreferrer" href="'+x.file+'">獨立開啟 '+axis+'</a></div><iframe id="sandbox" allowfullscreen title="'+title+'" referrerpolicy="no-referrer" src="'+x.file+'"></iframe>'
 }else if(x.image){
   panel.innerHTML='<a class="proof" href="'+x.image+'" target="_blank" rel="noopener" aria-label="另開原尺寸作品"><img src="'+x.image+'" alt="'+title+'"></a>'+talk(x.svc,title,'設計稿',info)
 }
}
extraProjects.forEach(x=>{choices[x.id]=()=>openExtra(x)})
const voyageLabels={ocean:'航海圖集',crew:'船員編隊','sea-film':'實機影片'}
forId('ocean').file='studies/blackwake.html'
choices.ocean=()=>openExtra(forId('ocean'))
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==q('#sandbox')?.contentWindow||!modal.open)return
 if(e.data==='et-close-film')q('#dismiss').click()
 if(!Object.hasOwn(voyageLabels,modal.dataset.view)||e.data?.type!=='wake:navigate')return
 if(e.data.to==='ask')go('ask',8)
 else if(Object.hasOwn(voyageLabels,e.data.to))go(e.data.to)
})
const favorites=['pc','studio','ocean','beauty','track','affogato','coastal','model','daily','palette','closet','wardrobe','casting','editorial','road','spring','game','markets','caption','cp-wild']
const catalog=[...favorites.map(forId),...rows.filter(r=>!favorites.includes(r.id))]
const series={ocean:['ocean','crew','sea-film'],volley:['volley','translate','rank'],mahjong:['mahjong','mod']}
const owners={}
for(const [id,ids] of Object.entries(series)){
 forId(id).terms=ids.map(k=>forId(k).title+' '+(forId(k).terms||'')).join(' ')
 for(const k of ids){
  owners[k]=id
  const prepare=choices[k]
  choices[k]=(...args)=>{
    prepare(...args)
    if(id==='mahjong'&&k==='mahjong'){
     const related=document.createElement('a')
     related.href='studies/mod.html'
     related.textContent='其他模組規則'
     related.target='_blank';related.rel='noopener'
     panel.querySelector('.glassbar small').append('　',related)
     return
    }
    const tabs=document.createElement('div')
    tabs.className='chapters'
    tabs.innerHTML=ids.map(key=>'<button data-demo="'+key+'" aria-pressed="'+(key===k)+'">'+escape(id==='ocean'?voyageLabels[key]:forId(key).title)+'</button>').join('')
    panel.prepend(tabs)
  }
 }
}
forId('volley').title='Just Volleyball・排球系統'
forId('volley').info='從編隊、候補到社群排位，收錄繁中介面與得分演出。開啟作品可切換各項內容。'
forId('mahjong').title='TaiwanMahjong・麻將系統'
forId('discord').title='Sapphire・Discord 社群機器人'
forId('hunter').title='DataHunter・AI 數據獵手'
forId('volume').title='量化指標・裸 K 量價支壓'
categories[5]='遊戲與互動'
// Keep catalog order stable for existing texture coordinates. Group the games only in the display order.
const exhibit=catalog.filter(x=>x!==granny&&(!owners[x.id]||owners[x.id]===x.id))
exhibit.splice(exhibit.indexOf(forId('ocean'))+1,0,granny)
window.exhibition={rows:exhibit,services,categories,catalog,owners,series}
const scope=[
 [1,'釐清訪客要完成的動作，規劃網站架構、頁面動線與手機操作。可承接介面設計、前端開發、內容管理與既有系統串接。','交付響應式網頁、操作說明及約定的上線設定。'],
 [9,'依產品結構規劃模型、材質、燈光及鏡頭。可製作旋轉、拆解、外觀切換與即時選配，並針對手機調整載入與畫面品質。','交付可嵌入網站的互動場景與整合說明。'],
 [2,'從品牌定位整理標誌、字體、配色與版面規則，延伸至數位版面及印刷品。也可沿用既有識別，統一不同尺寸與媒介的視覺。','依用途提供向量檔、印刷完稿或數位圖檔。'],
 [3,'整理顧客常見需求，規劃選單層級、圖文按鈕、歡迎訊息與關鍵字回覆。可配合既有服務設計客服轉接和導流流程。','交付選單圖檔、點擊區域設定與回覆文案。'],
 [4,'依發布平台與觀看情境規劃腳本、分鏡及剪輯節奏，處理素材剪接、字卡動畫、聲音平衡與基礎調色。','依約定交付橫式、直式或方形影片與封面。'],
 [5,'處理逐字稿整理、時間軸對齊、中外文對照與斷句，檢查字幕重疊、閱讀速度及畫面遮擋。可配合不同版本統一用語。','交付字幕檔、帶字幕影片或附時間碼的校對清單。'],
 [6,'將營運規則整理成可核對的公式，設計輸入檢查、條件比較、數據圖表與匯出流程。可沿用現有試算表或資料來源。','交付試算工具或儀表板、欄位定義與更新說明。'],
 [7,'盤點從填單、審核到交接的工作流程，建立權限分工、狀態追蹤及異常提醒。可串接既有資料表、排程與通知管道。','交付可操作的表單與管理介面、測試紀錄及維護說明。'],
 [10,'整理可使用的知識來源與對話流程，設定查詢、提醒、人工覆核及轉接規則。依平台授權規劃機器人的操作權限與紀錄方式。','交付助理或機器人、管理設定及操作文件。'],
 [8,'從玩法、操作回饋到關卡與介面製作可測試的版本，也可接手遊戲功能、模組整合與在地化調整。','依開發階段提供可玩版本、操作說明與測試結果。']
]
q('#serviceList').innerHTML=scope.map(([n,detail,delivery],k)=>'<details name="offer"><summary><small>'+String(k+1).padStart(2,'0')+'</small><b>'+services[n][0]+'</b></summary><div><p>'+detail+'</p><p class="deliverable">'+delivery+'</p><button class="solid" data-ask="'+n+'">洽詢這項服務</button></div></details>').join('')
const find=q('#find'),filters=q('#filters'),list=q('#indexList'),more=q('#moreResults')
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·・]/g,'')
rows.splice(0,rows.length,...exhibit)
const labels=rows.map(x=>norm([x.title,x.info,x.terms,x.kind,x.features?.join(' '),categories[x.cat],services[x.svc][0],x.svc===9?'3d rgb 立體':null].join(' ')))
let filter=0,limit=12
const kind=x=>x.kind||(x.file?'互動試作':x.image?'視覺設計':'專案介紹')
filters.innerHTML=categories.map(c=>'<button>'+c+'</button>').join('')
const buttons=all('#filters button')
function results(){
 const term=norm(find.value.trim())
 const selected=rows.filter((x,i)=>(!filter||x.cat===filter)&&labels[i].includes(term))
 q('#number').textContent=selected.length+' 件作品'+(filter||term?'　／　共 '+rows.length+' 件':'')
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(filter===i)))
 list.innerHTML=selected.slice(0,limit).map(x=>'<button class="entry" data-exhibit="'+x.id+'"><small>'+categories[x.cat]+'</small><b>'+escape(x.title)+'</b><span>'+escape(kind(x))+'</span>'+axis+'</button>').join('')
 if(!selected.length){
   list.innerHTML='<div class="zero">沒有符合的作品。<button>清除搜尋與篩選</button></div>'
   q('.zero button').onclick=()=>{filter=0;find.value='';reset();find.focus()}
 }
 more.innerHTML=selected.length>limit?'<button>再看 '+Math.min(18,selected.length-limit)+' 件</button><button>全部展開</button>':''
 ;[...more.children].forEach((b,i)=>b.onclick=()=>{const at=limit;limit+=i?rows.length:18;results();list.children[at]?.focus({preventScroll:true})})
}
function reset(){limit=12;results()}
buttons.forEach((b,i)=>b.onclick=()=>{filter=i;reset()})
find.addEventListener('input',reset)
results()
route()
})()
