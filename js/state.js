const key = "tw2020pilot4",
  app = document.querySelector("main");
let z,
  book = [],
  ok = true;
try {
  book = JSON.parse(localStorage.getItem(key + "book")) || [];
} catch {
  ok = false;
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(z));
    localStorage.setItem(key + "book", JSON.stringify(book));
  } catch {
    ok = false;
  }
}
function fresh() {
  z = {
    letters: {},
    taken: {},
    side: {},
    timeline: [],
    dad: 1,
    sis: 1,
    junior: 0,
    i: 0,
    a: [],
    s: [0, 0, 0, 0],
    friend: 1,
    cash: 2,
    log: [],
    market: Math.random(),
    seed: Math.random(),
    family: Math.floor(Math.random() * 3),
    note: "",
  };
  z.cash = [2, 6, 1][z.family];
  if (z.family === 2) z.s[3]++;
  z.note = [
    "你家靠每月薪水生活。爸媽把兩萬元紅包交還給你保管。",
    "家裡替你存了六萬元教育基金。爸爸希望你用來補習。",
    "家裡經營老車行。你從小就會分辨工具，實作經驗多一點。",
  ][z.family];
  z.prev = snapshot();
  persist();
  render();
}
function resume() {
  z = JSON.parse(localStorage.getItem(key));
  render();
}
