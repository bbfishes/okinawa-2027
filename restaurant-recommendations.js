'use strict';
// Video identities checked against timestamped frames and audio. Address sources
// were read on 2026-12-05. These are optional recommendations, not new bookings.
const restaurantVideoURL='https://www.instagram.com/reel/DZRMLxmCMEh/?lqvp=MW9qMmU0eGt5a2dtdw==';
const restaurantVideoPlaceIds=['beef','unagiShuri','fishermanTomari','sanukiya','tomariMarket','ichiranNaha','dotonbori','oceanBlue'];
Object.assign(places,{
 unagiShuri:{name:'鰻之琉紅・首里城前店',jp:'鰻の琉紅 首里城前店',address:'沖縄県那覇市首里当蔵町1-10 パレスサイドヴィラ1F',type:'餐廳',area:'那霸・首里',url:'https://fc2z500.gorp.jp/',info:'首里城附近的鰻魚飯專門店。影片約20秒的地圖日文為「鰻の琉紅 首里城前店」、英文為Ryuku Shuri，已據畫面確認。關東風蒸烤鰻重；官方目前列11:00–15:00、17:00–20:00，週一休（國定假日例外），出發前再確認。不要因影片的個人評價，保證服務、價格或免候位。'},
 fishermanTomari:{name:'大ばんぶる舞海鮮食堂・泊港店',jp:'漁師食堂 大ばんぶる舞 さかな大統漁',address:'沖縄県那覇市港町3-1-17',type:'餐廳',area:'那霸・港町',url:'https://f467711.gorp.jp/',info:'影片推薦大份量生魚片與海鮮定食。有停車場；雖稱泊港店，但不是泊港旅客碼頭旁，勿與泊魚市場地址混用。官方目前列週一、二10:00–17:00，週三至日10:00–21:00；供餐、售完及臨時休業出發前再確認。影片台幣換算與份量僅是拍攝時的體驗。'},
 sanukiya:{name:'讚岐屋・老字號烏龍麵',jp:'さぬき屋',address:'沖縄県那覇市牧志1-4-36',type:'餐廳',area:'那霸・沖映通',url:'https://www.islog.jp/entry/sanukiya/',info:'影片約60秒地圖標示Sanukiya／さぬき屋；黃色菜單、狹長吧台與親訪記錄吻合。供應烏龍麵、蕎麥麵及咖哩飯，不是沖繩麵專門店。地址採公開親訪資料，尚未取得店家最新營業／未遷址確認；電話098-868-9667，出發前先確認。座位少，避免攜帶大型行李。'},
 tomariMarket:{name:'泊魚市場・泊いゆまち',jp:'泊いゆまち',address:'沖縄県那覇市港町1-1-18',type:'餐廳',area:'那霸・港町／餐飲市場',url:'https://www.tomariiyumachi.com/shop.html',info:'這是有多個海鮮攤位的魚市場，不是單一餐廳；影片介紹鮪魚、生魚片及熟食，未指明唯一購買攤位。市場官方列06:00–18:00，各攤開門、內用及最後點餐時間不同。與港町3-1-17的漁師食堂不同，也不是第一牧志公設市場。'},
 ichiranNaha:{name:'一蘭・那霸國際通店',jp:'一蘭 那覇国際通り店',address:'沖縄県那覇市牧志1-2-24 琉球セントラルビルB1F',type:'餐廳',area:'那霸・國際通',url:'https://ichiran.com/shop/kyushu/naha-kokusaidori/',info:'國際通沿線、地下1樓的豚骨拉麵店。官方分店頁目前列24小時營業、73席味集中座位，沒有桌席與停車場。影片說不太需要排隊只是作者當次體驗，尖峰時間仍可能候位；臨時營業異動以官網為準。'},
 dotonbori:{name:'道頓堀食堂・第一牧志公設市場2樓',jp:'まちぐゎーの食堂 道頓堀',address:'沖縄県那覇市松尾2-10-1 第一牧志公設市場2F',type:'餐廳',area:'那霸・牧志市場',url:'https://www.makishi-public-market.jp/shop/79_ueharasyoukai/',info:'影片第7間是沖繩牧志市場內的「道頓堀」，不是大阪地名。位於第一牧志公設市場2樓食堂區，可吃海鮮、沖繩麵與定食；如要一樓購買海鮮請二樓代客料理，先確認店家是否接受、代工費與計價。市場官方目前列08:00–21:00、20:00最後點餐、第4個星期日休；時間以當日公告為準。'},
 oceanBlue:{name:'Ocean Blue・美麗海水族館水槽咖啡',jp:'カフェ「オーシャンブルー」',address:'沖縄県国頭郡本部町石川424 沖縄美ら海水族館1F',type:'餐廳',area:'本部・水族館內',url:'https://churaumi.okinawa/area/restaurant/ocean-blue/',info:'位於付費水族館內1樓，可看「黑潮之海」大水槽；須有有效入館資格，餐飲費與門票另計。官方目前列水槽側9處指定座位另收¥1,000／50分鐘，未擅自解讀為每人收費；其他桌位免座位費，每人仍須至少點1項餐飲。當日現場依受付順序安排，不接受預約或保證窗邊席，可作原水族館日的館內休息備選。'}
});
places.beef.info+=' 影片只推薦「琉球的牛」品牌、未指明唯一分店；此卡沿用原行程的恩納本館，不代表已確認影片拍攝於本館，不另重複新增。';
for(const id of restaurantVideoPlaceIds)places[id].videoRecommended=true;
