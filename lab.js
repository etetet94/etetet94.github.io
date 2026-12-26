'use strict';
const workbench = {};
const registeredApps={
 9:['shirts','彙整各分店尺寸數量，找出缺欄和尺寸錯誤'],55:['film','用照片分配 8 分鐘片長，輸出逐張時間碼'],56:['rooms','手動排每場人數，檢查漏排、超收和預算'],57:['picnic','依家庭組合試算餐點、野餐墊與雨備場地'],58:['uniform','依職務與尺寸扣庫存，再計算補單和製版費'],59:['coffee','多個版面逐一核對口味、起訂量與重複組合'],60:['floral','自訂花材、包裝與單價，算整包採購及餘量'],61:['orders','貼上訂單，彙整各通路退款與貢獻額並下載 CSV']
};
const groups=[
 ['課程與手作',[24,3,0,5,16,29,32,33,35,52,53,56,60]],
 ['餐飲與活動',[2,6,10,12,13,14,17,19,28,38,46,50,51,57]],
 ['印刷與製造',[11,18,26,30,31,39,44,45,47,49]],
 ['採購與配送',[4,7,15,22,23,34,42,43,59,61,62,63]],
 ['服飾與織品',[9,36,40,41,58]],
 ['住宿與交通',[1,8,25,37]],
 ['攝影與製片',[20,21,27,48,54,55]]
];
function defineLab(id,task,spec,calculate){
 workbench[id]={task,inputs:spec.split('|').map(pair=>pair.split('=')),calculate}
}
const up=Math.ceil,low=Math.floor,over=(a,b)=>Math.max(0,a-b),money=x=>'NT$ '+Number(x.toFixed(2)).toLocaleString('en-US');
const timeOf=t=>{let [h,m]=t.split(':');return h*60+Number(m)};
const slot=m=>(m>=1440?'隔日 ':m<0?'前日 ':'')+new Date(((m%1440)+1440)%1440*60000).toISOString().slice(11,16);
const future=n=>{const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const gap=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
const caution=msg=>['請修正',msg];
const batches=(n,k)=>{let count=up(n/k);return count>24?[count+' 場，每場最多 '+k+' 人']:Array.from({length:count},(_,j)=>low(n/count)+(j<n%count?1:0)+' 人')};
defineLab(24,'選花材，計算整束採購、可用預算與備品','參加人數=28|每人預算（元）=1200|作品=桌花/手綁花/永生花盒|備用份數=2|每束枝數=10|每束成本（元）=380|場地與講師費=6000',(n,p,k,s,b,c,f)=>{
 const rate=[5,8,4][k],need=(n+s)*rate,buy=up(need/b),remain=n*p-buy*c-f;
 return [buy+' 束花材','每份 '+rate+' 枝，含備品共 '+need+' 枝','採購 '+buy*b+' 枝，剩 '+(buy*b-need)+' 枝','活動總預算 '+money(n*p),'花材採購 '+money(buy*c),remain<0?'超出預算 '+money(-remain):'其他耗材可用 '+money(remain)]});
defineLab(3,'排分組時間、檢查日期衝突與壓印產能','首選日期=@21|備用日期=@28|參加人數=26|每梯座位=12|單人預算（元）=1500|皮件=卡套/鑰匙圈/零錢包|品牌壓印=現場逐件/預先處理/無壓印|壓印機數=2|開始時間=10:00',(a,b,n,k,p,t,m,r,h)=>{
 const span=[100,60,130][t],g=up(n/k),size=batches(n,k),clock=timeOf(h);
 let start=clock,rows=size.map((s,j)=>{const count=parseInt(s),dur=span+(m===0?up(count/r)*3:0),part=slot(start)+' – '+slot(start+dur)+'　'+s;start+=dur+15;return part});
 return [g+' 梯次',a===b?'日期重複，請另外選擇備用日。':'首選 '+a+'，備用 '+b,'全團預算 '+money(n*p),m===0?'每件壓印 3 分鐘，已排入課程':m===1?'課前預留 '+up(n/r)*3+' 分鐘壓印':'不安排壓印',...(g>24?size:rows),start-15>=1440?'超過當日，請拆成多天或增加座位。':'梯次間保留 15 分鐘整理']});
defineLab(0,'按經驗搭配助教與鉤針規格','團體人數=20|初學人數=13|作品=杯墊/小提袋/髮圈|現有鉤針=12',(n,b,i,h)=>b>n?caution('初學人數超過總人數'):[up(b/5+(n-b)/12)+' 位教學人員','初學每 5 人一組，熟手每 12 人一組','每人一支 '+[4,6,3][i]+' mm 鉤針，需補 '+over(n,h)+' 支','線材合計 '+n*[35,120,20][i]+' 克']);
defineLab(1,'計算訂房異動前後的床位與補差額','原訂人數=6|異動後成人=7|需床孩童=2|每房可住=4|每房晚費用=3600|晚數=2',(a,b,c,d,p,n)=>[up((b+c)/d)+' 間房','原訂 '+up(a/d)+' 間，異動後 '+(b+c)+' 床','房費變動 '+money((up((b+c)/d)-up(a/d))*p*n)]);
defineLab(2,'分葷素、核對餐盒預訂期限','會議日期=@7|總餐盒數=48|素食份數=7|每盒預算=125|提前天數=3|取餐時間=11:30',(a,n,s,p,d,h)=>s>n?caution('素食超過總份數'):[(n-s)+' 葷 ／ '+s+' 素','餐費 '+money(n*p),'最晚預訂日 '+future(gap(future(0),a)-d)+'　取餐 '+h,gap(future(0),a)<d?'已過預訂期限，需另確認':'仍在預訂期']);
defineLab(4,'從總預算倒推禮品單價上限','贈禮份數=180|預算總額=120000|單份包裝費=50|每箱可裝=12|每箱運費=180',(n,b,p,k,f)=>{let a=b-p*n-up(n/k)*f;return [a>=0?money(low(a/n))+'／份':'預算不足','包裝 '+money(p*n),'寄送 '+up(n/k)+' 箱，運費 '+money(up(n/k)*f),'可用於禮品 '+money(a)]});
defineLab(5,'依瓶容量與配方拆分前中後調用量','體驗人數=22|每瓶容量 ml=15|前調 %=25|中調 %=50|備料比例 %=10',(n,v,a,b,s)=>a+b>100?caution('前中調合計不可超過 100%'):[Math.ceil(n*v*(1+s/100))+' ml 混合液',...[a,b,100-a-b].map((x,i)=>['前調','中調','後調'][i]+'　'+(n*v*(1+s/100)*x/100).toFixed(1)+' ml')]);
defineLab(6,'含佈撤場計費，檢查是否超過閉館時間','開始時間=14:30|活動分鐘=120|進場分鐘=45|撤場分鐘=30|每小時租金=1500|閉館時間=18:00',(t,a,b,c,p,e)=>[money(up((a+b+c)/60)*p),'租用 '+slot(timeOf(t)-b)+' 至 '+slot(timeOf(t)+a+c),'不足一小時以一小時計算',timeOf(t)+a+c>timeOf(e)?'撤場晚於閉館 '+(timeOf(t)+a+c-timeOf(e))+' 分鐘':'可在閉館前撤完']);
defineLab(7,'選配每盒口味，檢查裝盒空位','預訂盒數=50|每盒格數=12|原味每盒=4|可可每盒=4|堅果每盒=3|避開堅果=需要/不需要',(n,k,a,b,c,x)=>[a+b+c>k?'超出 '+(a+b+c-k)+' 格':'每盒剩 '+(k-a-b-c)+' 格','原味 '+a*n+' 片　可可 '+b*n+' 片　堅果 '+c*n+' 片',!x&&c?'含堅果，請重新選配。':'請向店家確認過敏原及共線生產情形。']);
defineLab(8,'檢查包棟寢具與延後入住','成人=9|孩童=4|不佔床孩童=2|雙人床=4|單人床=1|抵達時間=21:00',(a,b,c,d,e,t)=>c>b?caution('不佔床人數需小於等於孩童數'):[over(a+b-c,2*d+e)+' 張加床','合計 '+(a+b)+' 位，需要 '+(a+b-c)+' 床位',timeOf(t)>1200?'超過示範入住時間 20:00，請確認自助入住方式。':'可在 20:00 前辦理入住']);
defineLab(10,'為會議排兩輪茶歇，避免撞到簡報','開場=09:00|每段議程分鐘=75|茶歇分鐘=15|茶點人數=36|每盤份數=10',(t,a,b,n,k)=>[up(n/k)*2+' 盤茶點',...[1,2].map(i=>'第 '+i+' 輪 '+slot(timeOf(t)+a*i+b*(i-1))+' – '+slot(timeOf(t)+a*i+b*i)+'，準備 '+up(n/k)+' 盤')]);
defineLab(11,'依印件和檔案狀態分派工作','品項=摺頁/名片/海報|檔案=只有文字/可編輯原檔/完稿 PDF|數量=1200|加工作業=無/上膜/燙金',(a,b,n,c)=>[['文案與排版','設計校對','印前檢查'][b],['確認折線與頁序','確認正反與姓名欄','核對輸出比例'][a],n>=1000?'列入大量印刷比價':'列入數位短版試印',c?'加入加工打樣':'可直接排首樣']);
defineLab(12,'比對活動檔期與場次間隔','活動開始=13:00|活動分鐘=150|下一場開始=16:00|車程分鐘=25|收器材分鐘=30',(a,b,c,d,e)=>{let m=timeOf(c)-timeOf(a)-b-d-e;return [m<0?'衝突 '+(-m)+' 分鐘':'空檔 '+m+' 分鐘','活動結束 '+slot(timeOf(a)+b),'最早抵達下場 '+slot(timeOf(a)+b+d+e)]});
defineLab(13,'比較外燴和餐盒的成本分界','用餐人數=80|外燴每人=340|外燴場佈費=3200|餐盒單價=400|送餐費=350',(n,a,b,c,d)=>[a*n+b<c*n+d?'外燴較省':a*n+b===c*n+d?'費用相同':'餐盒較省','外燴 '+money(n*a+b),'餐盒 '+money(n*c+d),'差額 '+money(Math.abs(a*n+b-c*n-d))]);
defineLab(14,'依拱門大小配氣球與兩色比例','門寬 cm=250|直柱高度 cm=160|每公尺顆數=18|主色比例 %=65',(w,h,n,p)=>{let m=(Math.PI*w/2+2*h)/100,t=up(m*n);return [t+' 顆氣球','半圓加直柱長度 '+m.toFixed(2)+' m','主色 '+Math.round(t*p/100)+' 顆，副色 '+(t-Math.round(t*p/100))+' 顆']});
defineLab(15,'按團購組合統計內裝與卡片','雙入盒=50|四入盒=36|六入盒=20|印卡數=95',(a,b,c,n)=>[(a*2+b*4+c*6)+' 包內裝','需備禮盒 '+(a+b+c)+' 個','一盒一卡，仍缺 '+over(a+b+c,n)+' 張']);
defineLab(16,'安排講解、製作、收尾三個環節','課程總分鐘=120|講解分鐘=25|收尾分鐘=15|每輪實作分鐘=35',(a,b,c,d)=>a<=b+c?caution('沒有實作時間，請縮短講解或收尾'):[low((a-b-c)/d)+' 輪實作','實作可用 '+(a-b-c)+' 分鐘','機動時間 '+((a-b-c)%d)+' 分鐘']);
defineLab(17,'核算桌椅與棚位能否排入場地','場寬 m=20|場深 m=16|帳篷邊長 m=3|中走道 m=2|每棚桌數=2|每桌座位=6',(w,h,k,c,t,n)=>{let a=low(Math.max(0,w-c)/k),b=low(h/k);return [a*b+' 頂棚位',a+' 列 × '+b+' 排','需 '+a*b*t+' 張桌與 '+a*b*t*n+' 張椅','示範排法，實際動線須現勘']});
defineLab(18,'按貼附環境建議標籤打樣與卷數','黏貼面=玻璃/紙盒/曲面塑膠|使用環境=常溫/冷藏/戶外|總張數=2600|每卷張數=500',(a,b,n,k)=>[up(n/k)+' 卷','打樣方向　'+['一般紙標','防水合成標','耐候上膜'][b],['測試撕除殘膠','測試紙纖維附著','測試邊角翹起'][a],'尾卷 '+(n%k||k)+' 張']);
defineLab(19,'將素食需求拆成廚房分裝標籤','全素=12|蛋奶素=10|五辛素=6|各類每箱上限=8',(a,b,c,k)=>[(a+b+c)+' 份分裝',...[a,b,c].map((n,i)=>['全素','蛋奶素','五辛素'][i]+'　'+up(n/k)+' 箱，各自貼標')]);
defineLab(20,'估算商品攝影的成片量與拍攝日','商品款數=14|每款角度=4|每張拍攝分鐘=8|每款換景分鐘=12|每天工作時數=7',(n,k,t,c,h)=>[n*k+' 張成片','換景共 '+c*n+' 分鐘','合計 '+(n*(k*t+c)/60).toFixed(1)+' 小時，需排 '+up(n*(k*t+c)/60/h)+' 天']);
defineLab(21,'按多機拍攝時長估算記憶卡','機位=3|每機拍攝分鐘=180|每秒位元率 Mbps=100|每卡容量 GB=128|備份套數=2',(n,t,r,k,s)=>{let g=t*60*r/8000;return [n*up(g/k)+' 張記憶卡','每機約 '+g.toFixed(1)+' GB','原始檔 '+(g*n).toFixed(1)+' GB，備份另需 '+(s*g*n).toFixed(1)+' GB']});
defineLab(22,'把福利採購預算平均分配至配送點','採購份數=180|每份預算=500|配送點數=7|每站運費=200',(n,p,k,f)=>k>n?caution('配送點數大於份數'):[money(n*p-f*k)+' 商品預算','共 '+n%k+' 站各 '+(low(n/k)+1)+' 份，其餘 '+(k-n%k)+' 站各 '+low(n/k)+' 份','預留運費 '+money(k*f)]);
defineLab(23,'從交貨日倒排企業禮贈製程','交貨日期=@30|打樣天數=7|審稿天數=3|量產天數=14|配送天數=2',(a,b,c,d,e)=>{let t=gap(future(0),a);return [future(t-b-c-d-e)+' 啟動','送審 '+future(t-c-d-e),'量產 '+future(t-d-e),'出貨 '+future(t-e),t<b+c+d+e?'剩餘天數不足':'按日曆天倒推']});
defineLab(25,'比較兩館容量、房晚與包棟費用','入住人數=15|住宿晚數=2|甲館床位=12|乙館床位=18|甲館每晚=22000|乙館每晚=29000',(n,d,a,b,p,q)=>[n>a+b?'床位不足':n<=Math.min(a,b)?(p<=q?'甲館較省':'乙館較省'):n<=a?'可選甲館':n<=b?'可選乙館':'需合訂兩館','甲館 '+money(d*p)+'，缺 '+over(n,a)+' 床','乙館 '+money(d*q)+'，缺 '+over(n,b)+' 床','兩館合計 '+money(d*(p+q))]);
defineLab(26,'檢查貼紙像素是否足夠印刷','成品寬 mm=60|成品高 mm=40|圖檔像素寬=800|圖檔像素高=500|目標 DPI=300',(a,b,c,d,r)=>[Math.floor(Math.min(c/a,d/b)*25.4)+' DPI','最少 '+up(a*r/25.4)+' × '+up(b*r/25.4)+' 像素',Math.min(c/a,d/b)*25.4<r?'解析度偏低，建議換檔':'可達設定解析度']);
defineLab(27,'試排展示台花器與商品留白','展台寬 cm=180|主商品寬 cm=60|左右留白各 cm=12|花器直徑 cm=18',(a,b,c,d)=>[2*low(over(a,b+2*c)/d/2)+' 個對稱花器','兩側各可用 '+over(a,b+2*c)/2+' cm',a<b+2*c?'超出台面，請縮小主體或留白':'已保留中央商品視線']);
defineLab(28,'按口味分袋，輸出每種餐點尾袋數','主餐甲=53|主餐乙=32|兒童餐=17|每袋上限=8',(a,b,c,n)=>[[a,b,c].reduce((s,k)=>s+up(k/n),0)+' 袋',...[a,b,c].map((x,i)=>['主餐甲','主餐乙','兒童餐'][i]+'　'+up(x/n)+' 袋，末袋 '+(x?(x%n||n):0)+' 份')]);
defineLab(29,'估算花藝團課的最低開課人數','每人收費=1200|每人材料費=650|講師費=6000|場租=3200|預計人數=20',(p,c,t,f,n)=>p<=c?caution('單人費用不足以支應材料'):[up((t+f)/(p-c))+' 人可攤平','報名 '+n+' 人，差額 '+money((p-c)*n-t-f),'只計列輸入的費用']);
defineLab(30,'核對徽章包材與圓稿安全直徑','成品直徑 mm=44|包邊每側 mm=5|安全邊界 mm=3|訂製數=320|每袋件數=5',(d,b,s,n,k)=>2*s>=d?caution('安全邊界超出成品'):[(d+2*b)+' mm 展開圖','文字限直徑 '+(d-s*2)+' mm 內','需 '+up(n/k)+' 只包裝袋']);
defineLab(31,'三款貼紙拼版，計算整版數與空位','款式甲=155|款式乙=320|款式丙=120|每版張數=32',(a,b,c,k)=>[up((a+b+c)/k)+' 版混印','剩 '+(up((a+b+c)/k)*k-a-b-c)+' 格','各款獨立印刷需 '+(up(a/k)+up(b/k)+up(c/k))+' 版']);
defineLab(32,'分配體驗桌與共用剪具','參加人數=33|每桌人數=6|每把剪具共用人數=2|現有剪具=12',(n,t,k,c)=>{let tools=low(n/t)*up(t/k)+up((n%t)/k);return [up(n/t)+' 張體驗桌','末桌 '+(n%t||t)+' 人','各桌分開取整，共需 '+tools+' 把剪具，補 '+over(tools,c)+' 把']});
defineLab(33,'評估陶藝場地、陶土與成品回運','人數=27|可用座位=24|每人陶土 g=450|每箱作品數=6|場地用水=可用/無水槽',(n,k,g,s,w)=>[(n*g/1000).toFixed(2)+' kg 陶土','座位需分 '+up(n/k)+' 梯','燒製回送 '+up(n/s)+' 箱',w?'備清潔桶與回收水容器':'確認清潔區與動線']);
defineLab(34,'倒推花禮製作與配送的出發時間','最晚送達=14:00|份數=36|每份分鐘=12|花藝師數=3|車程分鐘=45',(t,n,m,k,d)=>[slot(timeOf(t)-d-up(n/k)*m)+' 開工','每人至多 '+up(n/k)+' 份','最晚 '+slot(timeOf(t)-d)+' 發車']);
defineLab(35,'決定生態瓶底材分層與備料','瓶底直徑 cm=10|砂石厚度 cm=2|培養土厚度 cm=5|製作瓶數=30',(d,a,b,n)=>{let base=Math.PI*d*d/4*n/1000;return [Math.ceil(base*(a+b))+' 公升底材','砂石 '+(base*a).toFixed(2)+' L','培養土 '+(base*b).toFixed(2)+' L','以圓柱容器估算']});
defineLab(36,'拆分網版和印次，估算團體服加工','衣服件數=120|正面色數=2|背面色數=1|每版費用=800|每色印費=15',(n,a,b,p,q)=>[money((a+b)*(p+n*q)),'正反分開製版，共 '+(a+b)+' 版','印次 '+n*(a+b)+'，不含衣物成本']);
defineLab(37,'用乘客及行李雙重限制安排車隊','乘客數=19|大件行李數=21|每車座位=8|每車行李上限=6|每站停靠分鐘=15|沿途站數=2',(n,m,a,b,t,k)=>[Math.max(up(n/a),up(m/b))+' 輛車','依座位需 '+up(n/a)+' 輛，行李需 '+up(m/b)+' 輛','額外停留 '+k*t+' 分鐘']);
defineLab(38,'核對婚禮迎賓區寬度與搭設時間','牆面寬 cm=540|主背板寬 cm=320|花柱各寬 cm=70|進場時間=08:40|迎賓時間=11:00|搭設分鐘=120',(w,a,b,t,u,m)=>{let x=w-a-b*2,v=timeOf(u)-timeOf(t)-m;return [x<0?'超寬 '+(-x)+' cm':'兩側各餘 '+(x/2)+' cm','搭設完成 '+slot(timeOf(t)+m),v<0?'來不及迎賓，需提前 '+(-v)+' 分鐘':'緩衝 '+v+' 分鐘']});
defineLab(39,'檢查出血尺寸與刀模條件','成品寬 mm=75|成品高 mm=42|單側出血 mm=3|外形=異形/矩形/圓形|刀模線=未附/已附',(w,h,b,k,r)=>[(w+b*2)+' × '+(h+b*2)+' mm','四邊出血後的稿件範圍',k===2&&w!==h?'圓形的寬高必須相同':k===0&&!r?'缺少異形刀模線，暫緩送印':'可進入人工校稿']);
defineLab(40,'逐視角檢查造型織品打樣圖','正面=已備/缺少|側面=缺少/已備|背面=已備/缺少|顏色數=6|可用紗色=5',(a,b,c,d,e)=>{let miss=['正面','側面','背面'].filter((_,i)=>[a,!b,c][i]);return [miss.length?'缺 '+miss.join('、'):'三視圖齊全','配色需再合併 '+over(d,e)+' 色',miss.length||d>e?'先補資料再打樣':'可送樣品確認']});
defineLab(41,'估算毛巾重量、箱數和交貨緩衝','條數=340|單條重量 g=140|每箱限重 kg=12|到貨日期=@16|活動日期=@18',(n,g,m,d,t)=>g>1000*m?caution('單件超過箱重'):[up(n/low(m*1000/g))+' 箱','淨重 '+(n*g/1000).toFixed(2)+' 公斤',gap(d,t)<0?'到貨日比活動晚':'提前 '+gap(d,t)+' 天收到']);
defineLab(42,'預覽雙款婚禮包裝與校稿期','正面短句=#今天，謝謝有你|背面謝詞=#謝謝你的祝福|主色=酒紅/墨綠/靛藍|校稿日=@5|到貨日=@18',(a,b,c,d,e)=>[a,b,'包裝底色　'+['酒紅','墨綠','靛藍'][c],gap(d,e)<1?'到貨日期需晚於校稿日':'預留 '+gap(d,e)+' 天印製出貨']);
defineLab(43,'雙口味混裝，找出不足與剩餘包數','淺焙包數=310|深焙包數=260|每盒淺焙=3|每盒深焙=2|預訂盒數=120',(a,b,m,n,c)=>[Math.min(low(a/m),low(b/n))+' 盒可成套','達標需補淺焙 '+over(c*m,a)+' 包、深焙 '+over(c*n,b)+' 包','達標後剩 '+(over(a,c*m)+over(b,c*n))+' 包']);
defineLab(44,'依稿件完成度分批送印','海報款數=5|名片款數=12|貼紙款數=8|已校稿款數=17|每批款數上限=6',(a,b,c,r,k)=>r>a+b+c?caution('已校稿數超過總款數'):[up(r/k)+' 批可送印','總計 '+(a+b+c)+' 款','需再校對 '+(a+b+c-r)+' 款']);
defineLab(45,'將標籤包覆到圓瓶，測量接縫','瓶身直徑 mm=70|標籤寬 mm=212|標籤高 mm=80|直筒可貼高度 mm=90',(d,w,h,k)=>{let v=Math.PI*d-w;return [(v<0?'重疊 ':'留縫 ')+Math.abs(v).toFixed(1)+' mm','包覆瓶身 '+(w/(Math.PI*d)*100).toFixed(1)+'%',h>k?'標籤太高，需縮短 '+(h-k)+' mm':'高度可貼合']});
defineLab(46,'選場租方案，處理超時與加人費','使用時數=7|基本時數=4|基本費用=3600|超時每小時=1200|全天費用=6800|付費加人數=3|每人費用=100',(t,b,p,q,d,n,k)=>[money(Math.min(d,p+over(t,b)*q)+n*k),'基本加超時 '+money(p+over(t,b)*q),'整日 '+money(d)+'，加人費另計 '+money(n*k)]);
defineLab(47,'展開紙盒刀模，核對紙張幅面','盒長 mm=160|盒寬 mm=75|盒高 mm=110|糊口 mm=18|紙張寬 mm=650|紙張高 mm=450',(a,b,c,d,w,h)=>{let x=2*(a+b)+d,y=c+b*2;return [x+' × '+y+' mm','直排 '+low(w/x)*low(h/y)+' 盒，轉向 '+low(w/y)*low(h/x)+' 盒','簡易對插盒估算，未扣咬口及出血']});
defineLab(48,'排拍攝通告與跨場移動','開拍=09:30|一景分鐘=85|第一次車程=35|二景分鐘=75|第二次車程=40|三景分鐘=90',(a,b,c,d,e,f)=>{let t=timeOf(a);return [slot(t+b+c+d+e+f)+' 收工','一景 '+a,'二景 '+slot(t+b+c),'三景 '+slot(t+b+c+d+e)]});
defineLab(49,'比較壓克力板旋轉前後的裁切率','母板寬 mm=1220|母板高 mm=2440|成品寬 mm=285|成品高 mm=400|刀縫 mm=3|片數=140',(w,h,a,b,d,n)=>{let x=low((w+d)/(a+d))*low((h+d)/(b+d)),y=low((w+d)/(b+d))*low((h+d)/(a+d));return [x+y?up(n/Math.max(x,y))+' 張母板':'尺寸過大','同向 '+x+' 片，轉 90° 可裁 '+y+' 片','單向排版最高利用率 '+(100*Math.max(x,y)*a*b/(w*h)).toFixed(1)+'%']});
defineLab(50,'檢查講座轉餐敘的換場速度','講座結束=16:00|用餐開始=17:00|換桌數=22|每桌分鐘=9|工作組數=3',(t,h,n,m,g)=>{let a=timeOf(h)-timeOf(t),d=up(n/g)*m;return [a>=d?'來得及換場':'需提前 '+(d-a)+' 分鐘','最早完成 '+slot(timeOf(t)+d),a<m?'時間不足以換一桌':'準時開席至少需 '+up(n/low(a/m))+' 組']});
defineLab(51,'把租場來信轉成待確認事項','來信內容=#想在 9 月 18 日辦讀書會，預計 32 人，需要投影設備。',t=>{let rows=[['日期',/\d+\s*[月\/]\s*\d+/],['人數',/\d+\s*(人|位)/],['時間',/\d+\s*([:：點時])/],['設備',/設備|麥克風|投影|音響/],['預算',/元|預算|NT\$/i]].map(([x,re])=>(re.test(t)?'已提及　':'待詢問　')+x);return [rows.filter(x=>x.startsWith('待')).length+' 項待詢問',...rows,'依關鍵字比對，請再人工核對。']});
defineLab(52,'按布重計算每缸的染色批次','布巾數=30|單件克重=160|每缸限重 g=1500|每批分鐘=40|可用染缸=2',(n,w,k,t,m)=>{let a=low(k/w);return a?[up(n/(a*m))*t+' 分鐘','每缸 '+a+' 件','需要 '+up(n/a)+' 缸，分 '+up(n/(a*m))+' 輪']:caution('布重超過每缸容量')});
defineLab(53,'排絹印輪站與晾乾空間','參加人數=32|可用印台數=4|每人印刷分鐘=7|晾乾分鐘=18|每架掛位=10',(n,k,t,d,m)=>[up(n/k)*t+d+' 分鐘完成','印台輪轉 '+up(n/k)+' 輪','晾乾架至少 '+up(Math.min(n,k*up(d/t))/m)+' 座']);
defineLab(54,'把訪綱拆成提問時限與收音軌數','訪談分鐘=45|暖場分鐘=5|題目數=9|預留補問分鐘=8|受訪者=2|主持人=1',(t,b,n,d,k,m)=>b+d>=t?caution('沒有提問時間'):[low((t-b-d)*60/n)+' 秒／題','共 '+(k+m)+' 人，各錄一路聲音','問答段 '+(t-b-d)+' 分鐘']);
defineLab(62,'三批分送核對，缺件鎖定出貨清單','訂貨總量=120|第一批=45|第二批=40|第三批=30',(n,a,b,c)=>{let x=n-a-b-c;return [x>0?'尚缺 '+x+' 份':x<0?'超出 '+(-x)+' 份':'分送一致',x?'待處理，暫緩出貨':'三批可進入出貨核對','前兩批後可配 '+(n-a-b)+' 份','本次合計 '+(a+b+c)+' 份']});
defineLab(63,'追加訂單後重算免運與應補金額','原訂盒數=42|追加盒數=12|單價=520|免運門檻=25000|未達運費=350',(a,b,p,m,f)=>[money(b*p+((a+b)*p<m?f:0)-(a*p<m?f:0))+' 需補','追加後共 '+(a+b)+' 盒','運費由 '+money(a*p<m?f:0)+' 變成 '+money((a+b)*p<m?f:0)]);
const embedWorks={letter:[['builder','自訂問答']],
 cue:[['subtitle','字幕校對室']],seat:[['seat','會員預約']],shop:[['pricing','套餐與備料'],['stores','跨店比較'],['orders','訂單對帳']],
 game:[['library','夜班圖書員'],['museum','展館導覽']],markets:[['record','快訊去重與匯出']],flow:[['orders','匯入訂單'],['uniform','庫存補單'],['shirts','各店尺寸'],['rooms','排課排位']],story:[['film','排片時間表']]
};
function deskHeader(title,svc,sub){
 reference=title;modal.classList.add('wide');
 return '<header class="deskhead"><div><h2 id="modalTitle">'+title+'</h2><p>'+sub+'</p></div><button class="solid" data-ask="'+svc+'">洽詢類似專案</button></header>'
}
function embedApp(title,svc,options){
 panel.innerHTML=deskHeader(title,svc,'可直接操作，內容只在你的裝置處理。')+'<div class="appbar"><div class="versions">'+(options.length>1?options.map(a=>'<button>'+a[1]+'</button>').join(''):'')+'</div><a id="expandTool" target="_blank" rel="noopener">獨立開啟</a></div><iframe id="sandbox" title="'+title+'" referrerpolicy="no-referrer"></iframe>';
 function pick(i){let url='tools/'+options[i][0]+'.html';q('#sandbox').src=url;q('#expandTool').href=url;all('.appbar button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
 all('.appbar button').forEach((b,i)=>b.onclick=()=>pick(i));pick(0)
}
const labDetail=i=>registeredApps[i]?.[1]||workbench[i].task;
function initDirectory(){
 const root=q('#toolLibrary');
 root.innerHTML='<div class="subhead"><div><p>以下數據為試算範例。</p></div><input type="search" id="lookup" placeholder="搜尋花藝、皮件、印刷…" aria-label="搜尋工具"></div><div class="labtabs" role="group" aria-label="依產業篩選"></div><div id="forms"></div>';
 let active=0;
 const list=groups.concat([['全部',groups.flatMap(x=>x[1])]]);
 q('.labtabs').innerHTML=list.map(([s,ids])=>'<button>'+s+' <small>'+ids.length+'</small></button>').join('');
 function apply(){
 const term=q('#lookup').value.trim().toLowerCase(),allItems=list.at(-1)[1];
 const ids=term?allItems.filter(i=>(briefs[i][0]+labDetail(i)).toLowerCase().includes(term)):list[active][1];
 all('.labtabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!term&&i===active)));
 q('#forms').innerHTML=ids.map(i=>'<button data-demo="brief-'+(i+1)+'"><b>'+briefs[i][0]+'</b><span>'+labDetail(i)+'</span></button>').join('')||'<p>找不到符合的工具。試試「餐盒」或「貼紙」。</p>';
 }
 all('.labtabs button').forEach((b,i)=>b.onclick=()=>{active=i;q('#lookup').value='';apply()});q('#lookup').oninput=apply;apply();
}
function control([name,def],i){
 let el,zero=/^(初學人數|現有鉤針|素食份數|需床孩童|前調 %|中調 %|備料比例 %|單份包裝費|每箱運費|進場分鐘|撤場分鐘|原味每盒|可可每盒|堅果每盒|孩童|不佔床孩童|雙人床|單人床|車程分鐘|收器材分鐘|外燴場佈費|送餐費|主色比例 %|雙入盒|四入盒|六入盒|印卡數|中走道 m|全素|蛋奶素|五辛素|每款換景分鐘|備用份數|場地與講師費|每站運費|審稿天數|左右留白各 cm|主餐甲|主餐乙|兒童餐|場租|款式甲|款式乙|款式丙|現有剪具|背面色數|大件行李數|沿途站數|單側出血 mm|淺焙包數|深焙包數|海報款數|名片款數|貼紙款數|已校稿款數|付費加人數|刀縫 mm|暖場分鐘|預留補問分鐘|第一批|第二批|第三批|追加盒數)$/.test(name);
 if(def.includes('/'))el='<select>'+def.split('/').map((x,k)=>'<option value="'+k+'">'+x+'</option>').join('')+'</select>';
 else if(def.startsWith('@'))el='<input required type="date" value="'+future(+def.slice(1))+'">';
 else if(def.includes(':'))el='<input required type="time" value="'+def+'">';
 else if(def.startsWith('#'))el='<textarea maxlength="400" required rows="3">'+def.slice(1)+'</textarea>';
 else el='<input required type="number" step="1" min="'+(zero?0:1)+'" max="'+(name.includes('%')?100:/分鐘/.test(name)?1440:1000000)+'" value="'+def+'">';
 return '<label>'+name+el+'</label>'
}
// Local views of the same quantities as the report. Large orders use aggregates.
function drawWorkbench(i,v,rows){
 const plot=q('#livePlot'),area=plot.parentElement
 plot.replaceChildren()
 const node=(tag,parent,cls,text)=>{
   const n=document.createElement(tag)
   if(cls)n.className=cls
   if(text!==undefined)n.textContent=text
   parent.append(n)
   return n
 }
 const start=(mode,title)=>{
   area.dataset.chart=mode
   node('figcaption',plot,'',title)
 }
 const swatch=(n,index)=>{n.style.setProperty('--tone','var(--key'+index%6+')');return n}
 const num=x=>x.toLocaleString('zh-TW',{maximumFractionDigits:2})
 const total=list=>list.reduce((sum,[,value])=>sum+value,0)
 const cap=(value,min,max)=>Math.min(max,Math.max(min,value))
 const legend=(parent,list,unit,extra=[])=>{
   const key=node('div',parent,'plotKey')
   list.forEach(([name,value],idx)=>{
     const item=swatch(node('div',key),idx)
     node('span',item,'',name)
     node('strong',item,'',num(value)+unit)
     if(extra[idx])node('small',item,'',extra[idx])
   })
 }
 function mix(title,list,unit){
   start('blend',title)
   const all=total(list),wrap=node('div',plot,'plotMix')
   const disc=node('div',wrap,'plotDonut')
   let offset=0
   if(all)disc.style.background='conic-gradient('+list.map(([,val],j)=>{
     const from=offset;offset+=val/all*100
     return 'var(--key'+j+') '+from+'% '+offset+'%'
   }).join(',')+')'
   node('span',disc,'',num(all)+' '+unit)
   legend(wrap,list,unit)
 }
 function compare(title,list,unit=' 元'){
   start('compare',title)
   const largest=Math.max(1,...list.map(x=>x[1]))
   for(const [j,[label,value]] of list.entries()){
     const bar=swatch(node('div',plot,'valueBar'),j)
     node('span',bar,'',label);node('b',bar,'',num(value)+unit)
     node('i',node('div',bar)).style.width=value/largest*100+'%'
   }
 }
 function steps(title,lists){
   start('checklist',title)
   const line=node('ol',plot,'plotChecks')
   for(const [j,[name,desc,alert]] of lists.entries()){
     const item=node('li',line,alert?'attention':'')
     node('b',item,'',j+1);node('strong',item,'',name);node('span',item,'',desc)
   }
 }
 function timing(title,parts,clock,days=false){
   start('time',title)
   const track=node('div',plot,'plotTrack'),sum=total(parts)
   const ticks=[]
   const time=t=>days?future(t):slot(t)
   for(const [j,[,duration]] of parts.entries()){
     if(duration)swatch(node('i',track),j).style.width=duration/sum*100+'%'
     if(clock!==undefined){ticks.push(time(clock)+' 起');clock+=duration}
   }
   legend(plot,parts,days?' 天':' 分',ticks)
 }
 // When the count exceeds the grid limit, label the exact total in the legend.
 function units(title,list,unit,columns=0,shape=''){
   start('allocation',title)
   const count=total(list),limit=96
   if(count>0&&count<=limit&&columns<=16&&(!columns||count/columns<=12)){
     const field=node('div',plot,'plotCells '+shape)
     field.style.setProperty('--cols',columns||Math.min(count,Math.min(12,Math.ceil(Math.sqrt(count*2)))))
     field.setAttribute('aria-hidden','true')
     list.forEach(([,n],index)=>{for(let j=0;j<n;j++)swatch(node('i',field),index)})
   }else if(count){
     const bar=node('div',plot,'plotTrack')
     list.forEach(([,n],index)=>{if(n)swatch(node('i',bar),index).style.width=n/count*100+'%'})
   }
   legend(plot,list,unit)
 }
 function parallel(title,list,unit,capacityOnly=false){
   start('route',title)
   const route=node('div',plot,'routeList')
   list.forEach(([label,actual,required],j)=>{
     const line=node('div',route,'routeLine')
     node('strong',line,'',label);node('span',line,'',num(actual)+' / '+num(required)+unit)
     const bars=node('div',line,'capacity')
     const ratio=required?Math.min(1,actual/required):1
     const short=!capacityOnly&&actual<required
     swatch(node('i',bars),short?2:0).style.width=100*ratio+'%'
     node('small',line,short?'short':'',capacityOnly?'使用率 '+num(ratio*100)+'%':short?'缺 '+num(required-actual)+unit:'足夠')
   })
 }
 function strip(title,list,unit=' cm'){
   start('measure',title)
   const len=total(list),band=node('div',plot,'plotBand')
   list.forEach(([label,value,tone],j)=>{
     if(!value)return
     const part=swatch(node('span',band,'',value/len>.13?label:''),tone??j)
     part.style.width=value/len*100+'%'
   })
   node('div',plot,'plotRule',num(len)+unit)
 }
 function boards(title,width,height,itemW,itemH,gutter){
   start('print',title)
   const pair=node('div',plot,'plotPaper')
   for(const reverse of [false,true]){
     const [x,y]=reverse?[itemH,itemW]:[itemW,itemH]
     const nx=low((width+gutter)/(x+gutter)),ny=low((height+gutter)/(y+gutter))
     const wrap=node('div',pair)
     node('strong',wrap,'',(reverse?'轉向':'直排')+'　'+num(nx*ny)+' 件')
     const paper=node('div',wrap,'cutSheet')
     paper.style.aspectRatio=cap(width/height,.55,2.7)
     const block=swatch(node('div',paper),reverse?1:0)
     block.style.width=Math.max(0,(nx*(x+gutter)-gutter)*100/width)+'%'
     block.style.height=Math.max(0,(ny*(y+gutter)-gutter)*100/height)+'%'
     if(nx&&ny&&Math.max(nx,ny)<42)block.style.backgroundSize=100/nx+'% '+100/ny+'%'
     else block.style.backgroundImage='none'
     node('small',wrap,'',num(nx)+' 列 × '+num(ny)+' 排')
   }
 }
 const [a,b,c,d,e,f,g]=v
 switch(i){
 case 0:units('鉤織經驗分布',[['初學',b],['熟手',a-b]],' 人',0,'round');break
 case 1:compare('訂房前後・全程房費',[['原訂 '+up(a/d)+' 間',up(a/d)*e*f],['異動後 '+up((b+c)/d)+' 間',up((b+c)/d)*e*f]]);break
 case 2:units('餐盒分流',[['一般餐',b-c],['素食餐',c]],' 盒');break
 case 3:{
   const n=up(c/d),min=[100,60,130][f]*n
   const press=g===0?(up((low(c/n)+1)/v[7])*(c%n)+up(low(c/n)/v[7])*(n-c%n))*3:0
   mix('全日時間分配',[['課程',min],['現場壓印',press],['整理',(n-1)*15]],'分');break
 }
 case 4:mix('預算分配',[['禮品',Math.max(0,b-c*a-up(a/d)*e)],['包裝',c*a],['物流',up(a/d)*e]],'元');break
 case 5:mix('香調比例',[['前調',c],['中調',d],['後調',100-c-d]],'%');break
 case 6:timing('場地使用時段',[['進場',c],['活動',b],['撤場',d]],timeOf(a)-c);break
 case 7:units('單盒配置',[['原味',c],['可可',d],['堅果',e],['空位',over(b,c+d+e)]],' 格',Math.ceil(Math.sqrt(b)),'cookie');break
 case 8:units('入住床位',[['雙人床位',2*d],['單人床位',e],['需加床',over(a+b-c,2*d+e)]],' 床');break
 case 10:timing('兩輪議程與茶歇',[['議程一',b],['茶歇一',c],['議程二',b],['茶歇二',c]],timeOf(a));break
 case 11:steps('送件流程',[['檔案處理',rows[0]],['版面確認',rows[1]],['印製方式',rows[2]],['打樣',rows[3]]]);break
 case 12:timing('轉場時間軸',[['活動',b],['收器材',e],['車程',d],['空檔',over(timeOf(c),timeOf(a)+b+d+e)]],timeOf(a));break
 case 13:compare('兩種供餐方案・含固定費',[['外燴',a*b+c],['餐盒',a*d+e]]);break
 case 14:{
   start('measure','拱門雙色配置')
   const n=up((Math.PI*a/2+2*b)*c/100),x=Math.round(n*d/100)
   const arch=node('div',plot,'plotArch')
   const dots=Math.min(42,n)
   for(let j=0;j<dots;j++){
     const t=dots===1?.5:j/(dots-1),angle=cap((t-.21)/.58,0,1)*Math.PI
     const dot=swatch(node('i',arch),j/dots<x/n?0:1)
     dot.style.left=50-44*Math.cos(angle)+'%'
     dot.style.top=58-50*Math.sin(angle)+Math.max(0,Math.abs(t-.5)-.29)*165+'%'
   }
   legend(plot,[['主色',x],['副色',n-x]],' 顆');break
 }
 case 15:mix('內裝分配',[['雙入盒',2*a],['四入盒',4*b],['六入盒',6*c]],'包');break
 case 16:timing('課程分鐘分配',[['講解',b],['實作',low((a-b-c)/d)*d],['機動',(a-b-c)%d],['收尾',c]]);break
 case 17:{
   const x=low(over(a,d)/c),y=low(b/c)
   units('棚位排列',[['帳篷',x*y]],' 頂',x,'tent')
   node('small',plot,'','已扣除 '+d+' m 走道，圖示僅列可用棚位。');break
 }
 case 18:parallel('尾卷裝載量',[['末卷標籤',c%d||d,d]],' 張',true);break
 case 19:units('分箱貼標',[['全素',up(a/d)],['蛋奶素',up(b/d)],['五辛素',up(c/d)]],' 箱');break
 case 20:mix('總拍攝工時',[['實拍',a*b*c],['換景',a*d]],'分');break
 case 21:compare('檔案空間估算',[['單機素材',b*60*c/8000],['全部原始檔',a*b*60*c/8000],['另存備份',e*a*b*60*c/8000]],' GB');break
 case 22:{
   const x=a%c
   units('配送點配額',[['每站 '+(low(a/c)+1)+' 份',x],['每站 '+low(a/c)+' 份',c-x]],' 站',0,'round');break
 }
 case 23:timing('製程倒排・日曆天',[['打樣',b],['審稿',c],['量產',d],['配送',e]],gap(future(0),a)-b-c-d-e,true);break
 case 24:{
   const flowers=up((a+d)*[5,8,4][c]/e)*f
   mix('花藝支出與餘額',[['花材',flowers],['場地講師',g],['可用餘額',over(a*b,flowers+g)]],'元');break
 }
 case 25:compare('包棟費用・'+b+' 晚',[['甲館 '+c+' 床',e*b],['乙館 '+d+' 床',f*b],['合訂 '+(c+d)+' 床',(e+f)*b]]);break
 case 26:parallel('像素規格・現有／目標',[['寬度',c,up(a*e/25.4)],['高度',d,up(b*e/25.4)]],' px');break
 case 27:{
   const x=over(a,b+2*c)/2
   strip('展示台正面配置',[['花器區',x],['留白',c,3],['主商品',b,1],['留白',c,3],['花器區',x,0]]);break
 }
 case 28:units('餐點分袋',[['主餐甲',up(a/d)],['主餐乙',up(b/d)],['兒童餐',up(c/d)]],' 袋');break
 case 29:compare('預計收入與成本',[['課程收入',e*a],['材料費',b*e],['講師與場租',c+d],['合計成本',e*b+c+d]]);break
 case 30:{
   start('print','徽章展開與安全區')
   const x=node('div',plot,'badgeOuter'),y=node('div',x,'badgeFace'),z=node('div',y,'badgeSafe')
   y.style.width=a/(a+2*b)*100+'%';z.style.width=(a-2*c)/a*100+'%'
   legend(plot,[['展開直徑',a+2*b],['成品直徑',a],['文字安全區',a-2*c]],' mm');break
 }
 case 31:compare('合版與分版用量',[['混合拼版',up((a+b+c)/d)],['獨立分版',up(a/d)+up(b/d)+up(c/d)]],' 版');break
 case 32:units('每桌一排・末桌留空',[['已入座',a],['空位',up(a/b)*b-a]],' 席',b,'round');break
 case 33:units('陶藝分梯席次',[['已分配',a],['末梯空位',up(a/b)*b-a]],' 席',b);break
 case 34:timing('製作到送達',[['製作花禮',up(b/d)*c],['配送',e]],timeOf(a)-e-up(b/d)*c);break
 case 35:{
   start('measure','瓶內剖面・底材厚度')
   const jar=node('div',plot,'bottle')
   swatch(node('div',jar),1).style.height=100*c/(b+c)+'%'
   swatch(node('div',jar),0).style.height=100*b/(b+c)+'%'
   legend(plot,[['砂石',b],['培養土',c]],' cm');break
 }
 case 36:mix('加工費明細',[['製版',(b+c)*d],['正面印刷',a*b*e],['背面印刷',a*c*e]],'元');break
 case 37:compare('車隊需求比較',[['載客',up(a/c)],['行李',up(b/d)]],' 輛');break
 case 38:{
   const side=over(a,b+c*2)/2
   strip('迎賓區寬度分配',[['空位',side,3],['花柱',c,1],['背板',b,0],['花柱',c,1],['空位',side,3]]);break
 }
 case 39:{
   start('print','出血與成品範圍')
   const page=node('div',plot,'bleedOuter'),trim=node('div',page,'bleedTrim')
   page.style.aspectRatio=cap((a+2*c)/(b+2*c),.68,3)
   trim.style.width=100*a/(a+2*c)+'%';trim.style.height=100*b/(b+2*c)+'%'
   if(d===2)trim.style.borderRadius='50%'
   node('small',plot,'','虛線為成品 '+a+' × '+b+' mm 的邊界示意。');break
 }
 case 40:steps('織品送樣核對',[...['正面','側面','背面'].map((n,j)=>{const miss=[a,!b,c][j];return [n,miss?'缺少視圖':'已備圖',miss]}),['紗色',d+' 色／可用 '+e+' 色',d>e]]);break
 case 41:parallel('尾箱容量',[['末箱重量',(a%low(c*1000/b)||low(c*1000/b))*b/1000,c]],' kg',true);break
 case 42:steps('包裝交付日程',[['校稿日',d],['到貨日',e,gap(d,e)<1],['印製與配送',gap(d,e)<1?'請調整日期':gap(d,e)+' 天',gap(d,e)<1]]);break
 case 43:parallel('庫存／成套需求',[['淺焙',a,e*c],['深焙',b,e*d]],' 包');break
 case 44:units('逐款校稿進度',[['已校稿',d],['待校稿',a+b+c-d]],' 款');break
 case 45:compare('瓶身與標籤尺寸',[['瓶身周長',Math.PI*a],['標籤寬度',b],['可貼高度',d],['標籤高度',c]],' mm');break
 case 46:compare('場租總額・含加人費',[['基本加超時',c+over(a,b)*d+f*g],['全天',e+f*g]]);break
 case 47:boards('紙盒展開拼版',e,f,2*(a+b)+d,c+2*b,0);break
 case 48:timing('拍攝通告',[['一景',b],['移動',c],['二景',d],['移動',e],['三景',f]],timeOf(a));break
 case 49:boards('母板裁切方向',a,b,c,d,e);break
 case 50:compare('換場工時與可用時間',[['安排工時',up(c/e)*d],['可用時間',over(timeOf(b),timeOf(a))]],' 分');break
 case 51:steps('來信內容核對',rows.slice(1,6).map(row=>{const [status,label]=row.split('　');return [label,status,status==='待詢問']}));break
 case 52:{
   const per=low(c/b)
   units('每輪一排・染缸排程',[['需要染缸',up(a/per)],['末輪閒置',up(a/per/e)*e-up(a/per)]],' 缸',e,'round');break
 }
 case 53:timing('印台與晾乾時程',[['印刷輪轉',up(a/b)*c],['最後晾乾',d]]);break
 case 54:timing('訪談時間配置',[['暖場',b],['主要問答',a-b-d],['補問',d]]);break
 case 62:units('分送清點',[['第一批',b],['第二批',c],['第三批',d],['待分配',over(a,b+c+d)]],' 份');break
 case 63:compare('商品金額與免運門檻',[['原訂商品',a*c],['追加後商品',(a+b)*c],['免運門檻',d]]);break
 }
}
function showBrief(i,project){
 const title=project?.[3]||briefs[i][0],full=registeredApps[i];if(full)return embedApp(title,7,[[full[0],title]]);
 const {task,inputs,calculate}=workbench[i];
 panel.innerHTML=deskHeader(title,7,task)+'<div class="workarea"><form id="workdata" autocomplete="off"><div class="labgrid">'+inputs.map(control).join('')+'</div><button type="reset">還原範例</button></form><div class="results"><p>即時結果　／　示範資料</p><h3 aria-live="polite"></h3><div class="diagram"></div><div id="notes"></div><div class="exports"><button id="copyReport">複製結果</button><button id="saveReport">下載明細</button></div><small role="status" id="feedback"></small></div></div>';
 const plot=document.createElement('figure');plot.id='livePlot';q('#workdata').after(plot);
 let tl,report='';clean=()=>tl?.kill();const fields=all('#workdata :is(input,select,textarea)'),stats=q('#notes'),feedback=q('#feedback');
 function refresh(){
 const invalid=fields.find(x=>!x.validity.valid||!x.value.trim());
 const v=fields.map(e=>['select-one','number'].includes(e.type)?+e.value:e.value.trim());
 let rows=invalid?caution('請確認「'+inputs[fields.indexOf(invalid)][0]+'」的值。'):calculate(...v);
 const bad=!!invalid||rows[0]==='請修正'||rows.some(x=>/NaN|Infinity/.test(String(x)));
 if(rows.some(x=>/NaN|Infinity/.test(String(x))))rows=caution('數量或規格需大於零。');
 feedback.textContent=''; q('.results h3').textContent=rows[0];stats.replaceChildren();
 for(let str of rows.slice(1)){let row=document.createElement('div');row.textContent=str;stats.append(row)}
 let art=q('.diagram');art.replaceChildren();
 plot.replaceChildren();plot.hidden=bad;
 if(!bad){
 drawWorkbench(i,v,rows);
 if(i===24){let need=(v[0]+v[3])*[5,8,4][v[2]],s=up(need/v[4]);art.innerHTML='<meter min="0" max="'+(s*v[4])+'" value="'+need+'"></meter><small>花材使用率 '+Math.round(100*need/(s*v[4]))+'%</small>'}
 if(i===3){let count=up(v[2]/v[3]);art.innerHTML='<div class="seats">'+Array.from({length:Math.min(count,12)},(_,j)=>'<span style="--pct:'+Math.ceil((low(v[2]/count)+(j<v[2]%count?1:0))*100/v[3])+'%">第 '+(j+1)+' 梯　'+(low(v[2]/count)+(j<v[2]%count?1:0))+' / '+v[3]+' 席</span>').join('')+'</div>'}
 if(i===45){art.innerHTML='<div class="jar"><div style="height:'+Math.min(90,v[2]/v[3]*90)+'%;width:'+Math.min(100,100*v[1]/(Math.PI*v[0]))+'%">LABEL</div></div>'}
 if(i===42){art.innerHTML='<div class="wedding"></div>';q('.wedding').style.background=['#85332c','#2e5147','#263762'][v[2]];q('.wedding').textContent=v[0]+'\n'+v[1]}
 if(i===49||i===47||i===26){let [a,b]=v;art.innerHTML='<div class="sizebox" style="aspect-ratio:'+Math.max(.6,Math.min(3,a/b))+'">'+a+' × '+b+' mm</div>'}
 }
 if(animate()&&art.children.length){tl?.kill();tl=gsap.timeline({defaults:{duration:.36,ease:'power3.out'}});const parts=art.querySelectorAll('.seats span,meter,.jar,.sizebox,.wedding');if(parts.length)tl.fromTo(parts,{clipPath:'inset(0 96% 0 0)'},{clipPath:'inset(0 0% 0 0)',stagger:.055},0)}
 const summary=fields.map((e,k)=>inputs[k][0]+'　'+(e.tagName==='SELECT'?e.selectedOptions[0].text:e.value));
 report=[title,'示範試算，非正式報價','',...summary,'',...rows].join('\n');q('#saveReport').disabled=q('#copyReport').disabled=bad||(i===62&&v[0]!==v[1]+v[2]+v[3])||(i===3&&v[0]===v[1]);
 }
 q('#workdata').oninput=refresh;q('#workdata').onreset=()=>requestAnimationFrame(()=>{if(q('#workdata'))refresh()});q('#workdata').onsubmit=e=>e.preventDefault();
 q('#copyReport').onclick=async()=>{try{await navigator.clipboard.writeText(report);feedback.textContent='已複製試算明細'}catch{feedback.textContent='無法存取剪貼簿，請改用下載明細。'}};
 q('#saveReport').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+report],{type:'text/plain;charset=utf-8'}));a.download=title+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
 refresh()
}
function addExperiences(routes){
 const base=(id,desc,body)=>{
 const w=works.find(v=>v[0]===id);panel.innerHTML=deskHeader(w[3],w[2],desc)+'<div class="mini '+id+'Lab">'+body+'</div>';
 };
 routes.deliver=()=>showBrief(62,works.find(w=>w[0]==='deliver'));
 routes.road=()=>{
 const cars=[['GT 02','雙門',2,'汽油',229,5.8,340],['GT 04','雙門',4,'汽油',198,6.3,315],['EV 05','休旅',5,'純電',158,7.5,245],['H 07','休旅',7,'油電',176,9.2,210],['H 05','旅行',5,'油電',128,8.2,226],['EV 06','旅行',5,'純電',168,6.5,290]];
 const chosen=new Set([2,3]);
 base('road','使用示例規格資料篩選車型，最多可保留三款並排比較。','<section><h3>車型篩選</h3><div class="controls2"><label>車身<select id="bodyType"><option>全部車型</option><option>雙門</option><option>休旅</option><option>旅行</option></select></label><label>動力<select id="fuel"><option>全部動力</option><option>汽油</option><option>純電</option><option>油電</option></select></label><label>預算上限 <strong id="priceVal"></strong><input id="carPrice" type="range" min="120" max="250" step="1" value="235"></label></div><div id="matches"></div></section><section><h3>規格比較</h3><div id="compare"></div><button id="clearCars">清空比較</button></section>');
 const filter=q('#bodyType'),fuel=q('#fuel'),price=q('#carPrice');
 function render(){q('#priceVal').textContent=price.value+' 萬';let count=0;
 q('#matches').innerHTML=cars.map(([code,type,n,f,p],j)=>{
 if(filter.selectedIndex&&filter.value!==type||fuel.selectedIndex&&fuel.value!==f||p>+price.value)return '';count++;
 return '<div><span><b>'+code+'</b>　'+type+'・'+n+' 座・'+p+' 萬</span><button data-car="'+j+'" aria-pressed="'+chosen.has(j)+'" '+(chosen.size===3&&!chosen.has(j)?'disabled':'')+'>'+(chosen.has(j)?'移除':'比較')+'</button></div>'}).join('')||'<p>此預算內沒有符合車款，請調高上限或改選動力。</p>';
 q('#compare').innerHTML=chosen.size?'<table>'+['車型','車身','座位','動力','示例價（萬）','0–100 秒數','馬力'].map((l,k)=>'<tr><th>'+l+'</th>'+Array.from(chosen,j=>'<td>'+(k?cars[j][k]:'<button data-car="'+j+'" title="移除此車">'+cars[j][0]+' ×</button>')+'</td>').join('')+'</tr>').join('')+'</table>':'<p>在車型清單點選「比較」，即可並排查看規格。</p>';
 all('[data-car]').forEach(el=>el.onclick=()=>{const x=+el.dataset.car;if(chosen.has(x))chosen.delete(x);else chosen.add(x);render()})}
 filter.onchange=fuel.onchange=price.oninput=render;q('#clearCars').onclick=()=>{chosen.clear();render()};render()
 };
 routes.editorial=()=>{
 const items=['針織外套','細肩上衣','百褶短裙','毛絨外套','手提包','項鍊','碎花洋裝','綁帶草帽','唇彩'],sets=[[0,1,2,4],[6,7,4,8],[1,2,3,5]],picked=new Set(sets[0]);
 base('editorial','選一套搭配，再加入或移除單品。可以複製自己的穿搭清單。','<section><h3>搭配衣櫥</h3><div id="closet">'+items.map((x,i)=>'<button data-piece="'+i+'">'+getArt('item'+i+'.webp',x)+x+'</button>').join('')+'</div></section><section><div class="presets">'+['通勤','假日','晚餐'].map(s=>'<button>'+s+'</button>').join('')+'</div><div id="outfit"></div><p id="selection"></p><button id="copySet">複製搭配清單</button></section>');
 let active=0;
 function draw(){all('[data-piece]').forEach((b,i)=>b.setAttribute('aria-pressed',String(picked.has(i))));all('.presets button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));q('#outfit').innerHTML=Array.from(picked,i=>getArt('item'+i+'.webp',items[i])).join('');q('#selection').textContent=Array.from(picked,i=>items[i]).join('、')||'選取單品開始搭配';q('#copySet').disabled=!picked.size;q('#copySet').textContent='複製搭配清單'}
 all('.presets button').forEach((b,i)=>b.onclick=()=>{active=i;picked.clear();sets[i].forEach(k=>picked.add(k));draw()});all('[data-piece]').forEach((b,i)=>b.onclick=()=>{active=-1;if(picked.has(i))picked.delete(i);else picked.add(i);draw()});
 q('#copySet').onclick=async e=>{try{await navigator.clipboard.writeText(q('#selection').textContent);e.target.textContent='已複製'}catch{e.target.textContent='請選取上方清單複製'}};draw()
 };
 routes.studio=()=>{
 base('studio','用示範靜物代替私人照片。可自選本機圖片逐張挑選，下載入選檔名，不上傳照片。','<section><img id="viewer" alt="目前照片"><div class="presets"><button id="prev">上一張</button><button id="pick">選入</button><button id="next">下一張</button></div></section><section><h3>選片工作區</h3><label>改用自己的照片，最多 40 張<input id="photos" type="file" accept="image/jpeg,image/webp,image/png" multiple></label><div id="roll"></div><p id="fileLabel"></p><p id="picked"></p><button id="savePicks">下載選片清單</button></section>');
 let idx=0,files=['affogato.webp','gelato.webp','espresso.webp'].map((url,j)=>({url,name:'示範 '+(j+1)})),chosen=new Set();
 function clear(){files.filter(f=>f.url.startsWith('blob:')).forEach(f=>URL.revokeObjectURL(f.url))}clean=clear;
 function draw(){q('#viewer').src=files[idx].url;q('#fileLabel').textContent=(idx+1)+' / '+files.length+'　'+files[idx].name;q('#pick').textContent=chosen.has(idx)?'取消入選':'選入';q('#picked').textContent='已選 '+chosen.size+' 張';q('#savePicks').disabled=!chosen.size;q('#roll').innerHTML=files.map(({url},i)=>'<button class="'+(chosen.has(i)?'chosen':'')+'" aria-pressed="'+(idx===i)+'" aria-label="相片 '+(i+1)+'">'+getArt(url)+'</button>').join('');all('#roll button').forEach((b,i)=>b.onclick=()=>{idx=i;draw()})}
 q('#prev').onclick=()=>{idx=(idx+files.length-1)%files.length;draw()};q('#next').onclick=()=>{idx=(idx+1)%files.length;draw()};q('#pick').onclick=()=>{if(chosen.has(idx))chosen.delete(idx);else chosen.add(idx);draw()};
 q('#photos').onchange=e=>{let photos=[...e.target.files].filter(f=>/^image\/(png|jpeg|webp)$/.test(f.type));if(!photos.length||photos.length>40){q('#fileLabel').textContent='請選 1 至 40 張 JPG、PNG 或 WebP。';return}clear();chosen.clear();idx=0;files=photos.map(f=>({name:f.name,url:URL.createObjectURL(f)}));draw()};
 q('#savePicks').onclick=()=>{let a=document.createElement('a');a.download='選片清單.txt';a.href=URL.createObjectURL(new Blob([Array.from(chosen,k=>files[k].name).join('\n')]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};draw()
 };
 routes.volley=()=>{
 base('volley','輸入球員代號，每行一位。換場時由候補輪入，按勝場記錄保留比分。','<section><h3>報名名單</h3><textarea id="roster" aria-label="球員代號" rows="9">'+Array.from({length:15},(_,k)=>'P'+String(k+1).padStart(2,'0')).join('\n')+'</textarea><select id="teamSize" aria-label="隊伍人數"><option value="2">2 對 2</option><option value="3">3 對 3</option><option selected value="6">6 對 6</option></select><button id="build">重排隊伍</button></section><section><h3 id="round"></h3><div id="court"></div><p id="queue"></p><div class="presets"><button>A 隊獲勝</button><button>B 隊獲勝</button></div><p id="wins"></p></section>');
 let pool,size,count,score;
 function draw(){q('#round').textContent='第 '+count+' 場';const valid=pool.length>=size*2&&new Set(pool).size===pool.length;
 q('#court').replaceChildren();q('#queue').textContent=valid?'候補　'+(pool.slice(size*2).join('、')||'無'):'請確認代號不重複，且至少有 '+(size*2)+' 人。';
 if(valid)for(let k=0;k<2;k++){let l=document.createElement('div');l.textContent='AB'[k]+' 隊\n'+pool.slice(k*size,k*size+size).join('  ');q('#court').append(l)}
 all('.presets button').forEach(b=>b.disabled=!valid);q('#wins').textContent=Object.keys(score).length?'個人勝場　'+Object.entries(score).sort((a,b)=>b[1]-a[1]).map(([p,v])=>p+' × '+v).join('、'):''}
 function start(){pool=q('#roster').value.split('\n').map(s=>s.trim()).filter(Boolean);size=+q('#teamSize').value;count=1;score=Object.create(null);draw()}
 q('#build').onclick=q('#teamSize').onchange=start;
 all('.presets button').forEach((b,k)=>b.onclick=()=>{pool.slice(size*k,size*k+size).forEach(x=>score[x]=(score[x]||0)+1);count++;pool.push(...pool.splice((1-k)*size,size));draw()});start();
 }
}

