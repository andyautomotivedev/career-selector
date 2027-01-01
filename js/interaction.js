const el = (id) => document.getElementById(id),
  safe = (t) =>
    String(t)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
function sheet(title, desc, fields, submit) {
  frame(
    row()[0].slice(0, 4),
    "實作手記　／　" + (z.name ? safe(z.name) : "高一生"),
    "<b>動手試試</b><h2>" +
      title +
      "</h2><p>" +
      desc +
      '</p><form id="task">' +
      fields +
      '<output id="feedback" aria-live="polite"></output><button class="go">' +
      submit +
      " →</button></form>",
  );
  el("task").onsubmit = (e) => {
    e.preventDefault();
    finishTask();
  };
}
function done(t, reply) {
  z.log.push([row()[0], "實作 · " + t, reply]);
  const who = {
    0: "這封信只有你能拆開。",
    1: "這段對話會影響阿哲日後是否願意推薦你。",
    2: "你沒有動用家人的紅包預算。",
    6: "你分給社交的預算決定了這次能不能跟阿哲聚會。",
    9: z.pro
      ? "小岑借走你的工作紀錄當練習題。"
      : "前輩挪出時間帶你走過一次流程。",
    11: "這份預算會影響全城的機會分配，仍需等待下一輪表決。",
  };
  receipt("task" + z.i, row()[0], t, reply, who[z.i]);
  z.note = "";
  z.taken[z.i] = true;
  persist();
  render();
}
function extra() {
  switch (z.i) {
    case 0:
      sheet(
        "寄給 65 歲的自己",
        "班導發下一張明信片。你可以把一個問題留給 2069 年的自己，結局時才拆開。",
        '<label>你的暱稱<input id="who" required maxlength="12" placeholder="例如 Andy"></label><label>我想問未來的我<textarea id="msg" required maxlength="140" placeholder="你後來有時間陪爸爸整理那台老車嗎？"></textarea></label><small>請使用化名，內容保存在本機瀏覽器。</small>',
        "封好明信片",
      );
      break;
    case 1:
      sheet(
        "阿哲傳來訊息",
        '<span class="bubble">我爸的店暫停營業了，家裡只有一台手機。明天老師又要點名，我該怎麼辦？</span>',
        '<label>回覆阿哲<textarea id="msg" required maxlength="100" placeholder="寫下你會傳給他的話"></textarea></label><small>離線角色會依關鍵字回應。你可以提供協助、安慰他，也可以說出自己的困難。</small>',
        "送出",
      );
      break;
    case 2:
      sheet(
        "航運股下單練習",
        "媽媽讓你用一萬元紅包做決定。阿哲說他已經賺到一台機車。你要拿多少跟他一起上船？",
        '<label>投入金額（元）<input id="price" type="number" min="0" max="10000" step="100" required value="3000"></label><input aria-label="下單比例" id="range" type="range" min="0" max="10000" step="100" value="3000"><small>以 100 元為單位。漲跌為遊戲假設，與真實股價無關。投入 0 元可跳過交易。</small>',
        "確認金額",
      );
      const preview = () => {
        let v = +el("price").value;
        el("feedback").textContent =
          "保留 " +
          (10000 - v) +
          " 元 ｜ 若跌 32% 損失 " +
          Math.round(v * 0.32) +
          " 元，若漲 18% 獲利 " +
          Math.round(v * 0.18) +
          " 元。";
      };
      el("price").oninput = () => {
        el("range").value = el("price").value;
        preview();
      };
      el("range").oninput = () => {
        el("price").value = el("range").value;
        preview();
      };
      preview();
      break;
    case 6:
      sheet(
        "我的第一張生活費表",
        "房東通知下學期調租。每月可用 18,000 元，先拿出 9,000 元付房租與水電。用下面的滑桿安排其餘的錢。",
        '<label>餐飲費 <b id="meal"></b><input id="food" type="range" min="4500" max="8500" step="500" value="6000"></label><label>社交與興趣 <b id="funLabel"></b><input id="fun" type="range" min="0" max="4500" step="500" value="1500"></label><small>以這份預算過六個月。結餘會存下來，社交費足夠時可以參加阿哲的聚會。</small>',
        "執行六個月",
      );
      el("task").oninput = budget;
      budget();
      break;
    case 9:
      work();
      break;
    case 11:
      sheet(
        "市民提案箱",
        "你有 100 票參與式預算。分配給三個計畫，會改變未來世界的出現機率。",
        '<label>公共服務<input type="number" id="civic" min="0" max="100" required value="40"></label><label>技術自主<input type="number" id="tech" min="0" max="100" required value="30"></label><label>人類就業保障<input type="number" id="human" min="0" max="100" required value="30"></label>',
        "送交議會",
      );
      el("task").oninput = votes;
      votes();
      break;
  }
}
function votes() {
  let n =
    100 -
    ["civic", "tech", "human"].reduce((s, k) => s + Number(el(k).value), 0);
  el("feedback").textContent = n
    ? "剩餘 " + n + " 票，請剛好用完。"
    : "已分配 100 票。";
  return n;
}
function budget() {
  let a = +el("food").value,
    b = +el("fun").value,
    n = 9000 - a - b;
  el("meal").textContent = a + " 元";
  el("funLabel").textContent = b + " 元";
  el("feedback").textContent =
    n < 0
      ? "每月超支 " + -n + " 元，請重新調整。"
      : "月結餘 " + n + " 元，六個月可存 " + 6 * n + " 元。";
  return n;
}
let clue = false;
function work() {
  clue = false;
  const [title, body, hint, label] = tasks[z.job];
  sheet(
    title,
    body,
    '<button type="button" id="openFile">查看工作紀錄 ＋</button><div id="log" hidden>' +
      hint +
      "</div><label>" +
      label +
      '<input id="ans" maxlength="50" autocomplete="off"></label><button type="button" id="help">請前輩帶我做</button>',
    "交付結果",
  );
  el("openFile").onclick = () => {
    el("log").hidden = false;
    el("openFile").hidden = true;
    clue = true;
  };
  el("help").onclick = () =>
    done(
      "職場帶教",
      "前輩帶你找到了答案「" +
        ["CID", "AB031", "BCA", "雨天倒車"][z.job] +
        "」。下次換你帶新人。",
    );
}
function finishTask() {
  let msg = el("msg")?.value.trim(),
    out = el("feedback");
  switch (z.i) {
    case 0:
      if (!msg || !el("who").value.trim()) {
        out.textContent = "請填寫暱稱和留言。";
        return;
      }
      z.name = el("who").value.trim();
      z.letter = msg;
      done("明信片", "收件人是 2069 年的 " + safe(z.name) + "。" + z.note);
      break;
    case 1:
      if (!msg) {
        out.textContent = "先寫點想說的話。";
        return;
      }
      let level = /沒空|不想|不行|沒辦法|不能|別煩|不借/.test(msg)
        ? 0
        : /借|筆記|一起|陪|幫|分享|老師|平板|筆電/.test(msg)
          ? 2
          : /辛苦|加油|別怕|沒事|聽你|擔心/.test(msg)
            ? 1
            : 0;
      z.friend += level;
      z.chat = msg;
      done(
        "班級私訊",
        "你：「" +
          safe(msg) +
          "」<br>阿哲：「" +
          [
            "我知道你也不容易。我再去問問班導。",
            "謝啦，有人願意聽我說就好多了。",
            "你真的願意幫忙？等回學校，早餐我請。",
          ][level] +
          "」",
      );
      break;
    case 2:
      z.amount = +el("price").value;
      if (z.amount) {
        z.taken[2] = true;
        choose(0);
      } else done("紅包", "你把一萬元收好，沒有跟單。");
      break;
    case 6:
      let n = budget();
      if (n < 0) return;
      z.cash += (n * 6) / 10000;
      let social = +el("fun").value >= 2000;
      if (social) z.friend++;
      done(
        "生活費",
        "半年後多了 " +
          6 * n +
          " 元。" +
          (social ? "你和阿哲一起參加了校友聚會。" : "你把週末留給自己。"),
      );
      break;
    case 9:
      if (!clue) {
        out.textContent = "請先查看工作紀錄。";
        return;
      }
      let v = el("ans")
        .value.toUpperCase()
        .replace(/[^A-Z0-9一-龥]/g, "");
      if (
        !(z.job === 3
          ? /雨/.test(v) && /倒|後退/.test(v) && !/晴|前進/.test(v)
          : v === ["CID", "AB031", "BCA"][z.job])
      ) {
        out.textContent = [
          "比對必要欄位，rc 是指令回傳碼。",
          "先對發票號碼，金額相同不一定重複。",
          "街景用 B 開頭，保留三秒沉默。",
          "請寫下天氣和方向兩個條件。",
        ][z.job];
        return;
      }
      z.cash += 0.5;
      z.s[z.job] += 2;
      z.pro = true;
      done("職場實作", "你獨立完成任務，拿到 5,000 元獎金，專長 +2。");
      break;
    case 11:
      if (votes()) return;
      z.votes = ["civic", "tech", "human"].map((k) => Number(el(k).value));
      done(
        "參與式預算",
        "公共服務、技術自主、就業保障的票數為 " + z.votes.join(" ／ ") + "。",
      );
      break;
  }
}
