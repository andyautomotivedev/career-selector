const peers = ["爸爸", "妹妹", "阿哲", "小岑"],
  abilities = ["資訊", "商管", "創作", "實作"];
function snapshot() {
  return [Math.round(z.cash * 10000), ...z.s, z.dad, z.sis, z.friend, z.junior];
}
function bonds() {
  return (
    '<div class="bonds">' +
    snapshot()
      .slice(5)
      .map(
        (v, i) =>
          "<span>" +
          peers[i] +
          " · " +
          (i === 3 && z.i < 8
            ? "未相識"
            : v >= 4
              ? "信任"
              : v >= 2
                ? "親近"
                : v >= 0
                  ? "普通"
                  : "疏遠") +
          "</span>",
      )
      .join("") +
    "</div>"
  );
}
function trace(idx) {
  const r = z.timeline.find((x) => x.id === idx);
  return r ? r.year + " 年，你選了「" + r.choice + "」。" : "";
}
function applyImpact(i, k, r) {
  let x = consequences[i]?.[k];
  if (!x) {
    const w = missions[z.world],
      late = i === 13;
    x = {
      self: late
        ? "你的表態成為「" + w.label + "」最後一次表決的紀錄。"
        : "你在「" + w.label + "」裡選擇了自己的位置。",
      others: w[(late ? "last" : "first") + (k ? "B" : "A")],
      delta: [0, 0, 0, 0],
    };
  }
  let [d, s, a, j] = x.delta;
  z.dad += d;
  z.sis += s;
  z.friend += a;
  z.junior += j;
  let echo = "";
  if (i === 5 && z.sis >= 3) {
    echo = trace(1) + "妹妹幫你做了作品集封面，創作 +1。";
    z.s[2]++;
  }
  if (i === 7 && z.dad >= 3) {
    echo = "爸爸把你的實習作品拿給老朋友看，替你約到一次現場見習，實作 +1。";
    z.s[3]++;
  }
  if (i === 8 && z.friend >= 4) {
    echo = trace(1) + "這次阿哲借你空房試住，省下搬家費 8,000 元。";
    z.cash += 0.8;
  }
  if (i === 10) {
    echo =
      trace(9) +
      (z.junior >= 3
        ? "小岑帶來第一份委託，分給你 2 萬元。"
        : z.junior < 0
          ? "小岑讀了訊息，沒有加入你的計畫。"
          : "小岑願意再談，但想先知道誰會被留下。");
    if (z.junior >= 3) z.cash += 2;
  }
  if (i === 11) {
    echo =
      "你投下的一票只影響機率。全城最後走向「" + worlds[z.world][0] + "」。";
  }
  if (i === 12) echo = trace(11) + "現在你第一次體會到這個世界的代價。";
  if (i === 13)
    echo =
      "你在 2048 年的資源分配" +
      (z.shared
        ? "照顧到雙方，讓兩邊都有人願意出席。"
        : "讓一方缺乏資源，對方拒絕出席。") +
      (z.a[12] !== k
        ? " 兩次選擇方向不同，這次由支持者決定最後結果。"
        : " 你兩次的選擇一致，決定了最後結果。");
  if (i === 8)
    r[4 + k * 2] = careers[z.job][0] + (k % 2 ? "（轉行）" : "（本行）");
  if (i === 10 && k === 1) r[6] = "回到現場，專攻" + careers[z.job][3];
  z.log.at(-1)[2] = r[4 + k * 2];
  receipt(
    i,
    r[0],
    r[4 + k * 2],
    x.self + (z.note ? " " + z.note : ""),
    x.others,
    echo,
  );
  z.note = "";
}
function receipt(id, year, choice, own, others, echo = "") {
  const now = snapshot(),
    labels = ["現金", ...abilities, ...peers];
  const changes = now
    .map((x, n) => {
      let d = x - z.prev[n];
      return d
        ? '<span class="' +
            (d < 0 ? "loss" : "gain") +
            '">' +
            labels[n] +
            " " +
            (d > 0 ? "+" : "") +
            d.toLocaleString() +
            (n ? "" : " 元") +
            "</span>"
        : "";
    })
    .join("");
  z.prev = now;
  z.timeline.push({ id, year, choice, own, others, echo, changes });
  z.pending = true;
}
function entry(p) {
  return (
    '<div class="delta">' +
    p.changes +
    '</div><div class="result"><b>你自己</b><br>' +
    p.own +
    '</div><div class="result near"><b>身邊的人</b><br>' +
    p.others +
    "</div>" +
    (p.echo
      ? '<div class="note"><b>後來才知道</b><br>' + p.echo + "</div>"
      : "")
  );
}
function timeline() {
  return (
    "<details><summary>回看每一次決定與後果（" +
    z.timeline.length +
    "）</summary>" +
    z.timeline
      .map(
        (p) =>
          "<details><summary>" +
          p.year +
          " · " +
          p.choice +
          "</summary>" +
          historyCardForEntry(p) +
          entry(p) +
          "</details>",
      )
      .join("") +
    "</details>"
  );
}
function consequencesPage() {
  const p = z.timeline.at(-1);
  frame(
    String(p.year).slice(0, 4),
    "這一次，你改變了什麼？",
    "<b>決定之後</b><h2>" +
      p.choice +
      "</h2>" +
      entry(p) +
      bonds() +
      '<button class="go next" id="continue">' +
      (z.i === 14 && z.letters[2062] !== undefined
        ? "打開 2069 年的信"
        : "繼續這段人生") +
      " →</button>" +
      timeline(),
  );
  el("continue").onclick = () => {
    z.pending = false;
    persist();
    render();
  };
}
