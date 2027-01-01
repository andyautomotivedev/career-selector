function skyline(y) {
  let future = +y >= 2036;
  return (
    '<svg viewBox="0 0 340 580" preserveAspectRatio="xMidYMax slice"><circle cx="255" cy="423" r="53" fill="#ffedbe"/>' +
    Array.from({ length: 18 }, (_, k) => {
      let h = 26 + ((k * 31) % 86) + (future ? 35 : 0),
        x = k * 21;
      return (
        '<path fill="#355560" d="M' +
        x +
        " 580v-" +
        h +
        "h20v" +
        h +
        '"/><path stroke="#ffd68a" stroke-width="4" stroke-dasharray="4 7" d="M' +
        (x + 5) +
        " " +
        (588 - h) +
        "v" +
        h +
        '"/>'
      );
    }).join("") +
    '<path fill="#153542" d="M0 580V525L46 502L96 525V555H155V519H260V540H340V580"/><path stroke="#123440" fill="none" stroke-width="3" d="M26 540V401M8 410H48M0 410Q130 471 340 390M0 421Q130 486 340 400"/></svg>'
  );
}
function frame(y, group, html) {
  app.innerHTML =
    '<header>人生選擇器　/　TAIWAN 2020　<button data-nav="home">回到封面</button></header><article><aside style="background:' +
    (+y >= 2036 ? "linear-gradient(#1c405a,#896590 70%,#eea16e)" : "") +
    '">' +
    skyline(y) +
    "<h1>" +
    y +
    "</h1>" +
    group +
    "</aside><section>" +
    html +
    "</section></article><footer>v1.0 α04　·　" +
    (ok ? "本機自動存檔" : "本機儲存不可用") +
    '<button data-nav="album">人生圖鑑 ' +
    book.length +
    " / 24</button></footer>";
  scrollTo(0, 0);
}
function home() {
  let saved = false;
  try {
    saved = !!localStorage.getItem(key);
  } catch {}
  frame(
    2020,
    "高一的夏天　／　台灣",
    `<b>那年我們十六歲</b><h2>老師說，選一個以後<br>不會失業的科系。</h2><p>你問老師哪一個不會失業。<br>他看了一眼手機上的疫情新聞，說下星期再回答你。</p><p>後來，你等了四十九年。</p><p><small>八種職業，六封跨越數十年的回信。你還認得當年寫信的人嗎？</small></p><div class="choices">${saved ? '<button class="go" data-nav="resume">繼續上一次的人生 →</button>' : ""}<button class="${saved ? "" : "go"}" data-nav="fresh">${saved ? "重新開始（覆蓋進度）" : "寫給未來的我 →"}</button></div><details><summary>關於這一屆與史實來源</summary>2004 年出生，2020 選課、2022 升學。真實新聞與虛構人物交織，2027 起為架空未來。現金僅記錄劇情收支，單位為萬元，不含日常薪資。所有投資損益均為遊戲假設。<p><a href="https://www.moe.gov.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=8BF1696CC31F4FE9" target="_blank">教育部停課公告</a> · <a href="https://www.cna.com.tw/news/afe/202107300288.aspx" target="_blank">中央社航運股報導</a> · <a href="https://www.ceec.edu.tw/xmdoc/cont?sid=0J344403835063802563&xsmsid=0J018586101460336585" target="_blank">大考中心</a> · <a href="https://pip.moi.gov.tw/Upload/Statistics/season/113Q2/113Q2_113%E5%B9%B4%E7%AC%AC2%E5%AD%A3%E4%BD%8F%E5%AE%85%E8%B3%87%E8%A8%8A%E7%B5%B1%E8%A8%88%E5%BD%99%E5%A0%B1%E5%85%A8%E6%96%87.pdf" target="_blank">內政部住宅統計</a></p></details>`,
  );
}
function album() {
  frame(
    2069,
    "平行人生",
    worlds
      .map(
        (w, i) =>
          "<div>" +
          w[0] +
          "<br>" +
          [0, 1]
            .map(
              (k) =>
                '<span class="tag">' +
                (book.includes(i * 2 + k) ? w[9 + 2 * k] : "待探索") +
                "</span>",
            )
            .join("") +
          "</div>",
      )
      .join("") + '<button data-nav="home">回封面</button>',
  );
}
function render() {
  if (z.pending) return consequencesPage();
  if (nextLetter()) return letterPage(nextLetter());
  if ([3, 4, 7, 9, 10, 13].includes(z.i) && !z.side[z.i]) return episode();
  if ([0, 1, 2, 6, 9, 11].includes(z.i) && !z.taken[z.i]) return extra();
  let i = z.i,
    c = careers[z.job],
    w = worlds[z.world],
    stat =
      "<small>" +
      ["普通受薪家庭", "有一筆教育基金", "家裡有間老車行"][z.family] +
      "　·　劇情結餘（可負債） " +
      z.cash.toFixed(2) +
      " 萬</small>";
  if (i === 14) {
    book = [...new Set([...book, z.end])];
    persist();
    let n = 9 + 2 * (z.end % 2);
    return frame(
      2069,
      "65 歲　／　" + w[0],
      `<b>人生結局　${z.end + 1} / 24</b><h2>${w[n]}</h2><p>${w[n + 1]}</p><div class="bubble"><b>2020 寄出的明信片 · 給 ${safe(z.name)}</b><br>${safe(z.letter)}</div><div class="note">你讀了${z.major}，第一份工作是${c[0]}。<br>${z.car ? "那支車鑰匙還在你口袋裡。" : z.thanks ? "你還留著第一次和 AI 對話的截圖。" : "你保留了高一那張選課單。"}<br>阿哲${z.friend >= 2 ? "坐在對面，問你還想重來一次嗎？" : "寄來一張明信片，背面畫著你們的高中。"}</div>${stat}${bonds()}<h3>他們後來怎麼了？</h3><div class="near result">${z.dad >= 3 ? "爸爸還是每週五留一副碗筷，那張老桌子有你的位置。" : "爸爸寄來一本舊相簿，晚餐那一頁留了一個空位。"}<br>${z.sis >= 3 ? "妹妹辦了自己的展。入口那面牆寫著「謝謝當年讓我有機會練習的人」。" : "妹妹靠自己完成了第一本畫冊。你從別人的貼文才知道。"}<br>${z.junior >= 3 ? "小岑把你當年的回信印成講義，教新人怎麼帶下一個人。" : "你最後一次看見小岑的名字，是在另一個團隊的署名欄。"}</div>${portraits()}${timeline()}<details><summary>翻閱 49 年的決定</summary>${z.log.map((l) => "<p><b>" + l[0] + "</b> " + l[1] + "<br>" + l[2] + "</p>").join("")}</details><div class="choices"><button class="go" data-nav="fresh">再當一次十六歲的我</button><button data-nav="album">看人生圖鑑</button></div>`,
    );
  }
  let r = row(),
    opts = r.slice(4).filter((_, k) => k % 2 === 0);
  if (i === 2) {
    opts.shift();
    r[3] = "你沒有買股票。這個暑假，你還可以做一件事。";
  }
  if (i === 8)
    opts = [rank()[0], rank()[1], rank()[0] + 4, rank()[1] + 4].map(
      (n, k) =>
        careers[n][0] +
        " · " +
        (k % 2 ? "轉向第二專長，補訓 2 萬" : "依累積經歷錄取"),
    );
  if (i === 9)
    r[3] =
      "你的工作是" +
      c[0] +
      "。主管想把「" +
      c[2] +
      "」做成 AI Skill。阿哲說他的部門也收到同一份表格。";
  if (i === 10 && z.a[9] === 2) {
    r[2] = "最重要的客戶不續約了";
    r[3] =
      "你和阿哲的工作室失去最大一張單。客戶用你們交付的成果訓練了自己的模型。阿哲把最後一把辦公室鑰匙放到桌上。";
  }
  if (i === 10 && z.a[9] === 0) {
    r[2] = "留下來的那一個人";
    r[3] =
      "例行工作被自動化，主管問你願不願意留下來接手系統無法判斷的例外。新人把你的覆核表印了出來，問明天還用得上嗎？";
  }
  if (i === 10) opts[1] = "回到現場，專攻" + c[3];
  let fact = {
    1: "史實 ｜ 2021 年 5 月 19 日起停止到校，改為線上學習。",
    2: "故事中的進出價格與損益為模擬值。",
    3: "史實 ｜ 111 學年度起，學測依 108 課綱命題。",
    6: "史實 ｜ 2024 年第二季，全國房價所得比 10.65 倍。",
  }[i];
  frame(
    r[0].slice(0, 4),
    Math.floor(+r[0]) - 2004 + " 歲　／　" + r[1],
    `<div class="row"><b>${i < 9 ? "青春篇" : i < 12 ? "職場篇" : "未來篇"}</b><small>主線 ${i + 1} / 14</small></div><h2>${r[2]}</h2>${z.note ? '<div class="note">' + z.note + "</div>" : ""}<p>${r[3]}</p>${fact ? "<p><small>" + fact + "</small></p>" : ""}<div class="choices">${opts.map((o, k) => '<button data-pick="' + (i === 2 ? k + 1 : k) + '"><i>' + String.fromCharCode(65 + k) + "</i>" + o + "</button>").join("")}</div><details><summary>我的履歷與經歷</summary>${stat}<p>${["資訊", "商管", "創作", "實作"].map((v, k) => '<span class="tag">' + v + " " + z.s[k] + "</span>").join("")}</p>${z.log.map((l) => l[0] + "　" + l[2]).join("<br>")}</details>`,
  );
}
