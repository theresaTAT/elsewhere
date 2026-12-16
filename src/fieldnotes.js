/* Elsewhere reference notebook. Facts are dated snapshots; tasks are editable suggestions.
   No personal arrival date, price paid, pass number or booking confirmation is seeded. */
(() => {
  const checked = '2026-12-08';
  const site = (id, title, url, note, extra = {}) => ({id, title, url, checked, note, status: '已核對官方頁面', ...extra});
  const price = (amount) => ({price: amount, currency: 'SEK', availability: '店舖存貨未查證', priceType: '官網標價', market: '瑞典'});
  const sources = [
    site('kth-movein', 'KTH Housing · 到埗領匙', 'https://www.kth.se/en/student/studier/housing/moving-in-1.809703', '租戶本人帶有相片的證件到 KTH Entré 領匙。最早可領取的時間取決於合約開始日及該日的特別安排。請對照自己的租約和電郵。'),
    site('kth-housing', 'KTH Housing · 房內用品與床單', 'https://www.kth.se/en/student/stod/studier/2.51869/locations', 'Lappis 走廊房有私人浴室和共用廚房。床單和毛巾不包括在內；炊具可能有前人留下，但不獲保證。校方列明 2027 年 1 月抵達的學生領匙時獲枕頭及被；其他月份要另查。'),
    site('kth-lappis', 'KTH · Lappis 租戶指南', 'https://www.kth.se/en/student/stod/studier/2.51869/useful-information/lappkarrsberget-1.951393', '校方列出由 Universitetet 轉乘 50 號巴士的路線、不同洗衣房位置，以及以電子鎖匙預約洗衣的安排。住宿區儲物室不供 KTH Housing 租戶使用。'),
    site('kth-student', 'KTH · 交換生入學清單', 'https://www.kth.se/en/student/studier/newatkth/exchange-student/newly-admitted-exchange-dd-and-dm-students-1.703691', '可在此查核課程註冊、校園 IT、保險及交換文件簽署安排。校外、歐洲短線及出發前的保障要對照自己的保單。'),
    site('kth-arrival', 'KTH · 2027 春季迎新日', 'https://www.kth.se/en/student/studier/newatkth/exchange-student/arrival-day-at-kth-spring-semester-2027-1.710101', '官網列出的春季 Arrival Day 為 2027 年 1 月 11 日。這是校方活動日期；你的渡輪、租約及領匙時間仍未填寫。'),
    site('kth-out', 'KTH Housing · 退房及交匙', 'https://www.kth.se/en/student/studier/housing/moving-out-1.810608', '校方提供退房清潔清單，並要求把門匙交回指定鎖匙箱。離開前按當時網頁及個人合約核實最後時限。'),
    site('shurgard', 'Shurgard · Vanadis 分店', 'https://www.shurgard.com/en-se/self-storage/stockholm/stockholm-vanadis', '地址 Vanadisvägen 4。一般租戶進出時間每日 07:00–21:00；辦公室星期日休息。分店電話 08-30 88 06。時間均為斯德哥爾摩當地時間，假期及特別安排出發前重查。'),
    site('shurgard-app', 'Shurgard · 手機入閘及開通日', 'https://www.shurgard.com/en-se/app', '使用預約帳戶登入並啟用藍牙。Android 另需相關位置權限。即使已登入，也要到租約開始日才可入閘；個人身份驗證及啟用結果請向分店確認。'),
    site('sl', 'SL · 斯德哥爾摩交通', 'https://sl.se/en/in-english', '在 SL 網站或 App 查實際行程。網頁需開啟 JavaScript。抵埗當日重查班次和升降機狀況；本手冊沒有即時車務資料。'),
    site('emergency', 'Krisinformation · 瑞典求助電話', 'https://www.krisinformation.se/din-beredskap/skydd-och-hjalp/viktiga-telefonnummer/', '在瑞典遇緊急事故致電 112。非緊急醫療查詢 1177，外地登記電話用 +46 771 1177 00。非緊急警務 114 14，外地電話用 +46 77 114 14 00。'),
    site('dji-spec', 'DJI · Osmo Pocket 4 機身規格', 'https://www.dji.com/uk/osmo-pocket-4/specs?set_region=GB', 'Osmo Pocket 4 機身標示 190.5 g，支援最高 1 TB microSD。操作溫度 0–40°C，充電溫度 5–45°C；相機連護蓋、手柄和袋的出發重量要自行實磅。'),
    site('dji-faq', 'DJI · Pocket 4 配件與收納', 'https://www.dji.com/uk/osmo-pocket-4/faq?set_region=GB', '原廠列出 1/4 吋螺紋手柄、迷你三腳架及保護蓋等配件。放進大背包時建議用護蓋。第三代電池手柄可供電，但部分數據、音訊和喚醒功能有限。此頁只適用於 Pocket 4。'),
    site('dji-water', 'DJI Store · Pocket 4 防水說明', 'https://store.dji.com/se/product/osmo-pocket-4-creator-combo?set_region=SE&vid=218481', 'DJI 明確表示 Osmo Pocket 4 機身不防水。落雪時可在乾爽遮蔽位置構圖；如會濺濕或超出操作溫度，改為室內拍攝。'),
    site('dji-card', 'DJI Support · 建議記憶卡型號', 'https://support.dji.com/help/content?customId=en-us03400011256&lang=en&re=US&spaceId=34', '在 Osmo Pocket 4 Series 一節可找到 Lexar Silver Plus 128 GB A2 V30 microSDXC 等已列型號。購買前逐字符核對型號和容量，並先試錄及轉檔。'),
    site('ikea-frakta', 'IKEA Sverige · FRAKTA 搬運袋', 'https://www.ikea.com/se/sv/p/frakta-kasse-stor-bla-20611108/', '71 L 藍色搬運袋，貨號 206.111.08，官網標價 9 SEK。可與現有環保袋比較；先看宿舍是否已有可用的洗衣袋。', price(9)),
    site('ikea-dvala', 'IKEA Sverige · DVALA 床單', 'https://www.ikea.com/se/sv/p/dvala-lakan-vit-40621168/', '白色 150 × 260 cm 平床單，貨號 406.211.68，官網標價 99 SEK。只有一張床單；枕袋、被袋及毛巾要另行安排。', price(99)),
    site('jysk-sheet', 'JYSK Sverige · VANJA 床單', 'https://jysk.se/sovrum/lakan/slata-lakan/lakan-vanja-150x250-vit', '白色 150 × 250 cm 平床單，貨號 1624001，官網標價每張 115 SEK。與 DVALA 同為平床單，但尺寸、布料不同。先看哪間店順路及還有存貨。', price(115)),
    site('ikea-towel', 'IKEA Sverige · VÅGSJÖN 毛巾比較', 'https://www.ikea.com/se/sv/cat/vagsjon-serie-700503/', '淺藍 70 × 140 cm 浴巾標價 79 SEK；淺藍 40 × 70 cm 毛巾標價 29 SEK。頁面列有最低訂購數量，價格以單件計，結帳前重查。', price(79)),
    site('arlanda', 'Swedavia · Arlanda 行李指南', 'https://www.swedavia.com/arlanda/baggage/', '離開 Arlanda 的安檢按每個容器容量判斷液體；網頁列的上限為每瓶 100 ml，不同安檢點的裝袋安排有別。其他機場、轉機站及航空公司需分別查核。'),
    site('customs', 'Tullverket · 旅客攜帶食品', 'https://www.tullverket.se/en/private/travelling.4.311bf4f016e69d6ea0d90e.html', '食品限制視乎出發地、目的地及成分。從歐盟以外帶入肉、乳製品及新鮮蔬果有嚴格限制；由其他國家先入歐時亦要查首站規定。'),
  ];
  const tasks = [];
  function group(phase, type, rows) {
    for (const [id, title, note, source] of rows) tasks.push({id, type, phase, title, note, ...(source ? {source} : {})});
  }
  group('出發前','行政事項',[
    ['vanadis-id','確認 Vanadis 已可入閘','已預約。請分店確認身份核實和租約生效狀態，並說明未能網上驗證時可在哪天到哪間分店處理。收到明確回覆後才把首日行程排實。','shurgard-app'],
    ['key-slot','填下本人可領匙的時段','將租約開始日、KTH 來信、渡輪抵達時間放在一起核對。留意週末及假期安排，證件放隨身袋。','kth-movein'],
    ['bag-check','逐程抄低行李限額','打開每一程訂票收據，記低件數、尺寸、每件限重及是否包括小手袋，分別填入各行李容器。沒有行李限額的票先留空。'],
    ['insurance','圈出保單涵蓋的日子和活動','核對離港、背包旅程、正式交換和歐洲短遊是否連續受保；如打算滑雪，另看保單條款。把保險公司查詢方法記在離線文件。','kth-student'],
    ['documents','做一張文件位置索引','列出住宿信、船票、保險和入學信各自存在哪個離線資料夾。這裡只記位置；證件號碼、登入碼及文件相片不用貼進 App。'],
    ['registration','核對校方與母校的手續時限','填入本人適用的註冊及簽署日期。若要到埗證明或學習協議，先預填，再向交換協調員核實簽署方法。','kth-student'],
    ['first-eu','核對零食和湯包成分','從香港帶食物時先查首個入境國；看清湯粉內有沒有肉類或奶類成分。無法核實的調味品改列為抵埗採購。','customs'],
    ['phone-recovery','試一次手機遺失後的登入流程','想像手機和主 SIM 同時不在身邊，檢查你還能否登入電郵、聯絡銀行及找回船票。復原碼放回你原有的安全位置。'],
  ]);
  group('抵埗當日','抵埗行程',[
    ['ferry-route','由實際碼頭規劃少步行路線','船票上抄下碼頭全名，以它作起點重查至 KTH Entré 的當日路線，逐段檢查升降機及街外步行時間。碼頭未確定前不填車程。','sl'],
    ['vanadis-route','將 Vanadis 安排成可跳過的一站','如果入閘已確認，再前往 Vanadisvägen 4。未確認時先問住宿方可否暫存、費用及時段；等書面確認才採用。','shurgard'],
    ['first-night','一個袋過到第一晚','將睡衣、乾襪、明早內衣、一套潔面保濕、充電線、本人日常所需藥物和洗澡用品放在自己會拿進房的袋。即使當晚完全不開寄存箱也能用。'],
    ['first-dinner','預留一餐不用共用廚房的晚餐','先寫一個不需煮食或開罐器的選擇，抵埗時按實際開門時間及自己飲食習慣購買。'],
    ['get-lappis','核對宿舍最後一段路','KTH 列出可在 Universitetet 轉 50 號巴士到 Lappis。將實際房舍入口設為終點，重查下車站與升降機；拖重箱時預留下一班的時間。','kth-lappis'],
    ['emergency-card','離線保存瑞典求助方法','瑞典緊急求助 112。非緊急醫療查詢 1177，外地登記電話可打 +46 771 1177 00。另記保險支援方法；不需要在這裡輸入保單號碼。','emergency'],
  ]);
  group('入住首週','宿舍',[
    ['room-walk','入住時記錄房況','在放下行李前記下已有物件及損壞，按住宿方渠道報告。照片留在私人資料夾，避免拍入其他租戶或鎖匙細節。'],
    ['bedding','確認今晚鋪床用的三件用品','分別核對床單、被袋和枕袋。毛巾也要自行安排。先看合約及 KTH 的日期條件，再決定要不要買枕頭及被。','kth-housing'],
    ['shared-kitchen','先問室友哪些廚具可以共用','逐項看煲、平底鑊、菜刀、砧板和飯盒，問清哪些屬於室友。只將缺少的一兩件加入購物清單。','kth-housing'],
    ['laundry','找出自己的洗衣房並預約一次','對照房舍地址找洗衣房，帶電子鎖匙，試預約一段空檔；看清機身圖示再決定是否買洗衣用品。','kth-lappis'],
    ['linen-price','比較「帶自己的床單」和「到埗買」','可用 DVALA 150 × 260 cm 平床單的 99 SEK 官網標價作比較。若首晚到店前已關門，先帶一套可即用的床品。','ikea-dvala'],
    ['linen-compare','比較順路那間店的床單','JYSK 的平床單 VANJA（150 × 250 cm）115 SEK；IKEA 的 DVALA（150 × 260 cm）99 SEK。兩款相差 16 SEK，先比較店舖距離、運費和實際存貨。','jysk-sheet'],
    ['towel-price','比較速乾巾和宿舍浴巾','旅行時先用自己的一條速乾巾；入住後若想添置，70 × 140 cm 的 VÅGSJÖN 官網標價為 79 SEK。門市存貨及實付價要另查。','ikea-towel'],
    ['washbag','看看現有環保袋能否兼作洗衣袋','如真的需要大袋，71 L FRAKTA 官網標價 9 SEK。實地比較體積和手柄；拖重箱當日毋須特意繞路去買。','ikea-frakta'],
  ]);
  group('交換日常','餸菜與備餐',[
    ['pantry-first','第一轉只買夠兩三餐','依飲食習慣選一種主食、一種蛋白質、一款蔬菜和一種調味。先看雪櫃位置和共用廚具，再決定包裝大小。'],
    ['grocery-words','把第一張購物單寫成中瑞對照','雞蛋 ägg、牛奶 mjölk、燕麥片 havregryn、米 ris、乳酪 yoghurt。用實際貨架上的每公斤或每公升價格比較，不只看包裝售價。'],
    ['tomato-egg','煮兩份番茄炒蛋配飯','兩餐構思：取番茄兩個、雞蛋三隻及自己的飯量。先煮飯，再炒蛋盛起，將番茄煮軟後拌回雞蛋；按人數調整。出門上課前從冷藏取出已妥善存放的飯盒。'],
    ['lentil-pot','一鍋番茄扁豆湯','洋蔥切粒炒香，加入罐頭切番茄、紅扁豆和水；依扁豆包裝指示煮至軟身。試味後配麵包，剩餘食材留給下一餐。'],
    ['breakfast','為早課留一個免煮早餐組合','在購物單放燕麥片、自己習慣的奶或植物奶、一款水果。前一晚把碗和匙放好；長途旅行前按剩餘日數購買。'],
    ['potluck','做一張香港菜分享卡','寫下菜名、主要材料及常見致敏成分，先問同桌朋友的飲食需要。用在瑞典買得到的食材試煮一小份，帶一隻公用匙。'],
  ]);
  group('交換日常','校園與活動',[
    ['welcome','把一個想參加的迎新活動排入日曆','官方春季迎新日及接待活動會更新。先看實際抵埗及領匙安排，選一項真的想參加的活動，再填時間、地點及集合方法。','kth-arrival'],
    ['swedish-cafe','約一位同學去 fika','先問對方喜歡安靜傾偈還是散步，再選課堂附近的地方。回來記一句新學到的瑞典文或一件好笑的小事。'],
    ['lecture-bag','試走一次由房門到課室的路','上課前帶平常的書包走一趟，找出雨雪天較少走樓梯的入口。把課室位置、最近洗手間和午飯位記在一起。'],
    ['trip-budget','為第一個週末遊設一個可放棄的上限','分開記往返交通、床位、當地交通和最想做的一件事；選定退改彈性和最後一班回程，再才決定是否買票。'],
  ]);
  group('歐洲短遊','願望與四季',[
    ['winter-walk','冬日散步找一盞最喜歡的窗燈','在白天先走熟的一小段街區，黃昏再訪。準備一個下雪或太冷時可改去的室內地點。'],
    ['spring-repeat','春天重訪同一個岸邊','先在冬天做一張構圖記錄；再訪時拍相同角度，寫下當時的天色、衣着與聽到的聲音。'],
    ['aurora-alt','設計看極光的備選晚上','選一項沒看見極光也值得做的室內或日間活動。交通、天氣、黑夜時段及當地條件要按目的地另查；不要把目擊當成行程保證。'],
    ['overnight','替夜車做一個伸手可取的小袋','裝入耳塞、眼罩、牙刷、紙巾、線材及明早乾襪。先用訂位條款核實有沒有床品、電源與儲物位置。'],
    ['small-museum','留下「兩小時也能成行」的目的地','選一個未去過的小展館或街區，記低最近車站、一間避雨地方和最想看的一件物件。營業時間和票價留待行前核實。'],
    ['before-weekend','離開宿舍前的五分鐘','把會壞的食材用掉，確認回程還拿得到鎖匙，預留一套返學衣物。短遊的護膚和化妝只選一個真正會用的組合。'],
  ]);
  group('離開瑞典','退宿與回程',[
    ['declutter','把帶回香港、送出、歸還的東西分開','用物品所在地核對借來的煲、書和轉插。先問接收者需要甚麼，勿自行留下私人用品或棄置宿舍家具。','kth-housing'],
    ['key-return','按自己的租約排交匙行程','對照 KTH 最新退宿清單、指定交匙箱、交還期限、最後一班交通。當天把門匙與其他要帶走的物品分開。','kth-out'],
    ['room-last','按入住照片逐處清潔和檢查','留出床底、雪櫃層架、浴室和門邊的時間。對照官方清單，在交匙前拍私人房況紀錄。','kth-out'],
    ['return-files','帶走半年記錄，核對需保留的學生文件','另存需要的成績或交換證明、可自行保留的作品及收據。保留備份後實際打開一個檔案，確認離開校園帳戶也能閱讀。'],
    ['close-storage','檢查寄存櫃及訂閱的結束程序','從自己的合約查通知期、交還要求和最後帳單。將確認電郵存回私人資料夾；此卡不會自動終止服務。'],
  ]);
  const photoPrompts = [];
  function shots(phase, type, rows) {
    for (const [id,title,note] of rows) photoPrompts.push({id,type,phase,title,note});
  }
  shots('出發前','器材檢查',[
    ['kit-test','錄十秒，再由另一部裝置播出','用打算帶的卡錄一小段，試讀卡器、數據線及手機或電腦播放。將「能否讀取」和「備份在哪裡」分開記低。'],
    ['kit-weather','為雪天留一個室內鏡頭','Pocket 4 機身不防水，原廠操作溫度由 0°C 起。落濕雪或太冷時，可隔窗拍街燈，錄下室內的聲音。保護蓋用於收納。'],
    ['kit-weight','實磅會帶上街的那一套','將機身、記憶卡、護蓋、手柄及小袋一起過磅。原廠 190.5 g 是機身參考；逐件入庫時避免把整套重量再加一次。'],
  ]);
  shots('冬季背包遊','分鏡',[
    ['chapter-ferry','第一章 · 渡輪靠岸的一分鐘','三個鏡頭各約六秒：窗邊城市輪廓、袋輪經過船艙接縫、落船後第一個路牌。最後錄一小段現場聲。'],
    ['hostel-morning','不拍陌生人也能記下青旅清晨','拍你拉上的外套拉鏈、放回袋裡的房卡套和窗邊早餐。避免拍到床位其他旅客、房號、鎖碼及帶個資的票證。'],
    ['winter-colour','收集一種顏色','在同一城市找三件相近顏色的事物，例如月台指示、手套、咖啡杯。最後寫一行當日心情，預備放在影片結尾。'],
    ['quiet-cut','錄一段可以蓋在轉場上的環境聲','找不阻礙行人的位置，停下來錄約十秒輪船、腳步或雨落簷篷的聲音。先聽回錄音，避免留下別人的私人對話。'],
  ]);
  shots('入住首週','紀錄片',[
    ['chapter-door','第二章 · 第一次打開房門','固定機位拍自己把首夜袋放在桌上，下一鏡接已鋪好的床。不要拍鎖匙齒、電子標籤或門牌。'],
    ['chapter-kitchen','第一頓在「自己家」煮的飯','食材、煮食的手、上桌後的空位各拍一鏡。記一行這道菜令你想起香港哪個地方。'],
    ['first-map','給一星期後的自己畫地圖','手繪房門至巴士站的轉角，拍下沿途的一個辨認點。回宿舍後寫低今天哪一段已經不用看地圖。'],
  ]);
  shots('交換日常','拍攝計劃',[
    ['street-capsule','五日穿搭，用同一幅牆做背景','用容易重複的構圖拍每天一張，記錄溫度、鞋和最常穿的中層。週末看看哪兩件可以一起帶上短遊。'],
    ['same-window','同一扇窗的冬與春','每月選一天以相同位置和時間拍窗外，寫下第一眼留意到的變化；不必追求完美對齊。'],
    ['chapter-sound','第三章 · 你開始熟悉的三種聲音','例如洗衣房關門、煮飯水滾、校園腳步。剪成三個短片段，由最陌生的聲音排至最有家的感覺。'],
    ['portrait-ask','一位朋友與一件他想記住的物件','先取得對方同意，問可否拍、是否可公開。若想保持私隱，只拍物件並由你手寫一句回憶。'],
    ['market-menu','一餐的購物路線','由家中未用完的飯開始，記下今天只添了哪些材料。用一張收據角落配成品照，遮住交易及會員資料。'],
  ]);
  shots('歐洲短遊','素材備份',[
    ['backup-verify','回到住宿後做兩次核對','按「日期－城市－主題」命名資料夾。複製到另一個實體裝置後，比較檔案數量並抽播開頭和結尾。未核實前保留原卡。'],
    ['journal-three','只揀一張照片寫下三句','我看到甚麼；當時沒有被拍到甚麼；一年後我想記得甚麼。補上自選地點名稱即可，毋須上載定位資料。'],
  ]);
  shots('離開瑞典','紀錄片',[
    ['chapter-ending','最終章 · 倒轉播放初到的日常','重拍入住第一晚的桌面，今次讓畫面慢慢變空。再放回渡輪抵達的第一個鏡頭，錄一句你現在想對當天自己說的話。'],
    ['memory-deliver','剪一條只給自己看的九十秒短片','從出發、抵埗、普通的一天及道別各選一幕。先保留一個不公開版本，再逐一確認人物同意後才考慮分享。'],
  ]);
  globalThis.EW_FIELD = {sources, tasks, photoPrompts};
})();
