# 人生選擇器 v1.0 Alpha 4

將 index.html、css、data、js 一起放進 GitHub Pages 發布目錄。用 python3 -m http.server 8000 啟動後瀏覽 http://localhost:8000/，直接雙擊 HTML 無法載入資料。Alpha 4 使用獨立的瀏覽器存檔與結局圖鑑，不讀取 Alpha 3 進度。

## 內容維護

- data/events.json 放 2020 到 2036 主線。data/worlds.json 放 12 個世界與 24 個結局。js/story.js 按事件索引推進，請保持順序。
- data/archive.json 的 news 是五則史實與公告連結。人物情節均為虛構，2027 年起為架空未來。world 與 work 依世界和職業索引提供過場。
- rows 每列開頭為年份、主線索引、姓名、身分、標題。回訪時多兩欄，依初遇的選擇決定回憶。接續為故事與兩組選項，每組依序為標籤、自身後果、他人後果、效果值。A 增加對應技能，B 改變劇情結餘（萬元）。js/archive.js 負責插入事件與回顧。
- data/careers.json 和 tasks.json 按相同順序對應。前後四職各對應資訊、商管、創作、實作。每局按前兩項專長提出四份工作。薪資為遊戲設定，現金不含日常收支。
- js/impact.js 和 data/consequences.json 處理決定後果。js/episodes.js、js/interaction.js 與 data/missions.json 處理實作。文字使用本機規則，沒有呼叫 AI 服務。
