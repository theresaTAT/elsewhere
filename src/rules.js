/* Each requirement is [display label, alternative tags, minimum, comfort]. */
globalThis.EW_RULES = [
 ['first','瑞典第一晚','在未取回寄存箱前，手邊已有一晚所需。',[
 ['領匙用有相證件','iddoc'],['到埗及取匙資料','keyinfo'],['住宿與交通憑證','ticket'],['手機充電線','chargewire'],['電源插頭或已充電流動電源','mains power'],['過夜替換內衣','underwear'],['刷牙用品','tooth'],['擦身毛巾','towel',1,1],['入倉安排及後備方案','storageinfo',1,1]]],
 ['hostel','青年旅舍','上格床、共用浴室和儲物櫃。',[['儲物櫃鎖','lock'],['沖涼毛巾','towel'],['浴室拖鞋','slipper',1,1],['同房隔音','earplug',1,1],['遮光','mask',1,1]]],
 ['train','通宵火車','大袋放好後，床位旁也有需要的物品。',[['離線車票','ticket'],['飲用水','water'],['隨身小袋','daypouch',1,1],['眼罩','mask',1,1],['耳塞','earplug',1,1]]],
 ['winter','冬日城市散步','出入暖氣室內時能逐層調整。',[['貼身保暖層','base'],['可除下的中層','mid'],['防風外層','shell'],['適合步行的鞋','shoes'],['手套','gloves'],['天暗時的反光配件','reflect',1,1]]],
 ['snow','雪地拍攝','短鏡頭、乾手和收機的地方。',[['拍攝裝置','camera phone'],['防濕收納袋','drybag'],['清潔鏡片','cloth'],['手部保暖','gloves'],['額外記錄空間','cardmedia',1,1]]],
 ['formal','大學正式場合','一套可重複穿的整齊衣着。',[['整齊外搭或連身裝','formal'],['合適鞋履','shoes'],['想配搭的妝品','makeup',1,1]]],
 ['party','聚會夜','不另帶整套行裝也可轉換造型。',[['回程聯絡工具','phone'],['付款方式','money card'],['造型重點單品','party formal',1,1],['輕便隨身袋','daypouch',1,1]]],
 ['period','旅途中來經','按平時習慣留一份在易取的小袋。',[['慣用經期用品','period'],['後備內衣','underwear'],['獨立收納或棄置袋','disposal',1,1]]],
 ['lostphone','手機遺失','選擇不依賴原手機的後備資料。',[['獨立的聯絡方法','contact'],['證件資料備份','backupid'],['獨立後備付款','backupmoney']]],
 ['lostbag','寄艙行李未到','只檢查仍在手邊的袋。',[['身份證件','iddoc'],['替換內衣','underwear'],['可付款','card money'],['手機充電線','chargewire']]],
 ['repair','衣物臨時破損','先修到足以完成今天的行程。',[['小修補工具或補貼','repair patch'],['備用衣物','sparewear top',1,1]]],
 ['sauna','桑拿','衣着及毛巾規則需向場地確認。',[['乾毛巾','towel'],['乾濕分隔','wetbag drybag'],['泳衣（按場地）','swim',1,1],['飲用水','water',1,1]]],
 ['hike','日間遠足','按路線、地面和天色再作決定。',[['走路的鞋','shoes'],['水樽','water'],['擋風外層','shell'],['小食','snack',1,1],['保暖襪','warmfeet',1,1]]],
 ['aurora','候看極光','把長時間靜候和相機收納都算進去。',[['保暖中層','mid'],['手套','gloves'],['防風外層','shell'],['腳部保暖','warmfeet'],['固定相機或手機','tripod',1,1]]],
 ['ski','滑雪日','另向雪場核對頭盔、雪具租借和當日開放。',[['貼身保暖層','base'],['擋風外層','shell'],['手套','gloves'],['保暖襪','warmfeet'],['濕衣收納','wetbag',1,1]]],
 ['weekend','週末短途','用少量可互配的衣物過夜。',[['證件','iddoc'],['交通或住宿資料','ticket'],['充電線','chargewire'],['替換內衣','underwear'],['一件替換上衣','top',1,1]]],
 ['dinner','國際晚餐','先與同學夾菜式、用具和食物需要。',[['拿手菜的材料或食譜','recipe'],['分享或交流的小物','gift',1,1],['盛載用品','mealbox',1,1]]],
 ['dorm','搬入 Lappis','先檢查房內現有物品，再去採購。',[['取匙資料','keyinfo'],['床單','bedlinen'],['毛巾','towel'],['洗漱用品','soap tooth'],['洗衣用品','laundry',1,1]]]
].map(([id,name,note,rows])=>({id,name,note,req:rows.map(([label,keys,min=1,extra=0])=>({label,keys:keys.split(' '),min,extra:!!extra}))}));
