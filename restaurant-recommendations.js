'use strict';
// Video identities checked against timestamped frames and audio. Address sources
// were read on 2026-12-05. These are optional recommendations, not new bookings.
const restaurantVideoURL='https://www.instagram.com/reel/DZRMLxmCMEh/?lqvp=MW9qMmU0eGt5a2dtdw==';
const restaurantVideoPlaceIds=['beef','unagiShuri','fishermanTomari','sanukiya','tomariMarket','ichiranNaha','dotonbori','oceanBlue','sacchanSoba','kisekiUrasoe','itomanGyomin','hoppepan'];
const secondRestaurantVideoURL='https://www.instagram.com/reel/DYCPxrqBaDd/?knvt=OGdieGZ2MWN1ZWkw';
const thirdRestaurantVideoURL='https://www.instagram.com/reel/DX4KLCuqpJP/?jplx=MWl4Nmc3Z3pienFpaw==';
const restaurantVideoSources=[{url:restaurantVideoURL,label:'julia520520 · 8 個餐飲推薦'},{url:secondRestaurantVideoURL,label:'yanronglu · 3 間沖繩美食'},{url:thirdRestaurantVideoURL,label:'achifood · Hoppepan 麵包店'}];
Object.assign(places,{
 unagiShuri:{name:'鰻之琉紅・首里城前店',jp:'鰻の琉紅 首里城前店',address:'沖縄県那覇市首里当蔵町1-10 パレスサイドヴィラ1F',type:'餐廳',area:'那霸・首里',url:'https://fc2z500.gorp.jp/',info:'首里城附近的鰻魚飯專門店。影片約20秒的地圖日文為「鰻の琉紅 首里城前店」、英文為Ryuku Shuri，已據畫面確認。關東風蒸烤鰻重；官方目前列11:00–15:00、17:00–20:00，週一休（國定假日例外），出發前再確認。不要因影片的個人評價，保證服務、價格或免候位。', hours:{open:[['11:00','15:00'],['17:00','20:00']],closed:[1]}},
 fishermanTomari:{name:'大ばんぶる舞海鮮食堂・泊港店',jp:'漁師食堂 大ばんぶる舞 さかな大統漁',address:'沖縄県那覇市港町3-1-17',type:'餐廳',area:'那霸・港町',url:'https://f467711.gorp.jp/',info:'影片推薦大份量生魚片與海鮮定食。有停車場；雖稱泊港店，但不是泊港旅客碼頭旁，勿與泊魚市場地址混用。官方目前列週一、二10:00–17:00，週三至日10:00–21:00；供餐、售完及臨時休業出發前再確認。影片台幣換算與份量僅是拍攝時的體驗。', hours:{hoursByDay:{1:[['10:00','17:00']],2:[['10:00','17:00']],default:[['10:00','21:00']]}}},
 sanukiya:{name:'讚岐屋・老字號烏龍麵',jp:'さぬき屋',address:'沖縄県那覇市牧志1-4-36',type:'餐廳',area:'那霸・沖映通',url:'https://www.islog.jp/entry/sanukiya/',info:'影片約60秒地圖標示Sanukiya／さぬき屋；黃色菜單、狹長吧台與親訪記錄吻合。供應烏龍麵、蕎麥麵及咖哩飯，不是沖繩麵專門店。地址採公開親訪資料，尚未取得店家最新營業／未遷址確認；電話098-868-9667，出發前先確認。座位少，避免攜帶大型行李。'},
 tomariMarket:{name:'泊魚市場・泊いゆまち',jp:'泊いゆまち',address:'沖縄県那覇市港町1-1-18',type:'餐廳',area:'那霸・港町／餐飲市場',url:'https://www.tomariiyumachi.com/shop.html',info:'這是有多個海鮮攤位的魚市場，不是單一餐廳；影片介紹鮪魚、生魚片及熟食，未指明唯一購買攤位。市場官方列06:00–18:00，各攤開門、內用及最後點餐時間不同。與港町3-1-17的漁師食堂不同，也不是第一牧志公設市場。', hours:{open:[['06:00','18:00']]}},
 ichiranNaha:{name:'一蘭・那霸國際通店',jp:'一蘭 那覇国際通り店',address:'沖縄県那覇市牧志1-2-24 琉球セントラルビルB1F',type:'餐廳',area:'那霸・國際通',url:'https://ichiran.com/shop/kyushu/naha-kokusaidori/',info:'國際通沿線、地下1樓的豚骨拉麵店。官方分店頁目前列24小時營業、73席味集中座位，沒有桌席與停車場。影片說不太需要排隊只是作者當次體驗，尖峰時間仍可能候位；臨時營業異動以官網為準。', hours:{open:[['00:00','24:00']]}},
 dotonbori:{name:'道頓堀食堂・第一牧志公設市場2樓',jp:'まちぐゎーの食堂 道頓堀',address:'沖縄県那覇市松尾2-10-1 第一牧志公設市場2F',type:'餐廳',area:'那霸・牧志市場',url:'https://www.makishi-public-market.jp/shop/79_ueharasyoukai/',info:'影片第7間是沖繩牧志市場內的「道頓堀」，不是大阪地名。位於第一牧志公設市場2樓食堂區，可吃海鮮、沖繩麵與定食；如要一樓購買海鮮請二樓代客料理，先確認店家是否接受、代工費與計價。市場官方目前列08:00–21:00、20:00最後點餐、第4個星期日休；時間以當日公告為準。', hours:{open:[['08:00','21:00']]}},
 oceanBlue:{name:'Ocean Blue・美麗海水族館水槽咖啡',jp:'カフェ「オーシャンブルー」',address:'沖縄県国頭郡本部町石川424 沖縄美ら海水族館1F',type:'餐廳',area:'本部・水族館內',url:'https://churaumi.okinawa/area/restaurant/ocean-blue/',info:'位於付費水族館內1樓，可看「黑潮之海」大水槽；須有有效入館資格，餐飲費與門票另計。官方目前列水槽側9處指定座位另收¥1,000／50分鐘，未擅自解讀為每人收費；其他桌位免座位費，每人仍須至少點1項餐飲。當日現場依受付順序安排，不接受預約或保證窗邊席，可作原水族館日的館內休息備選。'}
});
Object.assign(places,{
 sacchanSoba:{name:'幸ちゃんそば・名護沖繩麵',jp:'幸ちゃんそば',address:'沖縄県名護市大南2-11-3',type:'餐廳',area:'名護',url:'https://www.sacchan-soba.jp/',videoURL:secondRestaurantVideoURL,info:'yanronglu影片推薦的名護沖繩麵店，主打豬肉、清爽湯頭，可選一般麵或加入伊平屋島水雲的もずく麵。官方目前列10:00–15:00、湯售完提早結束，週一休；不接受預約。可作北部住宿期間的用餐備選，未插入原行程。', hours:{open:[['10:00','15:00']],closed:[1]}},
 kisekiUrasoe:{name:'Kiseki 貝出汁沖繩麵・浦添本店',jp:'貝出汁沖縄そばキセキ. 浦添本店',address:'沖縄県浦添市仲間3-22-5 たいら園茶山ビル102',type:'餐廳',area:'浦添',url:'https://www.tabirai.net/localinfo/article/article-26743/',videoURL:secondRestaurantVideoURL,info:'本支影片明確標示浦添店，沒有改成美國村分店。貝高湯結合豚骨白湯，配生麵、炙燒三層肉或軟骨豬排，另有海老出汁口味。Tabirai與沖繩麵資料庫地址一致，但兩者晚間營業資訊不同；出發前以官方Instagram @kiseki__okinawa確認時段、休息日與售完情況。'},
 itomanGyomin:{name:'糸滿漁民食堂・西崎町本店',jp:'糸満漁民食堂',address:'沖縄県糸満市西崎町4-17',type:'餐廳',area:'糸滿・南部',url:'https://www.okinawastory.jp/gourmet/600011717',videoURL:secondRestaurantVideoURL,info:'影片推薦的島魚料理食堂；此卡收錄糸滿市西崎町本店，不是那霸空港分店。沖繩觀光局頁面列魚湯及奶油煎魚等料理；午餐11:30–15:00（14:30最後點餐）、晚餐18:00–22:00（21:00最後點餐），週二及每月最後一個週一晚餐休，有停車場。實際營業依店家最新公告，可作南部海鮮用餐備選。', hours:{hoursByDay:{2:[['11:30','15:00']],default:[['11:30','15:00'],['18:00','22:00']]}}}
});
places.hoppepan={name:'Hoppepan・ほっぺパン麵包店',jp:'ほっぺパン（hoppepan）',address:'沖縄県浦添市内間2-10-10',type:'餐廳',area:'浦添・麵包／外帶',url:'https://www.instagram.com/hoppe_pan/',videoURL:thirdRestaurantVideoURL,info:'achifood影片推薦的浦添麵包店，作者特別推薦炸蝦麵包，可作外帶早餐或點心備選。店家官方Instagram目前列週四至週日10:00–19:00營業，週一至週三不在固定營業日；請先看官方當月營業日與臨時休業公告。熱門品項可能售完，影片中的補貨情況不代表任何時段都有貨。未插入原本行程。', hours:{open:[['10:00','19:00']],closed:[1,2,3]}};
places.beef.info+=' 影片只推薦「琉球的牛」品牌、未指明唯一分店；此卡沿用原行程的恩納本館，不代表已確認影片拍攝於本館，不另重複新增。';
for(const id of restaurantVideoPlaceIds){places[id].videoRecommended=true;places[id].videoURL ||= restaurantVideoURL;}
