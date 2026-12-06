'use strict';
// Names transcribed from the user's five-shop screenshot. No private image is published.
const screenshotRestaurantPlaceIds=['nakamurayaNaha','tonkatsuKoyaji','eggMeTime','huusCoffee','ramenParadise'];
Object.assign(places,{
 nakamurayaNaha:{name:'なかむら屋・那霸店',jp:'なかむら屋 那覇店',screenshotName:'なかむら屋',address:'沖縄県那覇市辻2-28-3',type:'餐廳',area:'那霸・辻／沖繩麵',url:'https://suba.okinawa/subaya/nakamura-ya-naha',info:'截圖寫「なかむら屋」，未標分店；此卡採那霸市辻的那霸店，分店是否與原影片相同仍待確認。與恩納村「なかむらそば」不同，不要導航錯店。原安里站旁屋台已搬遷；可選本ソーキ、三層肉沖繩麵。公開資料列11:00–16:00、週日休，有停車位；出發前再確認，不沿用舊安里店24小時營業資訊。'},
 tonkatsuKoyaji:{name:'沖繩炸豬排小やじ・那霸店',jp:'とんかつ 小やじ',screenshotName:'沖縄とんかつ小やじ',address:'沖縄県那覇市松尾2-8-34',type:'餐廳',area:'那霸・牧志市場／炸豬排',url:'https://www.instagram.com/tonkatsukoyaji/',info:'第一牧志公設市場附近的炸豬排店，店家資料介紹沖繩縣產豬肉、阿古豬及鳳梨豬等品項。官方Instagram確認松尾2-8-34，並明載目前不接受預約；勿依其他平台的電話預約文字推定可訂位。營業時間、休息日與供應豬肉品項出發前查看官方公告。'},
 eggMeTime:{name:'Egg me time.・蛋包飯',jp:'egg me time.',screenshotName:'Egg me time',address:'沖縄県豊見城市名嘉地169-1 上原ビル101',type:'餐廳',area:'豐見城・名嘉地／蛋包飯',url:'https://www.instagram.com/metime_egg/',info:'豐見城的蛋包飯店；截圖列為「Egg me time」。地址已以餐飲平台及店家公開貼文核對。官方Instagram目前列12:00開始、14:30最後點餐，並提供訂位連結；14:30為L.O.，不是已確認打烊時間。休息日、預約方式、停車安排與餐點內容出發前以官方公告為準。'},
 huusCoffee:{name:"HUU'S COFFEE・豬排三明治咖啡館",jp:"HUU'S COFFEE",screenshotName:"HUU's coffee",address:'沖縄県那覇市牧志2-5-23',type:'餐廳',area:'那霸・牧志／咖啡與三明治',url:'https://www.94jen.com/2026/08/huus-coffee-202611.html',info:'國際通巷弄的老宅咖啡館；截圖推薦阿古豬排三明治，親訪來源亦確認有沖繩琉球豬炸豬排三明治與咖啡，實際豬肉品種、菜單及售價以店家當日說明為準。2026年親訪資料列08:00–20:00；官方Instagram @huus_coffee目前有登入／年齡限制，未完成官方現行時間核對，出發前再確認。'},
 ramenParadise:{name:'拉麵天國・丸幸',jp:'ラーメンパラダイス丸幸',screenshotName:'拉麵天國',address:'沖縄県那覇市松尾2-11-15',type:'餐廳',area:'那霸・牧志市場／拉麵',url:'https://www.instagram.com/ramen_paradise_marukou/',info:'截圖「拉麵天國」可對照為Ramen Paradise Maruko／ラーメンパラダイス丸幸，不是把中文直譯成「ラーメン天国」。位於牧志市場周邊，主打豚骨拉麵，可選粗麵或細麵。官方Instagram確認松尾2-11-15，列18:00開始、翌日01:00最後點餐，不定休；店休於當日限時動態公告。'}
});
for(const id of screenshotRestaurantPlaceIds)places[id].screenshotRecommended=true;
