let archive, answers;
let consequences, missions, school, worlds, careers, tasks;
async function load(name) {
  const response = await fetch("./data/" + name + ".json?v=03");
  if (!response.ok) throw Error(name + " " + response.status);
  return response.json();
}
async function init() {
  const [events, paths, jobs, workTasks] = await Promise.all(
    ["events", "worlds", "careers", "tasks"].map(load),
  );
  [consequences, missions] = await Promise.all(
    ["consequences", "missions"].map(load),
  );
  archive = await load("archive");
  answers = workTasks.map(
    (v, i) => v.answer || ["CID", "AB031", "BCA", "雨天倒車"][i],
  );
  school = events.map((x) => [
    x.date,
    x.chapter,
    x.title,
    x.story,
    ...x.choices.flatMap((c) => [c.label, c.tag]),
  ]);
  worlds = paths.map((x) => [
    x.name,
    x.title1,
    x.story1,
    x.optionA,
    x.optionB,
    x.title2,
    x.story2,
    x.optionC,
    x.optionD,
    x.ending1,
    x.epilogue1,
    x.ending2,
    x.epilogue2,
  ]);
  careers = jobs.map((x) => [x.name, x.experience, x.skill, x.specialty]);
  tasks = workTasks.map((x) => [x.title, x.story, x.evidence, x.label]);
  app.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.nav) ({ home, fresh, resume, album })[btn.dataset.nav]();
    if (btn.hasAttribute("data-pick")) choose(+btn.dataset.pick);
  });
  home();
}
init().catch((e) => {
  app.textContent =
    "資料載入失敗。請透過 GitHub Pages 或本機 HTTP 伺服器開啟。";
  console.error(e);
});
