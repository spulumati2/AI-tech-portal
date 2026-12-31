const KEY = "aihub1", TOTAL = 24;
const RANK_LIST = RANKS;
const ART = [
  '<path d="M20 50h60l40-30h60M80 50l40 30h60M180 20l40 30-40 30M220 50h60"/>',
  '<path d="M40 15h90v70H40zM55 35h60M55 50h60M55 65h35M170 50h70M215 30l25 20-25 20"/>',
  '<path d="M150 10v75M90 25h120M90 25 65 60h50zM210 25l-25 35h50zM120 85h60"/>'
];
const $ = s => document.querySelector(s);
const load = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

let done = load(KEY) || {}, pick = {}, missed = {}, open = {}, tab = 0, message = "";

const xp = () => Object.values(done).reduce((a, b) => a + b, 0);
const count = prefix => Object.keys(done).filter(k => k.startsWith(prefix)).length;
const rank = () => RANK_LIST.filter(r => xp() >= r[0]).pop()[1];
const badges = () => [
  ...MODS.map((m, i) => [m.badge, count("q" + i) === 3]),
  ["Prompt Pro", count("p") === 3],
  ["Wise Chooser", count("s") === 3],
  ["Full Stack Scholar", count("") === TOTAL]
];
const bar = (n, max, label) =>
  `<span class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${n}"><i style="width:${n / max * 100}%"></i></span>`;

// Keys: l = lesson, q = quiz, p = prompt, s = scenario
const answer = key => {
  const t = key[0], i = +key[1];
  if (t === "q") return MODS[i].q[+key[2]][2];
  if (t === "s") return SCEN[i][2];
  return i === 1 ? 0 : 1;
};
const options = (key, list) => list.map((text, j) =>
  `<button class="option" data-key="${key}" data-j="${j}" aria-pressed="${pick[key] === j}">${text}</button>`).join("");
const feedback = (key, why = "") => {
  if (pick[key] === undefined) return done[key] ? '<p class="right">Completed</p>' : "";
  return pick[key] === answer(key)
    ? `<p class="right">Correct. ${why}</p>`
    : '<p class="wrong">Not quite. Try again.</p>';
};
const fold = (id, title, body) =>
  `<details data-id="${id}" ${open[id] ? "open" : ""}><summary>${title}</summary>${body}</details>`;

function lab() {
  const p = PROMPTS[tab], key = "p" + tab;
  const choices = tab === 1 ? [p[2], p[1]] : [p[1], p[2]];
  return `<h2 id="lab">Prompt Lab</h2><div class="card">
    ${PROMPTS.map((x, i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${x[0]}</button>`).join("")}
    <p>Which prompt helps you learn more?</p>${options(key, choices)}${feedback(key, p[3])}</div>`;
}

function lessons() {
  return `<h2 id="modules">Lessons</h2>` + MODS.map((m, i) => {
    const n = count("l" + i) + count("q" + i);
    const title = `${m.t} (${n} of 6)${bar(n, 6, m.t)}`;
    const body = `<svg class="art" viewBox="0 0 300 100" aria-hidden="true">${ART[i]}</svg>` +
      m.l.map(([head, text], j) => `<h3>${head}</h3><p>${text}</p>
        <button class="${done["l" + i + j] ? "" : "primary"}" data-lesson="l${i}${j}">${done["l" + i + j] ? "Completed" : "Mark complete"}</button>`).join("");
    return fold("m" + i, title, body);
  }).join("");
}

function quizzes() {
  return `<h2 id="checks">Quizzes</h2>` + MODS.map((m, i) =>
    fold("c" + i, `${m.badge} (${count("q" + i)} of 3)`, m.q.map((q, j) =>
      `<p><b>${q[0]}</b></p>${options("q" + i + j, q[1])}${feedback("q" + i + j)}`).join(""))).join("") +
    `<h3>Scenarios</h3>` + SCEN.map((s, i) =>
      `<div class="card"><p><b>${s[0]}</b></p>${options("s" + i, s[1])}${feedback("s" + i, s[3])}</div>`).join("");
}

function progress() {
  const n = count("");
  const last = load(KEY + "-date");
  const when = last ? new Date(last).toLocaleString("en-US", { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }) : "Not started";
  const earned = badges().filter(b => b[1]).map(b => b[0]).join(", ") || "None yet";
  return `<h2 id="progress">Progress</h2><div class="card">
    <p><b>${rank()}</b>, ${xp()} XP</p>${bar(n, TOTAL, "All activities")}
    <p>${n} of ${TOTAL} done</p><p>Badges: ${earned}</p>
    <p class="mute">Last activity: ${when}</p></div>`;
}

function render() {
  const f = document.activeElement, d = f ? f.dataset : {};
  const focus = d.key ? `[data-key="${d.key}"][data-j="${d.j}"]` : d.lesson ? `[data-lesson="${d.lesson}"]` : d.tab ? `[data-tab="${d.tab}"]` : "";
  $("#app").innerHTML = lab() + lessons() + quizzes() + progress();
  $("#app").removeAttribute("aria-busy");
  $("#status").textContent = `${rank()}, ${xp()} XP. ${message}`;
  if (focus) $(focus)?.focus({ preventScroll: true });
}

function award(key, points) {
  if (done[key]) return;
  done[key] = points;
  save(KEY, done);
  save(KEY + "-date", Date.now());
  message = `Added ${points} XP.`;
}

$("#app").addEventListener("click", e => {
  const button = e.target.closest("button");
  if (!button) return;
  const { lesson, tab: nextTab, key, j } = button.dataset;
  message = "";
  if (lesson) award(lesson, 15);
  if (nextTab) tab = +nextTab;
  if (key) {
    pick[key] = +j;
    const points = { q: 20, s: 30, p: 15 }[key[0]];
    if (+j === answer(key)) award(key, missed[key] ? Math.round(points / 2) : points);
    else { missed[key] = true; message = "Try again."; }
  }
  render();
});
$("#app").addEventListener("toggle", e => { open[e.target.dataset.id] = e.target.open; }, true);

let armed = false;
$("#reset").addEventListener("click", e => {
  if (!armed) { armed = true; e.target.textContent = "Press again to erase"; return; }
  done = {}; pick = {}; missed = {}; armed = false; message = "Progress erased.";
  try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + "-date"); } catch {}
  e.target.textContent = "Reset progress";
  render();
});

const setTheme = value => { document.documentElement.dataset.theme = value; $("#theme").value = value; };
setTheme(load("aihub-theme") || "");
$("#theme").addEventListener("change", e => { setTheme(e.target.value); save("aihub-theme", e.target.value); });
render();
