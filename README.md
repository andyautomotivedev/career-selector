# 職涯選擇器 v0.3
在 Codespaces 把 ZIP 放到 repo 根目錄，依序執行
```bash
unzip Career-Selector-Zensical-v0.3.zip -d /tmp/career-v03
bash /tmp/career-v03/upgrade-career.sh
source .venv/bin/activate
zensical build
zensical serve
```
腳本先備份至家目錄，保留網站設定和其他首頁內容。若有舊 game.html，確認新版正常後可移出 docs。手動安裝則只複製 docs/career/，首頁採用 [職涯選擇器](career/index.md)。獨立測試才使用隨附的 zensical.toml。需 HTTP 伺服器、預設目錄網址及允許行內事件。
## 架構
index.md 掛載 Web Component，css/style.css 套用於 Shadow DOM。js/game.js 包含兩年代劇情、決策、存檔與結局，office.js 繪製 SVG，economy.js 結算房貸、投資及退休帳戶。data/careers.json 各列依序為職業、入門技能、案件、線索、專長、退休活動、獨立事件標題、故事、兩個選項、末章標題、傳承與 AI 結局。新增職業時同步維護 game.js 的薪資倍率。
## 模擬設定
兩年代各有五組工作與生活決策，事件間可逐年或快速結算。所有數字皆虛構，單位為新台幣萬元。薪資與生活費年增 1.9%，房價年增 3.6%。退休帳戶按薪資提撥 6%，無息。房貸八成、固定年息 2.4%、30 年本息均攤。基金依隨機報酬計價，未模擬賣出。負現金視為無息負債。淨資產含房產、退休金及基金，扣除房貸。不同結局時間不宜直接比較。新舊版本存檔分開，不轉移 v0.2 進度。
