const companies=[[1,"Honey Villa"],[2,"LA ONE"],[5,"MIX LAB"],[6,"OwlStay 故事所"],[7,"SWEETFULL"],[8,"冉冉民宿"],[9,"創八製衣"],[10,"台北外燴"],[11,"吉茂印刷庇護工場"],[13,"喜森 Seasonbloom"],[14,"夢尋活動佈置工坊"],[15,"奇野軒"],[16,"好䒤花藝"],[17,"展億活動整合"],[18,"展彥印刷"],[20,"日光行銷工作室"],[21,"曬曬影向"],[22,"東港味益"],[23,"森果香 moricaca"],[24,"植香藝室"],[25,"灣客棧"],[26,"焦點快印"],[27,"玉屋 TAMAYA"],[28,"癮燒精食"],[29,"禧花 Maison Fleur"],[30,"立陽鴻"],[31,"緯盛數位影像輸出中心"],[32,"花草說花藝"],[33,"茁茁陶"],[34,"萬花嬉春"],[35,"賽先生科學工廠"],[36,"鑫宥團體服"],[37,"鑫辰包車"],[38,"高杰設計"],[39,"龍德數位科技"],[40,"台灣興隆毛巾"],[41,"大億毛巾"],[42,"穎可達咖啡"],[43,"金士曼咖啡"],[44,"盛力數位印刷"],[45,"正隆特殊印刷廠"],[46,"好想工作室"],[47,"冠誼美術印刷"],[49,"高鑫實業有限公司"]], extraProjects=[
 {
  "id": "pc",
  "title": "3D 客製電腦配單",
  "info": "旋轉機殼、拆解結構、切換 RGB 和零件。價格與機型為展示範例。",
  "cat": 1,
  "svc": 9,
  "file": "build/index.html",
  "kind": "3D 互動網站"
 },
 {
  "id": "casting",
  "title": "拍攝邀約與檔期",
  "info": "從選片、拍攝需求到檔期確認，切換中英語言，體驗收件與回覆。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/casting/index.html",
  "kind": "互動網站"
 },
 {
  "id": "closet",
  "title": "穿搭衣櫥",
  "info": "用穿搭情境整理服飾，讓看照片的人能接著找單品。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/closet/index.html",
  "kind": "互動網站"
 },
 {
  "id": "palette",
  "title": "色彩日記",
  "info": "用色調串起不同拍攝系列，讓品牌從喜歡的畫面開始談合作。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/palette/index.html",
  "kind": "互動網站"
 },
 {
  "id": "beauty",
  "title": "美妝放映室",
  "info": "依妝容查找單品、收藏至化妝包，選擇拍攝主題並建立合作草稿。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/beauty/index.html",
  "kind": "互動網站"
 },
 {
  "id": "track",
  "title": "重機賽道日",
  "info": "把車主寫真、揪團和騎乘裝備放在同一個入口，分開處理活動與選物。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/track/index.html",
  "kind": "互動網站"
 },
 {
  "id": "model",
  "title": "時裝模特兒作品簿",
  "info": "讓品牌依拍攝風格挑選作品，從形象企劃延伸到選品合作。",
  "cat": 1,
  "svc": 1,
  "file": "exhibits/model/index.html",
  "kind": "互動網站"
 },
 {
  "id": "wardrobe",
  "title": "穿搭連線與選品",
  "info": "翻閱穿搭誌、比較褲長，收藏搭配並試算選款清單。管理室可調整價格、收單日期和封面。",
  "cat": 1,
  "svc": 1,
  "file": "look/index.html",
  "kind": "互動網站"
 },
 {
  "id": "daily",
  "title": "日常、攝影與服飾",
  "info": "整合生活紀錄、平面攝影和服飾店，讓訪客直接進入自己需要的服務。",
  "cat": 1,
  "svc": 1,
  "file": "edits/daily.html",
  "kind": "互動網站"
 },
 {
  "id": "assist",
  "title": "AI 高齡生活助理",
  "cat": 4,
  "svc": 10,
  "info": "以語音輸入、朗讀、提醒和家屬狀態為中心，整理長者和家人各自需要的介面。",
  "repo": "elderly-ai-assistant",
  "kind": "助理操作重現",
  "features": [
   "語音與朗讀",
   "日程提醒",
   "PWA 離線快取"
  ],
  "file": "studies/assist.html",
  "terms": ""
 },
 {
  "id": "mahjong",
  "title": "TaiwanMahjong・麻將系統",
  "cat": 5,
  "svc": 8,
  "info": "用測試介面操作 TaiwanMahjong 1.2.1 原版 Java 外掛。發牌、摸打與電腦出牌由原引擎執行，畫面取自測試端，未錄製 Minecraft 遊戲畫面。",
  "repo": "TaiwanMahjong",
  "kind": "引擎測試實錄",
  "features": [
   "台麻摸打",
   "切換日麻"
  ],
  "file": "studies/mahjong.html",
  "terms": "麻將系統 台麻 日麻",
  "recording": true
 },
 {
  "id": "translate",
  "title": "Just Volleyball・繁中模組",
  "cat": 5,
  "svc": 8,
  "info": "原模組收錄 1,620 組繁中翻譯。切換語言對照其中 20 組詞條，試看球跡和得分演出。",
  "repo": "just-volleyball-zh-tw",
  "kind": "繁中介面示範",
  "features": [
   "繁中在地化",
   "軌跡樣式",
   "得分演出"
  ],
  "file": "studies/translate.html",
  "terms": ""
 },
 {
  "id": "hunter",
  "title": "DataHunter・AI 數據獵手",
  "cat": 4,
  "svc": 6,
  "info": "在原版訪客頁切換漲跌警報，依共振與次數排序，打開兩個幣種的觸發紀錄。離線查閱後端產出的歷史資料，未接即時行情。",
  "repo": "datahunter",
  "kind": "歷史警報實錄",
  "features": [
   "漲跌篩選",
   "共振排序",
   "歷史明細"
  ],
  "file": "studies/hunter.html",
  "terms": "AI數據獵手",
  "recording": true
 },
 {
  "id": "materials",
  "title": "AI 國際物料趨勢平台",
  "cat": 4,
  "svc": 6,
  "info": "在原版工作台縮放、平移黃金 K 線，切換型態與支撐壓力標記，繪製趨勢線。畫面使用 TMGM 的 XAUUSD 歷史資料，未接即時行情。",
  "repo": "ai-material-platform",
  "kind": "圖表操作實錄",
  "features": [
   "縮放圖表",
   "手動畫線",
   "切換週期"
  ],
  "file": "studies/materials.html",
  "terms": "國際物料AI專題",
  "recording": true
 },
 {
  "id": "discord",
  "title": "Sapphire・Discord 社群機器人",
  "cat": 4,
  "svc": 10,
  "info": "在原版管理台調整防吵架規則、儲存設定，再檢視語音與音效板的防刷選項。使用獨立空白資料庫，未連接正式 Discord 伺服器。",
  "repo": "discord-community-bot",
  "kind": "管理台實錄",
  "features": [
   "規則設定",
   "語音管理",
   "音效板"
  ],
  "file": "studies/discord.html",
  "terms": "DC機器人 Discord Bot",
  "recording": true
 },
 {
  "id": "volume",
  "title": "裸 K・量價支壓整合系統",
  "cat": 4,
  "svc": 6,
  "info": "閱讀 Pine Script v6 原始碼，查看量價標記、支撐壓力區與多週期資訊的設定。完整程式與使用說明均收錄於公開專案。",
  "repo": "tradingview-volume-reversal",
  "kind": "公開原始碼",
  "features": [
   "Pine Script v6",
   "支撐壓力",
   "多週期"
  ],
  "file": "studies/volume.html",
  "terms": "量化指標",
  "recording": false
 },
 {
  "id": "gold",
  "title": "xau_8・黃金量化研究",
  "cat": 4,
  "svc": 6,
  "info": "捲動原版研究報告，從績效摘要看資金曲線、回撤及兩種年度比較。2026 年資料截至 11 月 27 日。這是歷史回測，並非實盤交易。",
  "repo": "xau-8-showcase",
  "kind": "原始報告實錄",
  "features": [
   "績效摘要",
   "資金與回撤",
   "年度比較"
  ],
  "file": "studies/gold.html",
  "terms": "量化研究",
  "recording": true
 },
 {
  "id": "card",
  "title": "ET・量化開發名片",
  "cat": 1,
  "svc": 1,
  "info": "用黑金色調與單頁導覽將量化研究、程式開發與接案方式分開呈現。",
  "repo": "et-quant-card",
  "kind": "公開名片節選",
  "features": [
   "個人識別",
   "名片網站",
   "服務導覽"
  ],
  "file": "studies/card.html",
  "terms": ""
 },
 {
  "id": "desk",
  "title": "一席 ONEDESK",
  "cat": 2,
  "svc": 2,
  "info": "以十五頁產品概念簡報呈現跨市場工作台，把模擬委託、圖表畫線與事件提醒串成一段操作流程。",
  "repo": "onedesk-presentation",
  "kind": "原版互動簡報",
  "features": [
   "產品簡報",
   "工作台介面",
   "模擬委託"
  ],
  "file": "studies/desk.html",
  "terms": ""
 },
 {
  "id": "unity",
  "title": "Unity 開發環境・前期實驗",
  "cat": 5,
  "svc": 8,
  "info": "從 Unity 開發環境的基礎練習延伸，這裡用網頁重現移動、旋轉、縮放與材質調整。",
  "repo": "MR-app",
  "kind": "場景練習重現",
  "features": [
   "環境建置",
   "預設場景",
   "腳本練習"
  ],
  "file": "studies/unity.html",
  "terms": ""
 },
 {
  "id": "radar",
  "title": "AI 獵案雷達",
  "cat": 4,
  "svc": 10,
  "info": "在獵案雷達 3.0 搜尋剪輯需求、篩出有明確預算的案件，再切換接案類別。原版系統讀取 17 筆歷史案件，已移除案主和聯絡資訊。",
  "kind": "歷史案件實錄",
  "features": [
   "搜尋剪輯",
   "預算條件",
   "切換類別"
  ],
  "file": "studies/radar.html",
  "terms": "AI外包雷達",
  "recording": true
 },
 {
  "id": "orbit",
  "title": "December Orbit・紀念日網站",
  "cat": 1,
  "svc": 1,
  "info": "沿著 1,540 天的軌道轉動星球，翻看五張插畫明信片。公開版以原創插畫和示例故事代替私人相簿。",
  "kind": "匿名互動重現",
  "features": [
   "星空場景",
   "紀念日",
   "插畫明信片"
  ],
  "file": "studies/orbit.html",
  "terms": ""
 },
 {
  "id": "check",
  "title": "字卡校對所",
  "cat": 3,
  "svc": 5,
  "info": "用港口夕照的四句示範字幕試改時間碼、訂正重疊和過長的字卡，檢查通過後可下載 SRT。",
  "kind": "校對示範",
  "features": [
   "SRT",
   "繁中校對",
   "時間碼"
  ],
  "file": "studies/check.html",
  "terms": ""
 },
 {
  "id": "workflow",
  "title": "ET 試作室・序流 FlowDesk",
  "cat": 4,
  "svc": 7,
  "info": "把企業詢價、印刷送件和拍攝排程，拆成各自的欄位與待確認清單。",
  "kind": "表單流程重現",
  "features": [
   "詢價",
   "印前製作",
   "拍攝排程"
  ],
  "file": "studies/workflow.html",
  "terms": ""
 },
 {
  "id": "proposal",
  "title": "ET 數位工作室・互動提案",
  "cat": 1,
  "svc": 1,
  "info": "讓客戶直接試按服務選單、切換設計稿，並且在看完作品後提出需求。",
  "kind": "提案互動重現",
  "features": [
   "服務分流",
   "互動稿",
   "洽詢"
  ],
  "file": "studies/proposal.html",
  "terms": ""
 },
 {
  "id": "mod",
  "title": "遊戲伺服器・實用模組",
  "cat": 5,
  "svc": 8,
  "info": "整理座標告示牌、副本冷卻、裝備更新與技能經驗規則，讓伺服器各項功能可以分開維護。",
  "kind": "規則示範",
  "features": [
   "座標牌",
   "裝備更新",
   "技能進度"
  ],
  "file": "studies/mod.html",
  "terms": ""
 },
 {
  "id": "crew",
  "title": "黑潮歸航・船員名冊",
  "cat": 5,
  "svc": 8,
  "info": "六種動物、十八套造型，拖曳旋轉試穿，替六名船員排出自己的組合。",
  "kind": "遊戲內造型展示",
  "features": [
   "動物造型",
   "六人編隊",
   "旋轉檢視"
  ],
  "file": "studies/crew.html",
  "terms": "潮牙小隊 貓咪 狗狗 大熊貓 狐狸 兔子 浣熊 換裝"
 },
 {
  "id": "sea-film",
  "title": "黑潮歸航・一分鐘海戰",
  "cat": 3,
  "svc": 4,
  "info": "從接舷到迎戰巨獸，觀看單人懸賞航程的遊戲內錄影，支援章節跳轉及 MP4 下載。",
  "kind": "開發版實機錄影",
  "features": [
   "實機畫面",
   "懸賞海戰",
   "60 秒"
  ],
  "file": "studies/sea-film.html",
  "terms": "我們真的會開船 Unreal Engine 5 DriftCrew 海盜船 海怪"
 },
 {
  "id": "rank",
  "title": "Just Volleyball・社群排位",
  "cat": 5,
  "svc": 8,
  "info": "用編隊、候補及排位整理社群比賽，讓報到人數與可上場人數能一併查看。",
  "kind": "排球社群編隊示範",
  "features": [
   "社群比賽",
   "排位",
   "隊伍組成"
  ],
  "file": "studies/rank.html",
  "terms": ""
 },
 {
  "id": "proposal-0",
  "title": "佳珍海產餐廳・餐飲試排",
  "cat": 2,
  "svc": 2,
  "info": "在海鮮菜單切換魚種和料理方式，試看菜單如何配合當日魚貨調整。",
  "kind": "公開互動試排",
  "features": [
   "資訊層級",
   "餐飲編排",
   "視覺提案"
  ],
  "file": "studies/proposal-0.html",
  "terms": ""
 },
 {
  "id": "proposal-1",
  "title": "奈良櫻手作烘焙・餐飲試排",
  "cat": 2,
  "svc": 2,
  "info": "從三種口味搭配九格餅乾，試算盒價，再蓋上禮盒預覽。",
  "kind": "公開互動試排",
  "features": [
   "資訊層級",
   "餐飲編排",
   "視覺提案"
  ],
  "file": "studies/proposal-1.html",
  "terms": ""
 },
 {
  "id": "proposal-2",
  "title": "胖匠守作料理・餐飲試排",
  "cat": 2,
  "svc": 2,
  "info": "把幾份午餐合併成一張小票。調整份數、核對金額，完成後蓋章。",
  "kind": "公開互動試排",
  "features": [
   "資訊層級",
   "餐飲編排",
   "視覺提案"
  ],
  "file": "studies/proposal-2.html",
  "terms": ""
 },
 {
  "id": "proposal-3",
  "title": "舞古賀鍋物・華榮店・餐飲試排",
  "cat": 2,
  "svc": 2,
  "info": "左右各挑一種湯底搭成鴛鴦鍋，交換位置，看看不同湯底適合哪些食材。",
  "kind": "公開互動試排",
  "features": [
   "資訊層級",
   "餐飲編排",
   "視覺提案"
  ],
  "file": "studies/proposal-3.html",
  "terms": ""
 },
 {
  "id": "cp-promo",
  "title": "店算・促銷前先算一遍",
  "info": "拖動活動折扣與銷量，先看多賣幾份才能補回折讓。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/promo.html"
 },
 {
  "id": "cp-casebook",
  "title": "案件日報",
  "info": "在示範案件裡找出重複版本和即將逾期的工作，整理交接順序。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/casebook.html"
 },
 {
  "id": "cp-caseplay",
  "title": "案件簿・四題交接演練",
  "info": "透過四道情境練習辨認案件狀態，從作答結果回到案件簿操作。",
  "cat": 5,
  "svc": 8,
  "file": "cafe/caseplay.html"
 },
 {
  "id": "cp-batch",
  "title": "逐格・課程交件總表",
  "info": "一次檢查多份 SRT 字幕，找出異常段落並匯出複核清單。",
  "cat": 3,
  "svc": 5,
  "file": "cafe/batch.html"
 },
 {
  "id": "cp-harbor",
  "title": "逐格・港口初醒",
  "info": "對照兩份港口短片字幕，逐項核對時間差，下載字幕與複核表。",
  "cat": 3,
  "svc": 5,
  "file": "cafe/harbor.html"
 },
 {
  "id": "cp-curry",
  "title": "CoCo 壱番屋・會員套餐",
  "info": "切換套餐組合與加價選項，比較不同搭配的試算結果。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/curry.html"
 },
 {
  "id": "cp-course",
  "title": "趣開課・交片簿",
  "info": "集中核對課程影片、字幕和交件進度，換片後重新確認審核狀態。",
  "cat": 3,
  "svc": 5,
  "file": "cafe/course.html"
 },
 {
  "id": "cp-cue",
  "title": "逐格・字幕交件前的 200 毫秒",
  "info": "沿著時間軸比較修改前後的字幕，找出肉眼容易漏掉的時間差。",
  "cat": 3,
  "svc": 5,
  "file": "cafe/cue.html"
 },
 {
  "id": "cp-cut",
  "title": "對幀・雙版審片",
  "info": "在本機載入兩支影片，依時間點記錄多輪修改意見並匯出。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/cut.html"
 },
 {
  "id": "cp-seatfilm",
  "title": "留一個位子・剪輯展示",
  "info": "用早餐店的原創短劇，對照不同剪輯版本的節奏與情緒。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/seatfilm.html"
 },
 {
  "id": "cp-filmcheck",
  "title": "映前・三分鐘影片初檢",
  "info": "在瀏覽器內檢查影片長度與字幕檔，整理需要補齊的項目。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/filmcheck.html"
 },
 {
  "id": "cp-recall",
  "title": "KOUCAST・一集三版",
  "info": "核對一集節目的三個剪輯版本，把修正時間點對應回各版。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/recall.html"
 },
 {
  "id": "cp-recut",
  "title": "對幀・系列課程改版交接",
  "info": "改版刪減片段後，找出受影響的時間點與需要重新核對的內容。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/recut.html"
 },
 {
  "id": "cp-sync",
  "title": "映線・投影字幕校時",
  "info": "用多個校時點比對影片與字幕，檢查偏移量如何隨片長變化。",
  "cat": 3,
  "svc": 5,
  "file": "cafe/sync.html"
 },
 {
  "id": "cp-spring",
  "title": "SMOK 製甜所・春禮配貨簿",
  "info": "拆分多個收件地和兩批出貨日，檢查各批數量與分配結果。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/spring.html"
 },
 {
  "id": "cp-transcript",
  "title": "聽打快手・逐字稿費用覆核",
  "info": "按音檔長度與服務條件試算聽打費用，拆開項目逐筆複核。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/transcript.html"
 },
 {
  "id": "cp-wild",
  "title": "在路的兩邊・石虎",
  "info": "以原創動態圖解呈現石虎穿越道路的處境與棲地連結。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/wild.html"
 },
 {
  "id": "cp-gifts",
  "title": "SWEETFULL・企業送禮",
  "info": "設定送禮數量與禮盒組合，核算整批企業採購的預算。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/gifts.html"
 },
 {
  "id": "cp-harvest",
  "title": "田間預訂",
  "info": "用模擬訂單觀察庫存保留與釋出的過程，檢查剩餘可訂數量。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/harvest.html"
 },
 {
  "id": "cp-meal",
  "title": "店算・套餐試算",
  "info": "比較價格微調前後的套餐收益，估算需要多賣或少賣的份數。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/meal.html"
 },
 {
  "id": "cp-kajitsu",
  "title": "菓實日・企業追加與分寄",
  "info": "把追加的禮盒分到不同寄送地，重算每批件數和運費。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/kajitsu.html"
 },
 {
  "id": "cp-clay",
  "title": "八塗文創・陶藝包班",
  "info": "依團體人數與課程需求整理陶藝包班條件，核對預約資訊。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/clay.html"
 },
 {
  "id": "cp-print",
  "title": "印花樂 inBlooom・企業絹印課程",
  "info": "整理團體絹印體驗的需求，協助企業窗口確認活動安排。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/print.html"
 },
 {
  "id": "cp-board",
  "title": "留一個位子・短劇分鏡",
  "info": "從探店短劇的畫面構圖到鏡頭清單，逐段查看拍攝安排。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/board.html"
 },
 {
  "id": "cp-review",
  "title": "三五互動・雙版審片",
  "info": "播放兩版長度不同的短片，逐段對照剪輯差異並留下意見。",
  "cat": 3,
  "svc": 4,
  "file": "cafe/review.html"
 },
 {
  "id": "cp-soy",
  "title": "麥可利・一鍋豆漿",
  "info": "分配不同容量的杯數，檢查整鍋豆漿能裝幾杯與剩餘量。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/soy.html"
 },
 {
  "id": "cp-label",
  "title": "緯盛・詢價轉報價",
  "info": "核對兩款貼紙的規格與數量，從詢價內容整理出報價明細。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/label.html"
 },
 {
  "id": "cp-studio",
  "title": "攝影工作室・詢價之後",
  "info": "模擬一人工作室接單後的排程，提前辨認檔期衝突。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/studio.html"
 },
 {
  "id": "cp-takeout",
  "title": "欣葉台菜・換盒試算",
  "info": "比較更換外帶餐盒前後的成本，估算每份差額對整批的影響。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/takeout.html"
 },
 {
  "id": "cp-tea",
  "title": "壹玖玖捌・分送茶禮",
  "info": "核對企業茶禮的訂購總數與分寄份數，找出還沒分配的盒數。",
  "cat": 4,
  "svc": 7,
  "file": "cafe/tea.html"
 },
 {
  "id": "cp-cake",
  "title": "店算・咖啡搭蛋糕",
  "info": "從套餐試算到實際銷售情境，對照活動預期與結案數據。",
  "cat": 4,
  "svc": 6,
  "file": "cafe/cake.html"
 },
 {
  "id": "food-harbor",
  "title": "港邊日常・外場制服提案",
  "info": "港灣青圍裙搭配米白襯衫，從筆槽、雙袋到下襬水波線條，呈現餐廳外場制服的 AI 概念示意，尚未打樣。",
  "cat": 2,
  "svc": 2,
  "image": "posters/harbor.png"
 },
 {
  "id": "food-reunion",
  "title": "初日小館・團圓菜預購",
  "info": "以虛構餐館為例，用三列價目對照用餐人數，再將取餐時段與預約方式放進同一張直式圖卡。",
  "cat": 2,
  "svc": 2,
  "image": "posters/reunion.png"
 },
 {
  "id": "food-pickup",
  "title": "初日小館・新春 LINE 圖文選單",
  "info": "沿用虛構餐館的紅金配色，以書本、時鐘和定位圖示，分開菜單、取貨與門市位置三種需求。",
  "cat": 2,
  "svc": 2,
  "image": "posters/pickup.png"
 },
 {
  "id": "food-cue",
  "title": "逐格・字幕時間軸教學封面",
  "info": "把字幕交疊的兩百毫秒放大成時間軸，用半透明紅色色塊指出兩句同時出現的位置。",
  "cat": 2,
  "svc": 2,
  "image": "posters/cue.png"
 },
 {
  "id": "food-wild",
  "title": "在路的兩邊・石虎插畫封面",
  "info": "以幾何色塊勾勒石虎的額紋、白鬍鬚與斑點，為棲地與道路議題設計方形社群封面。",
  "cat": 2,
  "svc": 2,
  "image": "posters/wild.jpg"
 },
 {
  "id": "more-dusk",
  "title": "愛琴海岸・暮金海岸",
  "info": "用夕陽迎賓卡、墨綠底和金色線圖串起加入好友與團體訂位的對話。海景為 AI 情境示意。",
  "cat": 2,
  "svc": 3,
  "image": "more/dusk.png"
 },
 {
  "id": "more-azure",
  "title": "愛琴海岸・蔚藍假日",
  "info": "以藍白拱門呼應迎賓卡的海邊小屋，讓亮黃色的團體訂位按鈕成為第一視線。海景為 AI 情境示意。",
  "cat": 2,
  "svc": 3,
  "image": "more/azure.png"
 },
 {
  "id": "more-gull",
  "title": "愛琴海岸・海鷗俱樂部",
  "info": "用復古海報風迎賓卡接續薄荷綠、珊瑚橘按鈕，示範旅客在聊天室詢問座位的過程。海景為 AI 情境示意。",
  "cat": 2,
  "svc": 3,
  "image": "more/gull.png"
 },
 {
  "id": "more-flow",
  "title": "愛琴海岸・旅客問答規劃",
  "info": "將散客看菜單、領隊訂位、預點餐與導航整理成回覆範例，標明哪些問題要交給門市確認。",
  "cat": 2,
  "svc": 3,
  "image": "more/flow.jpg"
 },
 {
  "id": "more-order",
  "title": "愛琴海岸・主餐勾選表",
  "info": "在一張直式 A4 上並列中英餐名，依套餐、義大利麵與火鍋改變肉類、醬汁及飲料勾選欄。圖中品項與價格為試排內容。",
  "cat": 2,
  "svc": 2,
  "image": "more/order.png"
 },
 {
  "id": "more-mobile",
  "title": "愛琴海岸・手機分頁菜單",
  "info": "將雙面菜單拆成直式分頁，用手機逐類查看餐點與加點方式。",
  "cat": 2,
  "svc": 2,
  "file": "studies/more-mobile.html",
  "kind": "分頁菜單重現",
  "terms": ""
 },
 {
  "id": "more-themes",
  "title": "愛琴海岸・五款菜單配色研究",
  "info": "切換同一份菜單的五套配色，比較標題、價目和勾選欄的辨識度。",
  "cat": 2,
  "svc": 2,
  "file": "studies/more-themes.html",
  "kind": "色彩研究重現",
  "terms": ""
 }
];
