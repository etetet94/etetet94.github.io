export const img=k=>'art/'+k+'.svg'
export const categories=['上衣|上身|Tops','下身|下身|Bottoms','洋裝|連身裙|Dresses','配件|配飾|Accessories','美妝|美妝|Beauty','數位商品|數碼商品|Digital']
export const states=['待回覆|待覆|New','洽談中|傾緊|In talks','已確認|已確認|Booked','已完成|已完成|Complete','已婉拒|已婉拒|Declined']
export const kinds=['穿搭貼文|穿搭帖文|Photo post','短影音|短片|Reels','限時動態|限時動態|Stories','活動出席|出席活動|Event','其他|其他|Other']
export function initial(){
const items=[
['莓粉短版針織外套|莓粉短身冷衫|Rose knit cardigan',268,0,'柔軟的短版開襟，配一件白背心就好。|軟熟嘅短身冷衫，襯件白背心就啱啱好。|A cropped, cloud-soft layer over a simple white cami.'],
['奶白細肩背心|奶白幼帶背心|Milk camisole',128,0],
['黑色百褶短裙|黑色百褶短裙|Ink pleated skirt',198,1],
['奶茶色仿毛外套|奶茶色仿毛外套|Oat faux-fur jacket',568,0],
['象牙白肩背包|象牙白單膊袋|Ivory shoulder bag',328,3],
['粉晶愛心項鍊|粉晶心形頸鏈|Blush heart necklace',168,3],
['小雛菊綁帶洋裝|小雛菊綁帶連身裙|Daisy sundress',398,2],
['緞帶寬簷草帽|絲帶闊邊草帽|Ribbon sun hat',188,3],
['莓果水光唇釉|莓果水光唇彩|Berry lip oil',118,4],
['蝴蝶結手機桌布|蝴蝶結手機牆紙|Ribbon wallpaper',28,5,'原創插畫，手機尺寸 1080 × 1920。|原創插畫，電話尺寸 1080 × 1920。|Original illustration, 1080 × 1920.']
].map(([name,price,cat,desc],i)=>({id:'p'+i,name,price,cat,desc:desc||'',photo:i===9?img('i9'):img('i'+i),code:i===0?'PINK10':'',url:'',rate:10,active:true,clicks:0}))
const looks=[
['street','Pink Hour','莓粉針織與白背心的午後搭配。|粉紅冷衫襯白背心，啱晒下晝出街。|A blush knit, a white cami and the afternoon sun.','walk',[[0,73,63],[1,56,54]]],
['hong','After Dark','奶茶色短外套，點亮街頭夜色。|奶茶色短褸，襯返入夜嘅街景。|Oat tones under the neon lights.','neon',[[3,69,65],[5,49,56]]],
['summer','Sunday Picnic','小花洋裝與緞帶草帽。|碎花裙加頂絲帶草帽。|Daisies in the afternoon sun.','hat',[[6,55,83],[7,22,15],[5,58,63]]],
['night','Last Train','夜色裡的一抹象牙白。|夜色入面嘅一抹象牙白。|A touch of ivory after dark.','city',[[4,23,69],[1,52,66]]],
['gold','Golden Coast','海邊的夕陽與細肩背心。|海邊日落配幼帶背心。|The last light by the sea.','sun',[[1,61,74],[5,59,57]]],
['home','Off Duty','針織衫的週末搭配。|週末嘅冷衫配搭。|A slow off-duty afternoon.','pink',[[0,79,66],[1,49,61],[2,37,82]]],
['picnic','Soft Light','絲緞上的粉晶墜飾。|絲緞上面嘅粉晶吊墜。|A blush heart on satin.','pink',[[5,60,59]]],
['blush','Rosy Days','一點莓果色，與粉色織紋相襯。|莓紅色配粉紅針織紋。|A touch of berry with a blush knit.','picnic',[[8,43,45],[0,70,83]]]
].map(([id,name,desc,second,pins])=>({id,name,desc,photo:['picnic','blush'].includes(id)?img(id):img(id),second:img(second),pins:pins.map(([i,x,y])=>({item:'p'+i,x,y})),active:true,views:0}))
return {items,looks,likes:[],orders:[],deals:[]}
}
