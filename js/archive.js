function nextLetter() {
  if ((z.i === 4 && !z.side[4]) || (z.i === 9 && !z.side[9])) return;
  if (z.i === 10 && z.letters[2029] === undefined)
    return [
      "2029",
      10,
      "小岑",
      "工作手記",
      "沒人寫進交接表的那一天",
      [
        "你保留的覆核席位第一次攔下錯誤。",
        "你交付的自動流程被退件，前同事寄來截圖。",
        "工作室接了第一件善後委託。",
      ][z.a[9]] + archive.work[z.job],
      "和小岑還原現場，補上反例",
      "你留下可重現的工作紀錄。",
      "小岑要求在修訂版署上她的名字。",
      String(z.job % 4),
      "先接急單，把問題交給窗口",
      "你收到三千元急件費。",
      "小岑自己留到深夜，隔天取消你們的午餐。",
      "0.3",
    ];
  return archive.rows.find(
    (r) =>
      (+r[0] !== 2051 || z.side[13]) &&
      +r[1] === z.i &&
      z.letters[r[0]] === undefined,
  );
}
function historyCard(y) {
  const n = archive.news[y - 2022];
  if (n)
    return (
      '<div class="press"><b>史實回顧　' +
      n[0] +
      "</b><p>" +
      n[1] +
      '</p><a target="_blank" rel="noopener" href="' +
      n[2] +
      '">查看原始公告 ↗</a></div>'
    );
  return y === 2039
    ? '<div class="press"><b>架空市報 · ' +
        worlds[z.world][0] +
        "</b><p>" +
        archive.world[z.world] +
        "</p></div>"
    : "";
}
function letterPage(r) {
  const y = +r[0],
    old = archive.rows.find((x) => x[2] === r[2] && +x[0] < y);
  const b = old ? 8 : 6;
  const past = old ? trace("letter" + old[0]) + r[5 + z.letters[old[0]]] : "";
  frame(
    y,
    y - 2004 + " 歲 ／ " + (y < 2027 ? "虛構人物故事" : "架空未來"),
    historyCard(y) +
      "<b>" +
      r[2] +
      "　·　" +
      r[3] +
      "</b><h2>" +
      r[4] +
      "</h2>" +
      (past ? '<div class="note">' + past + "</div>" : "") +
      "<p>" +
      r[b - 1] +
      '</p><div class="choices">' +
      [0, 1]
        .map(
          (k) =>
            '<button data-letter="' +
            k +
            '"><i>' +
            "AB"[k] +
            "</i>" +
            r[b + 4 * k] +
            "</button>",
        )
        .join("") +
      "</div>" +
      timeline(),
  );
  app.querySelectorAll("[data-letter]").forEach(
    (btn) =>
      (btn.onclick = () => {
        const k = +btn.dataset.letter,
          p = b + 4 * k;
        z.letters[y] = k;
        if (k) z.cash += +r[p + 3];
        else z.s[+r[p + 3]]++;
        if (y === 2029) z.junior += k ? -1 : 1;
        z.log.push([y, r[4], r[p]]);
        receipt(
          "letter" + y,
          y === 2022 ? "2022.12" : y,
          r[p],
          r[p + 1],
          r[p + 2],
          past,
        );
        persist();
        render();
      }),
  );
}
function portraits() {
  return (
    "<details><summary>六封回信 · 他們留給你的話</summary>" +
    archive.rows
      .slice(6)
      .map(
        (r) =>
          "<p><b>" +
          r[0] +
          "　" +
          r[2] +
          "</b><br>" +
          r[10 + 4 * z.letters[r[0]]] +
          "</p>",
      )
      .join("") +
    "</details>"
  );
}
function historyCardForEntry(p) {
  return String(p.id).startsWith("letter") ? historyCard(parseInt(p.year)) : "";
}
