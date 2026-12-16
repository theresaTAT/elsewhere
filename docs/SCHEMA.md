# 資料模型和架構

## 分檔

src/catalog.js 儲存物品起始建議。src/fieldnotes.js 儲存有核對日期的參考資料及起始手記。src/rules.js 是可擴展的情境表。src/core.js 提供純函式和 v1 驗證。src/store.js 封裝本機持久儲存，介面不直接寫資料庫。packing、journeys、studio、finance、life、settings 及 home.js 各自管理畫面，共用 ui.js 的表單和對話框。boot.js 等待資料庫就緒後才顯示內容。

npm run build 將共用來源生成 PWA 靜態檔案和可單獨打開的 HTML。PWA 的 service worker 以資源雜湊更新快取。程式沒有第三方腳本、追蹤碼、網上字體、外部 AI 或帳戶依賴。

## v1 快照

| 資料 | 主要欄位與關係 |
| --- | --- |
| items[] | id、name、cat、sub、group、qty、g、basis、dimensions、priority、own、buy、decision、season、tags、cost、currency、costType、note、source、confidence。detail 是衣物與美妝的補充欄位。photo 只接受本機重編碼的 JPG、PNG 或 WebP 資料。 |
| items[].alloc[] | bag 指向 bags.id。qty 是分配件數，packed 是實際已放入數量。每個袋在同一款物品只出現一次。 |
| bags[] | id、name、type、tare（空袋 g 或 null）、limit（總額 kg 或 null）。類型會影響預設可取位置。 |
| items[].offers[] | shop、amount、cur、url、date、stock、note。比較不同尺寸或套裝時保留規格說明。 |
| trips[] | id、name、days、minTemp、maxTemp、stay、activities、bags、laundry、camera、beauty、comfort、limit。rows 保留物品 id、所需件數、done 及 why 理由。unmet 表示欠缺對應物品，omitted 表示為限額略去的舒適用品。 |
| sets[] | id、type、name、items[]、note。穿搭與妝容均使用物品 id，所以修改色號或相片只需一次。 |
| plans[] | 日期可空。id、type、phase、title、note、source、date、time、place、trip、items[]、done、steps[]、mark、photo、stage、backup1、backup2、backupWhere。手記、行程及食譜共用結構。 |
| expenses[] | id、name、date、amount、currency、rate、rateDate、cat、trip。折算金額等於 amount × rate，顯示及 CSV 才四捨五入。 |
| budgets[] | id、amount（本幣）、cat、trip。空分類或空旅程代表不限該維度。 |
| prefs | theme、可選的 textSize（standard／large）、base、currencies、arrival、housing、storageName、storage、target、cold、washCycle、noWash、可選的 arrivalCard。lastBackup 在快照頂層。 |

## 規則與資料界線

每個情境的檢查項有標題、任一可接受用途標籤、所需件數及舒適選項。系統依可取袋的已執件數、已分袋件數、其他位置及擁有狀態依序回報。日常衣物可以同時適用於多個情境。生成器合併相同物品，衣物數量依日數及洗衣規則計算，必要品與編輯過的妝容組合會保留。日夜溫差和寒冷下限會影響相應衣物。生成器不預測天氣，不計算袋內體積。

新網站和獨立 HTML 優先以 localStorage 儲存快照，沿用 elsewhere-fieldbook-v1。已有 IndexedDB 快照的網站繼續讀寫原紀錄。瀏覽器支援時，網站透過 Web Locks 協調多分頁寫入。在網站上，localStorage 空間不足時可將快照整份轉存 IndexedDB。prefs.finlandGermanyChecked 保存背囊清單已勾選的項目 ID。互動先對副本進行驗證，成功保存才更新畫面。新版本草稿失敗會保留原資料。JSON 備份不綁裝置。不支援的版本、部分損壞資料、無效數量、重複識別碼及懸空物品連結會被拒絕。
