function rank() {
  return [0, 1, 2, 3].sort(
    (a, b) => z.s[b] - z.s[a] || Number(b === z.a[7]) - Number(a === z.a[7]),
  );
}
function route() {
  let votes = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  const boost = (list, v) => list.forEach((k) => (votes[k] += v));
  boost(
    [
      [1, 8, 11],
      [3, 5, 6],
      [0, 2, 4],
      [7, 9, 10],
    ][z.a[10] === 0 ? 2 : z.a[10] === 1 ? 3 : 1],
    1,
  );
  boost(
    [
      [0, 2, 4],
      [4, 7, 9],
      [3, 5, 6],
      [1, 8, 10, 11],
    ][z.a[11]],
    6,
  );
  boost(
    [
      [0, 1, 8],
      [3, 6, 10],
      [2, 4, 11],
    ][z.a[9]],
    3,
  );
  if (z.car) boost([9, 4], 3);
  if (z.thanks) boost([8, 11], 3);
  z.votes.forEach((p, i) =>
    boost(
      [
        [0, 2, 4],
        [1, 8, 10, 11],
        [4, 7, 9],
      ][i],
      p / 20,
    ),
  );
  if (z.pro) boost([1, 4], 2);
  let n = z.seed * votes.reduce((x, y) => x + y);
  return votes.findIndex((x) => (n -= x) < 0);
}
function row() {
  let i = z.i,
    w = worlds[z.world];
  if (i < 12) return school[i].slice();
  if (i === 12) return ["2042", w[0], w[1], w[2], w[3], 0, w[4], 1];
  return ["2055", w[0], w[5], w[6], w[7], 0, w[8], 1];
}
function choose(k) {
  let r = row(),
    i = z.i,
    tag = +r[5 + k * 2];
  z.a.push(k);
  z.log.push([r[0], r[2], r[4 + k * 2]]);
  z.note = "";
  if (i < 8) z.s[tag] += [2, 1, 1, 4, 1, 2, 1, 3][i];
  if (i === 1) {
    if (k === 1) z.friend++;
    z.note = [
      "妹妹把你修好的筆電貼滿貼紙。",
      "阿哲把你的名字放在程式第一行。",
      "你的筆記被印成全年級的複習講義。",
    ][k];
  }
  if (i === 2) {
    z.car = k === 2;
    if (!k) {
      let d = (z.amount * (z.market < 0.5 ? -0.32 : 0.18)) / 10000;
      z.cash += d;
      z.log.at(-1)[2] += "（" + z.amount + " 元）";
      z.note =
        "7 月 30 日，貨櫃三雄盤中振幅均超過 13%。你的模擬交易" +
        ((d < 0 ? "虧損" : "獲利") +
          Math.round(Math.abs(d) * 10000) +
          " 元。") +
        "阿哲關掉了群組。";
    } else if (z.car) z.note = "爸爸把老車鑰匙交給你，說先不要丟。";
  }
  if (i === 3) z.major = ["資工", "財會", "視傳", "車輛技術"][k];
  if (i === 4) z.thanks = k === 2;
  if (i === 6) z.cash += [6, -2, 1][k];
  if (i === 8) {
    z.job = rank()[k];
    z.cash += k ? -2 : 0;
    z.note = careers[z.job][1];
  }
  if (i === 9) {
    z.cash += [0, 12, -10][k];
    z.friend += k === 2 ? 2 : 0;
  }
  if (i === 10) {
    z.friend += k === 0 ? 1 : 0;
    z.cash += k === 2 ? 8 : 0;
  }
  if (i === 11) {
    z.world = route();
    if (z.world === 9 && z.car)
      z.note =
        "你從鉛筆盒找出 2021 年那支車鑰匙。爸爸在鑰匙圈背後刻了你的名字。";
    else if (z.world === 8 && z.thanks)
      z.note = "來信附著 2022 年的截圖。「那年你還記得跟我說謝謝。」";
    else
      z.note =
        "你靠著" + careers[z.job][3] + "的經驗，在新世界找到了第一個位置。";
  }
  if (i === 12)
    z.note =
      "阿哲" +
      (z.friend >= 2
        ? "從另一座城市趕來陪你。"
        : "隔了好幾年才讀到你的訊息。") +
      "他還記得你當時選了「" +
      r[4 + k * 2] +
      "」。";
  applyImpact(i, k, r);
  z.i++;
  if (z.i === 14) {
    z.end =
      2 * z.world +
      (z.a[12] === k
        ? k
        : Number(z.friend + Number(z.shared) + Number(z.junior >= 3) < 4));
    book = [...new Set([...book, z.end])];
  }
  persist();
  render();
}
