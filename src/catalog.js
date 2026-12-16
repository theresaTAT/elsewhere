/* Elsewhere • curated starter inventory. Amounts are suggested quantities, never evidence of ownership.
   Weights are per piece or explicitly named set, planning estimates unless a manufacturer is named.
   Compact columns: id | name | subcategory | grams | qty | priority | decision | semantic tags | practical note. */
globalThis.EW_CATALOG = (() => {
  const out = [], P = {E:'必備',U:'實用',O:'隨意'}, D = {H:'香港帶',S:'瑞典買',O:'選帶',N:'不帶'};
  function section(cat, group, season, rows) {
    for (const row of rows.trim().split('\n')) {
      const [id,name,sub,grams,count,p,d,tags,note] = row.trim().split('|');
      out.push({id,name,cat,sub,g:grams==='?'?null:Number(grams),qty:Number(count),priority:P[p],decision:D[d],tags,note,season,group});
    }
  }
  section('證件與行政','general','全年',`
passport|護照|出入境|45|1|E|H|iddoc|用貼身袋收好；先確認整段旅程所需有效期。
residence|居留許可文件／卡|入境文件|10|1|E|H|permit|按自己獲發的文件準備，出發前核對當局給你的指示。
admission|KTH 錄取及住宿確認|交換文件|12|1|U|H|housinginfo|留一份可離線開啟的副本；紙本只印需要的頁數。
tickets|離線船票、車票及住宿憑證|交通及住宿|0|1|E|H|ticket|把條碼、碼頭名稱和入住地址存好；在飛行模式試開一次。
insurance|保險公司聯絡資料及保單編號|重要聯絡|5|1|E|H|contact insurance|安排一張不依賴手機的聯絡卡，附保險公司的海外撥號方式。
kthkeys|KTH 領匙確認及辦事處資料|抵達安排|5|1|E|H|keyinfo|核對自己那天的領匙地點與時間；把確認信留在隨身袋。
vanadis|Vanadis 預約及入閘確認|寄存安排|5|1|E|H|storageinfo|留低預約資料並另行確認身份核實及實際入閘安排；勿把密碼記於此。
idcopy|重要證件的離線副本|備援文件|0|1|U|H|backupid|紙本與正本分開；本工具只記存放位置，不必上載證件。
contactcard|紙本緊急聯絡卡|備援聯絡|3|1|U|H|contact|寫下家人及可住宿地點的電話，放在隨身小袋內層。
walletcard|日常付款卡|付款|5|1|E|H|card money|出發前自行確認海外交易設定；卡號不用存入行李清單。
sparecard|後備付款卡|付款備援|5|1|U|H|backupmoney|與日常銀包分開放，確認忘記手機時仍懂得如何停卡。
studentcard|學生證|校園|6|1|U|H|student|放在容易展示的位置；使用優惠前看清當地資格。
baglabel|行李牌及聯絡標籤|行李辨認|12|2|U|H|bagid|每件大行李一個；保留可聯絡的方式，不必寫完整住址。
offlineplan|抵達路線及住宿後備方案|抵達安排|0|1|E|H|route|記低碼頭、領匙、寄存及住宿各段；有 40 kg 行李時另查升降機。
`);
  section('冬衣與分層','wear','冬季',`
thermal|貼身保暖上衣|內層|165|2|E|H|base top|揀可單穿、洗完易乾的款式；先試穿整套，確認室內可以逐層除衫。
leggings|保暖打底褲|內層|145|1|U|H|base legs|長時間在戶外才加穿；先試能否舒適地套進日常長褲。
fleece|拉鏈抓絨中層|中層|305|1|E|H|mid top|拉鏈方便進入暖氣房時散熱，也可在青旅作外套。
knit|可配裙褲的針織上衣|針織|310|1|O|O|mid top smart|先拍兩套穿搭。若洗後要攤開兩日才乾，放長住行李。
coat|防風保暖外套|外套|820|1|E|H|shell coat|穿齊內層後試活動肩膊，亦試清楚背大背囊時衣袖會否縮起。
rainjacket|可折防雨外層|外套|245|1|U|O|shell rain|若厚褸本身已能應付計劃中的雨雪，兩者可擇一。
woolsox|厚身保暖襪|襪|64|2|E|H|warmfeet socks|重量按一對。換上後試鞋頭空間，另留一對乾襪在日用袋。
snowshoes|已穿慣的防潑水步行鞋|鞋履|880|1|E|H|shoes boots|重量按一對。先穿著走樓梯，再決定要不要新增一雙冬靴。
beanie|蓋耳冷帽|頭部保暖|78|1|E|H|hat|戴著試兜帽及耳機，避免整天夾耳。
wintergloves|保暖手套|手部保暖|96|1|E|H|gloves|按一對計。實試戴手套拉行李拉鏈和按手機拍攝鍵。
liner|薄內層手套|手部保暖|36|1|O|O|gloves liner|方便操作相機；先試能否套進厚手套，已有合適手套可省略。
neckwarmer|頸套／圍巾|頸部保暖|95|1|U|H|neck|揀不易拖地的長度，拉行李、搭車、拍攝時較方便。
reflector|背囊反光掛飾|夜行配件|9|1|U|O|reflect|把掛飾掛在外套或背囊外，不要被深色圍巾蓋住。
insoles|可替換鞋墊|足部舒適|74|1|O|O|insoles|按一對計；與厚襪一起試鞋內空間，毋須另買同用途鞋。
`);
  section('穿搭與場合','wear','全年',`
tee|可疊穿淨色上衣|日常上衣|135|2|U|H|top|先揀可配兩條下身的顏色；較重或難乾的款式留給長住。
shirt|可開扣襯衫|日常及正式|190|1|U|H|top formal smart|日常當薄外搭，校園活動扣起來穿；試摺起後是否太皺。
trousers|快乾深色長褲|日常下身|320|2|E|H|bottom|穿著蹲低和拉行李，檢查口袋可否穩妥放車票。
skirt|半截裙／連身裙|造型|275|1|O|O|party smart|想清楚是否願意加厚襪褲，以及在戶外轉車時是否保暖。
formalset|可分開穿的正式外搭|正式場合|380|1|O|O|formal smart|先用襯衫配已有長褲試一套，再決定是否有必要帶西裝褸。
eveningtop|晚間聚會上衣|聚會|150|1|O|O|party top|優先選能搭日常長褲和原有鞋款的一件，毋須另帶整套。
sneakers|輕便替換鞋|替換鞋履|530|1|O|O|shoes|按一對計；冬靴濕了可交替穿。若背包空間少，可先寄存。
belt|可調節腰帶|配搭|82|1|O|O|belt smart|與會帶的每條長褲試搭一次，避免只為單一造型佔位。
swimsuit|泳衣／泳褲|水上活動|130|1|O|O|swim|按自己的桑拿或泳池行程決定；先查場地衣著及毛巾安排。
sporttop|運動快乾上衣|運動服|125|1|O|O|top sport|可兼作洗衫日替換；先決定是否真的會使用宿舍或校園運動設施。
sportslegs|運動長褲|運動服|225|1|O|O|bottom sport|行山或健身可共用一條；雪地專用裝備另按活動核實。
`);
  section('內衣與貼身配件','wear','全年',`
underpants|快乾內褲|內衣|35|4|E|H|underwear sparewear|以每次洗衫相隔多少晚決定數量；抽一件連襪放隨身袋。
bra|舒適內衣／運動內衣|內衣|82|2|U|H|underlayer|按自己習慣挑款，考慮在公用洗衣房晾乾需時。
thinsocks|日常薄襪|襪|39|3|U|H|socks sparewear|重量按一對；一對留首晚，其他按洗衣安排輪換。
sleepwear|青旅睡衣／長袖家居服|家居服|270|1|U|H|sleepwear|選深夜走到共用浴室也自在的款式；青旅段放背囊頂層。
tights|保暖襪褲|裙裝配件|105|1|O|O|legs smart|帶裙裝時試穿；若行程多穿長褲，可不帶。
crossbag|有拉鏈貼身小袋|日用袋|132|1|E|H|daypouch|試放護照和手機再扣好外套，保持雙手可拉行李。
`);
  section('化妝與妝容','beauty','全年',`
baseproduct|慣用色號粉底／氣墊|底妝|69|1|U|H|makeup complexion|帶最常用色號；連盒磅重，氣墊與粉底液可先擇一。
concealer|遮瑕膏|底妝|18|1|O|O|makeup complexion|簡淡妝可只用遮瑕，先試一次日常妝容再決定。
brow|眉筆連眉刷|眉妝|9|1|U|H|makeup brow|有用開的色調可由香港帶；旋轉或削筆所需工具一併核對。
blush|兩用胭脂／唇頰膏|胭脂|27|1|O|O|makeup blush|想減重可揀自己已習慣兩用的配方，減少攜帶同色產品。
lip|常用唇色|唇妝|21|1|U|H|makeup lip|先揀一支日常色；正式妝是否需多一支，按活動決定。
eveninglip|聚會唇色|唇妝|24|1|O|O|makeup partylook|若與日常唇色上唇差別細，可把空間讓給補妝用品。
shadow|細盒眼影|眼妝|54|1|O|O|makeup eye|試出一個日常及一個晚妝；選齊所需色的細盒。
mascara|睫毛液|眼妝|19|1|O|O|makeup eye|連自己用開的卸妝用品安排；開封日期按手上產品填。
powder|細盒定妝粉|定妝|43|1|O|O|makeup powder|揀盒蓋可靠的款式，放進補妝袋，避免散粉弄污相機。
brushes|短柄化妝掃組|化妝工具|48|1|U|H|brush makeupkit|按一組計；只放實際會用的掃，套好掃頭再收納。
mirror|摺疊鏡|化妝工具|42|1|O|O|mirror makeupkit|青旅洗手間多人共用時可在床邊上妝；粉餅有鏡可省。
puffs|粉撲及透氣小袋|化妝工具|15|1|O|O|puff makeupkit|留有清洗後晾乾的地方，濕粉撲不要長期封在盒內。
`);
  section('護膚與卸妝','beauty','全年',`
cleanser|細支潔面用品|清潔|65|1|U|H|facewash|先以實際用量估算背包段所需，長住補貨可稍後決定。
remover|卸妝用品|卸妝|72|1|U|H|remover|先試能否卸走你帶的睫毛液；小瓶蓋再用袋包好。
cream|慣用面霜|保濕|83|1|U|H|skin|揀已經用開的一款，旅行段與長住補充裝分開。
lipsalve|潤唇膏|保濕|12|1|U|H|lipcare|放外套固定口袋，以免要在車站打開大背囊。
handcream|細支護手霜|手部護理|39|1|U|H|handcare|放背囊外格；擠壓式軟管比玻璃樽方便攜帶。
sunscreen|日常防曬用品|日間護理|63|1|U|H|skincare|按平時習慣選用；先試與會帶的底妝是否容易起屑。
cottonpads|可洗卸妝棉連小網袋|卸妝工具|25|1|O|O|beautytool|選可晾乾的位置；已使用其他卸妝方法就不用多帶。
`);
  section('頭髮與造型','beauty','全年',`
comb|細梳／摺梳|梳理|34|1|U|H|hairtool|揀放得入青旅浴袋的尺寸，避免濕梳接觸證件。
hairtie|髮圈及髮夾小包|造型|12|1|U|H|hairtool|有長髮時可分幾個在日用袋和浴袋，拍片前也方便整理。
shampoo|旅行裝洗頭水|洗護|72|1|U|H|hairwash|按首段洗頭次數分裝；長住大樽等看清宿舍收納空間才買。
conditioner|護髮素小支|洗護|56|1|O|O|hairwash|只在平時有使用時帶，毋須為短程逐樣買旅行裝。
heattool|個人電髮工具|電器造型|320|1|O|O|hairtool appliance|先讀機身額定電壓及插頭資料；按使用頻率決定帶不帶。
`);
  section('美甲與飾物','beauty','全年',`
nailfile|細指甲銼|指甲護理|7|1|U|H|nail|指甲勾住冷衫時可處理邊緣；金屬工具先查運輸安排。
nailclip|指甲鉗|指甲護理|23|1|U|H|nail|背包段用不到可放長住行李；按所乘交通營辦商規則收納。
polish|一支百搭指甲油|指甲彩妝|42|1|O|O|nailcolour|若不打算帶卸甲用品，可留香港，或預約活動前才在當地購買。
jewelcase|日常飾物連細分格盒|首飾|36|1|O|O|jewel smart|逐件試夾外套是否易勾起；耳環、戒指各放一格。
perfume|小容量香水|香氛|24|1|O|O|scent|挑一款常用香氣並獨立防漏；青旅共住房間先顧及同房者。
`);
  section('衛生與經期','general','全年',`
toothbrush|牙刷、牙膏及刷頭套|口腔護理|58|1|E|H|tooth|預留第一晚份量在隨身袋，即使無法取箱也可刷牙。
soap|小塊沐浴皂／沐浴露|沐浴|64|1|U|H|soap|如用固體皂，留晾乾方法；浴袋有掛鈎較方便。
periodkit|慣用經期用品隨身包|經期用品|55|1|U|H|period|按自己習慣準備一個交通延誤也夠用的小包；大包可另放。
periodbackup|經期替換內褲|經期後備|45|1|O|O|periodwear underwear sparewear|依個人習慣選擇，與用過的衣物分袋。
disposalbag|不透明棄置袋|經期收納|8|1|U|H|disposal|備幾個在隨身包，遇上沒有合適垃圾桶時可暫存。
tissue|袋裝紙巾|日常清潔|22|1|U|H|tissue|一小包收在外套口袋；補給不必全程從香港搬運。
wetbag|可重用濕物袋|乾濕分隔|32|1|U|H|wetbag|青旅濕毛巾、泳衣或濕襪短暫分隔，到住宿後攤開晾乾。
glasses|後備眼鏡及硬盒|視力用品|82|1|O|O|eyewear|有配鏡需要才加入；度數資料可另存，毋須輸入健康資料。
lenskit|慣用隱形眼鏡及護理用品|視力用品|80|1|O|O|eyewear|按實際更換週期安排；另備近身眼鏡以便夜車或青旅使用。
`);
  section('攝影與 Pocket 4','camera','全年',`
pocket4|DJI Osmo Pocket 4 機身|攝錄器材|190.5|1|U|H|camera|DJI 列明機身 190.5 g；套、繩和支架需另磅。首次用前錄一段並試回看。
gimbalcase|Pocket 4 保護套|收納保護|48|1|U|H|gimbalcase|按實際型號試套及收機，避免雲台在背囊內受壓。
strap|腕繩|防跌配件|11|1|U|H|strap|確認可固定在你使用的機身或保護套，戴手套試取放。
sdcard|相容 microSD 卡連卡盒|儲存|8|1|O|O|cardmedia|Pocket 4 可用內置儲存；長拍才需加卡，購買前對照 DJI 建議型號。
reader|與手機或電腦相容的讀卡器|傳檔|19|1|O|O|transfer reader|使用記憶卡才需要；帶去旅行前實試讀取一個大檔案。
datacable|可傳資料的 USB-C 線|傳檔|31|1|U|H|transfer charge chargewire|有些線只供充電；出發前把一段片成功複製到目的裝置。
ssd|備份用流動 SSD 連線|素材備份|128|1|O|O|backupdrive|試複製並播放檔案；把備份與相機分袋，保留原檔直至核對完成。
lenscloth|乾淨鏡頭布|清潔|8|1|U|H|cloth|單獨入袋，避免與沾有粉底或護手霜的用品混放。
tripod|可站穩的迷你腳架|固定鏡頭|125|1|O|O|tripod|確認與手頭接環能齊套安裝，先在平面試全套器材重心。
miccover|咪高峰防風毛套|收音|11|1|O|O|windmic|只為擁有的相容咪選購，出發前實拍一段戶外對白測試。
mic|無線咪及配件|收音|60|1|O|O|mic|在宿舍記錄訪問前先徵得對方同意；先用實機試連接。
cameradrybag|相機乾物袋|雨雪保護|42|1|U|H|drybag|從雪地轉入室內前預備乾袋；不代表相機可以裸機淋雨雪。
shotcard|離線 shot list|拍攝規劃|0|1|O|O|shotlist|寫一個廣角環境、一個手部細節、一段環境聲，減少臨場決定。
`);
  section('電子與電源','general','全年',`
mobile|手機|通訊|195|1|E|H|phone|出發前實試飛行模式能否開票、地址及緊急聯絡資料。
wallcharger|多插口充電器|供電|105|1|E|H|charge mains|先試同時充電話與相機，並核對裝置額定輸入規格。
europlug|適合目的地的轉插|插座|54|1|E|H|plug|按每個目的地核對插座；轉插不等同變壓器。
powerbank|流動充電器|後備電源|202|1|U|H|power|查看機身容量標示；出發前按承運商最新規則核對可否攜帶及如何收納。
sparelead|短後備充電線|充電配件|23|1|U|H|charge|放在與主充電線不同的小袋，標註可充哪些裝置。
earbuds|耳機及盒|隨身影音|52|1|U|H|audio|先下載離線音樂，夜車上使用時留意報站。
laptop|手提電腦|大學設備|1350|1|U|H|computer|輸入自己實磅重量，火牛和保護套分項，預先整理課程所需軟件。
laptoplead|手提電腦火牛及電線|供電|250|1|U|H|computercharge|若多插口充電器能穩定滿足電腦所需功率，可避免重複帶。
sleeve|電腦保護套|電子收納|175|1|O|O|sleeve|背囊已有合適防護夾層，可量度空間後再決定。
ethernet|短網絡線|宿舍上網|45|1|O|O|net|先了解房內路由器及電腦接口；不急於連轉接頭一起買。
simtool|換卡針及手機卡小盒|通訊備援|6|1|O|O|sim|用實體 SIM 才帶；原有 SIM 固定在盒內並標籤。
`);
  section('校園與文具','general','全年',`
pens|常用筆及筆芯|文具|22|1|U|H|pen|只帶慣用款及一支後備，長住時缺甚麼再添。
notebook|薄筆記簿|上課與記錄|105|1|U|H|notebook|可兼用作路線及旅行手記，減少多本簿同時佔位。
folder|輕薄 A4 文件套|行政收納|33|1|U|H|folder|留空位放合約及領匙文件，不要用來收藏唯一證件正本。
bottle|防漏水樽|補水|165|1|U|H|water|先裝水側放試漏；行李重量數字按空樽計，飲用水另計。
lunchbox|可加熱飯盒|校園午餐|220|1|O|S|foodbox mealbox|先查宿舍已有甚麼及自己會否帶飯，再按實際廚房設備選購。
tote|可摺購物袋|上課與日用|55|1|U|H|daybag|疊成手掌大小，可裝超市補貨或借來的課本。
`);
  section('青旅與睡眠','general','全年',`
lock|自備細掛鎖|青旅櫃桶|66|1|U|H|lock|預先看青旅儲物櫃是否需自備鎖，核對鎖樑大小。
earplugs|耳塞及小盒|睡眠|9|1|U|H|earplug|短住前先試是否舒服；放在床邊可摸到的固定位置。
eyemask|眼罩|睡眠|26|1|U|H|mask|夜車、多人房及夏季較光的早晨均可用。
traveltowel|快乾旅行毛巾|沐浴|145|1|U|H|towel|先查青旅是否供應；首晚及桑拿可共用，留地方晾。
slides|防滑浴室拖鞋|共用浴室|152|1|U|H|slipper|按一對計；選洗完可快乾的款式，與乾淨衣服分袋。
showerbag|可掛式浴袋|共用浴室|72|1|O|O|bathbag|在沒有置物架時可掛起；用一個已有細袋也可。
pouch|床頭細袋|夜間收納|27|1|O|O|bedpouch|睡前把眼罩、耳塞、眼鏡放同一袋，早起不必開燈找東西。
daydrybag|背囊內防水袋|雨雪收納|56|1|U|H|drybag|先收好後備襪和內衣；背囊防雨罩未必包到貼背位置。
dryline|旅行晾衣繩|洗衣晾曬|35|1|O|O|laundry|先問住宿可否掛繩，無需自帶時用浴室晾架。
foodsnack|一份熟悉的旅途小食|轉車補給|65|1|O|O|snack|在當地補充也可；跨境前核對目的地食品規則。
`);
  section('健康與應急','general','全年',`
personalmed|個人常用藥及原包裝|個人藥品|?|1|E|H|personalmed|如有需要，按處方與當地規則準備；稱實際包裝，首晚份量保持隨身。
medlist|個人藥物資料／處方副本|醫療文件|5|1|O|H|medinfo|有處方才準備；勿把完整病歷或證件號碼輸入此工具。
firstaid|日常小護理包|應急小物|52|1|U|H|firstaid|選自己懂用的用品；出發前檢查包裝及日期。
blister|防磨腳貼|步行護理|12|1|U|H|footcare|已有合適步行鞋亦可留少量備用，不必帶整盒。
thermometer|細體溫計|日常護理|29|1|O|O|healthkit|長住宿舍用；先查電池，與藥物分格收好。
dental|牙醫聯絡或覆診資料|個人安排|0|1|O|O|medinfo|如有後續牙科安排，記低診所聯絡及保險查詢方法；不必存影像。
`);
  section('宿舍與家居','general','全年',`
bedlinen|床單、枕袋及被袋套裝|床上用品|640|1|U|H|bedlinen|核對租約、尺寸及到埗套裝；先放一套首晚取得到的床品。
frakta|IKEA FRAKTA 大袋|搬入與洗衣|?|1|O|S|movingbag laundrybag|適合搬輕件或運洗衣；已有摺袋可先用，不用為第一程預買。
hang|防滑衣架小組|衣櫃|160|1|O|S|hanger|入住後先數房內衣架，再按真正會掛的外套件數添置。
desk|書檯燈|書桌|?|1|O|S|desk|先試房內夜晚照明，再決定要不要增添，保留退宿處理計劃。
linenbag|洗衣網袋|洗衣|30|1|U|H|laundry|小件內衣和襪集中一袋；先查房屋的洗衣房預約方式。
detergent|細包洗衣用品|洗衣|45|1|U|O|laundry soaplaundry|只為旅途首次洗衣預留少量；長住按洗衣房指引購買。
labels|姓名貼及油性筆|共用廚房|26|1|U|H|label|冰箱盒及廚房架上寫名字和日期，退宿時較易認領。
towelhome|宿舍用大毛巾|浴室|380|1|O|S|towel|快乾巾可先頂幾晚；看清浴室掛位再揀大細。
cleancloth|抹布組|家居清潔|52|1|O|S|clean|先看公用廚房是否已有，再分浴室和煮食區使用。
slippershome|室內保暖拖鞋|家居鞋|210|1|O|O|homefoot|按一對計；厚襪可否取代，入住後較易決定。
`);
  section('煮食與亞洲食材','general','全年',`
chopsticks|可重用筷子|餐具|24|1|U|H|utensil|按一對計。到埗首餐和國際飯聚都可用，配一個洗得的套。
rice|少量米／主食|常備食材|500|1|U|S|staple|先買能吃完的小包，看看共享櫃空間及自己煮飯的頻率。
soy|小樽醬油|調味|180|1|O|S|condiment|抵埗才買可免行李滲漏；照顧同住者，樽身標好姓名。
spices|常用調味粉|調味|35|1|O|S|condiment|記低最常做的兩道菜需要甚麼，先買其中共用的一種。
pan|日常煮食鍋|廚具|?|1|O|S|cookware|到 Lappis 查看共享廚房及爐具，再問室友有哪些可以共用。
recipe|香港家常菜食譜卡|文化交流|3|1|U|H|recipe|記下兩人份做法及可替代材料；飯聚前向參加者確認飲食需要。
teabags|香港茶款小包|文化交流|25|1|O|O|gift tea|用有標示的原包裝，分享時讓朋友查看成分；先核對攜帶規則。
boxclips|密封夾小組|食材保存|18|1|O|S|foodstore|入住後按米、意粉及零食的開包數選購，毋須搬整盒。
groclist|第一餐購物便條|買餸|0|1|U|H|groceries|寫低兩餐共用食材及可直接吃的一餐，抵埗疲倦時少作決定。
`);
  section('戶外與運動','general','冬季',`
trailbag|輕便日行背囊|戶外收納|195|1|O|O|hikeday|若平日上課用袋已合身，可先用同一個，別為短行另買。
sunglasses|太陽眼鏡及盒|戶外配件|68|1|O|O|sunwear|日間戶外按自己需要帶；留意與帽及相機取景有沒有衝突。
torch|小頭燈連電池|戶外照明|82|1|O|O|torch|有已安排的夜間戶外行程才準備，先試亮度及續航。
skiwear|滑雪外層及褲套裝|雪上活動|?|1|O|O|skikit|先問活動方租借清單、尺碼和包含項目，再決定哪些有需要自備。
skigoggles|雪鏡|雪上活動|145|1|O|O|skigoggle|只在確定滑雪而租借組合未包含時考慮，與頭盔同時試戴。
thermos|保溫杯|戶外飲用|265|1|O|O|water insulated|跟日常水樽擇一；長時間等車或拍夜景時可帶暖飲。
`);
  section('社交、手作與手帳','general','全年',`
postcards|香港明信片小套|文化交流|25|1|O|O|gift journal|用家鄉街景作破冰話題；留一張寫給交換期末的自己。
gamecards|小盒紙牌遊戲|社交|92|1|O|O|social|選能用一分鐘解釋玩法的遊戲，方便青旅及宿舍同桌加入。
hobbykit|一個手掌大小的興趣工具包|創作|110|1|O|O|creative|在鈎織、畫畫等興趣中選一樣；按旅館空間及運輸規則整理工具。
sketch|小畫簿及鉛筆|速寫|110|1|O|O|creative notebook|帶一本就夠，可用在碼頭等候時記錄天色和輪廓。
tape|細卷紙膠帶|手帳|15|1|O|O|journal|取少量繞在舊卡上，用來貼車票及咖啡店收據。
envelope|紙票、收據及小卡信封|旅行手帳|12|2|O|O|journal|每次週末旅行用一個，封面寫地點及月份。
prompts|交換記錄題目卡|回憶記錄|0|1|O|O|journal shotlist|每個月回答同一題：有哪件以前陌生的事，現在已做得自然？
`);
  section('修補與衣物保養','general','全年',`
sew|細針線包|衣物修補|17|1|U|H|repair|帶與外套相近顏色的線；針妥善封好，運輸前查攜帶規則。
patches|布料自黏修補貼|衣物修補|11|1|U|H|patch repair|選適合外套布料的一小片；先看說明能否用在防水面料。
button|後備鈕及小袋|衣物修補|5|1|O|O|repair|只帶實際會穿的外套、襯衫附送的鈕，按顏色或衣物分袋。
lint|迷你黏毛滾輪|衣物保養|52|1|O|O|clothingcare|深色正式裝特別顯毛屑；先試已有膠紙能否應付。
band|可重用捆帶|臨時固定|18|2|U|H|repair tie|可捆好電線或鬆散帶尾；不要用來承重或替代損壞行李輪。
pulltab|拉鏈替換繩圈|行李修補|7|2|O|O|repair|原本的拉片脫落時可穿入；出發前先檢查主行李拉鏈齒。
`);
  section('退宿與回程','general','全年',`
baggagescale|便攜行李磅|回程稱重|95|1|U|H|scale|在香港和回程各磅一次；記下行李篋空重，勿把預計 40 kg 當機票限額。
returnfolder|退宿交收及按金文件夾|交收|0|1|U|H|checkout|將交匙、清潔要求及退款來往電郵存離線；待有正式通知才填日期。
returnbags|可轉贈物品清單|二手與捐贈|0|1|U|H|donate|記下哪些重物計劃轉送或帶走，到離開前才確認接收安排。
box|回程寄件紙箱|寄送|?|1|O|S|ship|確定需要寄件後才找合尺寸紙箱，連同包材一起磅。
filmarchive|交換素材總索引|回程備份|0|1|U|H|archive|列好原檔和兩處備份的位置，抽查能否播放，再清理記憶卡。
`);
  return out;
})();
