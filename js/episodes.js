function episode() {
  const id = z.i;
  const present = (year, title, desc, body, act, submit) => {
    frame(
      year,
      "生活實作　·　" + safe(z.name),
      "<b>你來決定</b><h2>" +
        title +
        "</h2><p>" +
        desc +
        "</p>" +
        bonds() +
        '<form id="event">' +
        body +
        '<output id="preview" aria-live="polite"></output><button class="go">' +
        act +
        " →</button></form>",
    );
    el("event").onsubmit = (e) => {
      e.preventDefault();
      submit();
    };
  };
  function finish(y, title, own, other, echo) {
    z.side[id] = true;
    z.log.push([y, title, own]);
    receipt("side" + id, y, title, own, other, echo);
    persist();
    render();
  }
  if (id === 3) {
    let people = ["自己準備學測", "陪妹妹補課", "跟阿哲做備審"],
      h = [0, 0, 0, 0, 0, 0];
    present(
      "2021",
      "最後六個星期六",
      "學測前只剩六個空白週末。妹妹說她跟不上課，阿哲想借你的筆記。點日期可以輪換安排。",
      '<div id="days"></div>',
      "把行事曆貼上牆",
      () => {
        let [me, s, a] = count();
        z.s[z.a[0]] += Math.floor(me / 2);
        z.sis += s ? Math.min(2, s) : -1;
        z.friend += a ? 1 : 0;
        z.days = h;
        finish(
          "2021.11",
          "六個星期六",
          "你留給自己 " +
            me +
            " 天，" +
            abilities[z.a[0]] +
            "經驗增加 " +
            Math.floor(me / 2) +
            "。",
          (s ? "妹妹把最後一張試卷拿給你看。" : "妹妹把訂正本默默收回書包。") +
            (a
              ? "阿哲在備審資料最後一頁寫下你的名字。"
              : "阿哲找了別人一起準備。"),
        );
      },
    );
    function count() {
      return people.map((_, k) => h.filter((x) => x === k).length);
    }
    function draw() {
      el("days").innerHTML = h
        .map(
          (x, k) =>
            '<button type="button" class="day d' +
            x +
            '"><small>第 ' +
            (k + 1) +
            " 週</small><br>" +
            people[x] +
            "</button>",
        )
        .join("");
      el("preview").textContent = "自己 / 妹妹 / 阿哲　" + count().join(" · ");
      [...el("days").children].forEach(
        (b, k) =>
          (b.onclick = () => {
            h[k] = (h[k] + 1) % 3;
            draw();
          }),
      );
    }
    draw();
  }
  if (id === 4) {
    const options = [
      "做一個會記得名字的程式",
      "找三筆有問題的帳",
      "拍家裡的早餐桌",
      "錄下車子第一次發動的聲音",
    ];
    present(
      "2022",
      "新生展只剩一個位置",
      "你讀了" +
        z.major +
        "，卻還想試試別的方向。替作品命名，再挑兩件材料放上展桌。先選的是主題，後選的是配角。",
      '<label>作品名<input id="piece" required maxlength="32" placeholder="例如：放學後的車庫"></label><div id="tiles" class="choices"></div>',
      "交出作品",
      () => {
        if (picks.length !== 2 || !el("piece").value.trim()) {
          el("preview").textContent = "請命名並選兩件材料。";
          return;
        }
        z.piece = el("piece").value.trim();
        z.s[picks[0]] += 2;
        z.s[picks[1]]++;
        z.focus = picks[0];
        finish(
          "2022.09",
          "作品《" + safe(z.piece) + "》",
          options[picks[0]] + "，搭配「" + options[picks[1]] + "」。",
          "妹妹替你做了第一張展覽海報。阿哲說畢業後他還要再看一次。",
        );
      },
    );
    let picks = [];
    function draw() {
      el("tiles").innerHTML = options
        .map(
          (o, k) =>
            '<button type="button" class="' +
            (picks.includes(k) ? "d1" : "") +
            '">' +
            (picks.includes(k) ? picks.indexOf(k) + 1 + "　" : "＋　") +
            o +
            "</button>",
        )
        .join("");
      [...el("tiles").children].forEach(
        (b, k) =>
          (b.onclick = () => {
            if (picks.includes(k)) picks = picks.filter((x) => x !== k);
            else if (picks.length < 2) picks.push(k);
            draw();
          }),
      );
      el("preview").textContent =
        "已選 " + picks.length + " / 2　再點一次可取消。";
    }
    draw();
  }
  if (id === 7) {
    let cards = [
      "乾淨、好看的完成品",
      "失敗的第一版",
      "自己負責的部分",
      "其他人的貢獻",
    ];
    present(
      "2025",
      "作品集的第一頁",
      "面試只有三分鐘。你打開《" +
        safe(z.piece) +
        "》，依展示順序點選四張卡片。面試官只會看最前面兩張。",
      '<div id="deck" class="choices"></div><button type="button" id="reset">重新排列</button>',
      "走進面試室",
      () => {
        if (order.length !== 4) {
          el("preview").textContent = "請排好四張卡片。";
          return;
        }
        let first = order.slice(0, 2);
        z.credit = first.includes(3);
        if (z.credit) z.sis++;
        else z.sis--;
        if (first.includes(2)) z.s[z.focus] += 2;
        z.evidence = first.includes(1) && first.includes(2);
        finish(
          "2025",
          "面試的三分鐘",
          first.map((x) => cards[x]).join(" → ") +
            "。" +
            (z.evidence
              ? "你用失敗紀錄證明了自己的判斷，薪資談判多了籌碼。"
              : "面試官還想知道你怎麼解決問題。"),
          z.credit
            ? "妹妹看見自己的署名，把照片傳到家庭群組。"
            : "妹妹翻到最後才看到自己。她問，下次能不能把她放前面一點？",
          "2022 年的作品成了你求職的第一份證據。",
        );
      },
    );
    let order = [];
    function draw() {
      el("deck").innerHTML = cards
        .map(
          (x, k) =>
            '<button type="button" ' +
            (order.includes(k) ? "disabled" : "") +
            ">" +
            (order.includes(k) ? order.indexOf(k) + 1 : "＋") +
            "　" +
            x +
            "</button>",
        )
        .join("");
      [...el("deck").children].forEach(
        (b, k) =>
          (b.onclick = () => {
            order.push(k);
            draw();
          }),
      );
      el("preview").textContent =
        order.map((k) => cards[k]).join(" → ") || "等待排序";
    }
    el("reset").onclick = () => {
      order = [];
      draw();
    };
    draw();
  }
  if (id === 9) {
    const base = [44000, 38000, 35000, 34000, 40000, 37000, 36000, 35500][
        z.job
      ],
      limit = base + (z.evidence ? 6000 : 2000) + (z.friend >= 4 ? 2000 : 0);
    present(
      "2026",
      "人資打來了",
      "「我們看過《" +
        safe(z.piece) +
        "》了。" +
        careers[z.job][0] +
        "的起薪是 " +
        base +
        " 元，你的期望呢？」數字是遊戲設定。若超出預算，會收到一次回價。",
      '<label>期望月薪（元）<input id="ask" type="number" required min="' +
        base +
        '" max="120000" step="500" value="' +
        (base + 4000) +
        '"></label><label>願意每週多排幾晚？<input type="range" id="night" min="0" max="3" value="0"></label>',
      "提出條件",
      () => {
        const target = +el("ask").value,
          n = +el("night").value,
          cap = limit + n * 1500;
        if (target > cap) {
          el("preview").textContent =
            "人資回覆：這份班表最高 " + cap + " 元。請調整金額或排班。";
          el("ask").value = cap;
          return;
        }
        z.salary = target;
        z.night = n;
        z.cash += ((target - base) * 6) / 10000;
        z.dad += n >= 2 ? -2 : 1;
        finish(
          "2026",
          "第一張聘書",
          "月薪 " +
            target +
            " 元。半年薪資差額入帳 " +
            (target - base) * 6 +
            " 元。",
          n >= 2
            ? "爸爸把晚餐的碗放回櫥櫃。「等你有空再一起吃。」"
            : "爸爸問你星期五想吃什麼，說以後就固定這天。",
          (z.evidence
            ? "面試證據替你爭取到 4,000 元額外議價空間。"
            : "這次沒有完整的解題紀錄。") +
            (z.friend >= 4 ? "阿哲的推薦再增加 2,000 元空間。" : ""),
        );
      },
    );
    el("night").oninput = () =>
      (el("preview").textContent =
        "每週多排 " + el("night").value + " 晚，每晚增加 1,500 元月薪上限。");
    el("night").oninput();
  }
  if (id === 10) {
    present(
      "2030",
      "小岑的未讀訊息",
      trace(9) +
        '<span class="bubble">' +
        [
          "你留下覆核席位，我才有機會學。下週能不能陪我練習面試？",
          "我的班被取消了。你教會系統的那份表格，第一版其實是我寫的。",
          "聽說你和阿哲開了工作室。你們還願意收新人嗎？",
        ][z.a[9]] +
        "</span>",
      '<label>回信<textarea id="reply" maxlength="120" required placeholder="你願意怎麼回覆她？"></textarea></label><label>本週留給她的時間<input type="range" min="0" max="6" value="2" id="hours"></label><small>文字會保存在回顧中。時間決定能提供多少協助。</small>',
      "送出回覆",
      () => {
        let h = +el("hours").value;
        if (!el("reply").value.trim()) return;
        z.junior += h >= 4 ? 3 : h ? 1 : -1;
        z.cash -= h * 0.05;
        z.reply = el("reply").value.trim();
        finish(
          "2030",
          "留給小岑的時間",
          "你回覆「" +
            safe(z.reply) +
            "」，留下 " +
            h +
            " 小時，少接了 " +
            h * 500 +
            " 元的案子。",
          z.junior >= 3
            ? "小岑開始和你一起準備新案子。"
            : z.junior < 0
              ? "她只回了一個已讀。那張空白排班表還留在她的手機裡。"
              : "小岑回了謝謝，說願意再談一次。",
          trace(9),
        );
      },
    );
    el("hours").oninput = () =>
      (el("preview").textContent =
        el("hours").value +
        " 小時 · 放棄收入 " +
        el("hours").value * 500 +
        " 元");
    el("hours").oninput();
  }
  if (id === 13) {
    let m = missions[z.world];
    present(
      "2048",
      m.title,
      m.story,
      "<label>" +
        m.left +
        " ↔ " +
        m.right +
        '<input id="split" type="range" min="0" max="10" value="5"></label>',
      "公布分配結果",
      () => {
        let n = +el("split").value;
        z.shared = n >= 4 && n <= 6;
        z.friend += z.shared ? 1 : -1;
        finish(
          "2048",
          m.title,
          m.left + " " + (10 - n) + " ／ " + m.right + " " + n + "。",
          z.shared
            ? "阿哲替你約到兩方代表，他們決定一起出席下一次表決。"
            : "資源較少的一方拒絕出席。阿哲說你可能得自己去開會。",
          trace(12),
        );
      },
    );
    el("split").oninput = () =>
      (el("preview").textContent =
        m.left +
        " " +
        (10 - el("split").value) +
        " ／ " +
        m.right +
        " " +
        el("split").value);
    el("split").oninput();
  }
}
