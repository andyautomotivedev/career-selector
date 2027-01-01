# 人生選擇器 Alpha 3
把 alpha/ 放到 career-selector 儲存庫根目錄。在根目錄執行 python3 -m http.server 8000，造訪 http://localhost:8000/alpha/ 。資料以 fetch 載入，請勿直接雙擊 HTML。無須建置。
data/events.json 為各階段事件，worlds.json 為世界線和結局，careers.json 為職業，tasks.json 為職業題目。職業與任務按相同索引配對，答案判定及互動輸入在 js/interaction.js。請保留各階段的順序，因為事件效果依索引寫在 js/story.js。選項 tag 對應資訊、商管、創作、實作（0 到 3）。部分動態對話與介面文字在 js/view.js。js/state.js 負責存檔，js/main.js 載入資料。Alpha 3 使用獨立存檔與結局圖鑑，不會讀取或覆蓋 Alpha 2 的進度，需在同一瀏覽器與相同網站來源才能續玩。

## 選擇的後果
每次決定後先看自己和身邊的人的變化，再繼續故事。展開紀錄可回顧過去的選擇。試著在 2028 年採取不同的交接方式，再比較 2030 年投入的時間如何改變小岑在 2031 年的回應。

data/consequences.json 和 js/impact.js 管理後果與跨年事件。data/missions.json 和 js/episodes.js 負責新增的互動。文字輸入採用本機規則或保留在故事中，小岑的回覆以你投入的時間和關係為準。金額只計算劇情事件，未模擬完整收支。未來情境皆為虛構。
