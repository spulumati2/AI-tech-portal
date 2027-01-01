// The route map at the top: three lines, one stop per lesson. A stop fills in when its lesson is done.
// The button under the map always leads to the next unfinished activity, all the way to the final.
const map = document.getElementById("map"), go = document.querySelector(".cta");
map.innerHTML = MODS.map((m, i) =>
  `<a class="line l${i}" href="#modules" data-line="${i}"><b>${m.t}</b><span>${m.l.map((l, j) => `<i data-stop="l${i}${j}" title="${l[0]}"><em class="sr">${l[0]}</em></i>`).join("")}</span></a>`).join("");

const find = s => document.querySelector(s);
function openAndShow(details, target = details) {
  details.open = true;
  target.scrollIntoView();
}
const lesson = (i, j) => openAndShow(find(`details[data-id="m${i}"]`),
  document.querySelectorAll(`details[data-id="m${i}"] > h3`)[j]);
map.addEventListener("click", e => {
  const line = e.target.closest("[data-line]");
  if (!line) return;
  e.preventDefault();
  const stop = e.target.closest("[data-stop]");
  if (stop) lesson(line.dataset.line, +stop.dataset.stop[2]);
  else openAndShow(find(`details[data-id="m${line.dataset.line}"]`));
});

// Every activity in the order a student should do it: each module's lessons, then its quiz.
const path = [];
MODS.forEach((m, i) => {
  m.l.forEach((l, j) => path.push({ key: `l${i}${j}`, name: l[0], show: () => lesson(i, j) }));
  m.q.forEach((q, j) => path.push({ key: `q${i}${j}`, name: `${m.t} quiz, question ${j + 1}`,
    show: () => openAndShow(find(`details[data-id="c${i}"]`), find(`[data-key="q${i}${j}"]`).previousElementSibling) }));
});
SCEN.forEach((s, i) => path.push({ key: `s${i}`, name: `Scenario ${i + 1}`,
  show: () => find(`[data-key="s${i}"]`).closest(".card").scrollIntoView() }));
PROMPTS.forEach((p, i) => path.push({ key: `p${i}`, name: `${p[0]} prompt`,
  show: () => { find(`[data-tab="${i}"]`).click(); find("#lab").scrollIntoView(); } }));

let next;
go.addEventListener("click", e => {
  if (!next) return; // everything done: the link goes to the final challenge
  e.preventDefault();
  next.show();
});

// done comes from app.js, which has loaded by the time the page is first drawn.
new MutationObserver(() => {
  map.querySelectorAll("[data-stop]").forEach(s => {
    s.classList.toggle("done", Boolean(done[s.dataset.stop]));
    s.style.outline = "";
  });
  next = path.find(step => !done[step.key]);
  if (!next) {
    go.textContent = "All done. Take the final challenge \u2192";
    go.href = "#final";
    return;
  }
  const here = map.querySelector(`[data-stop="${next.key}"]`);
  if (here) {
    here.style.outline = "3px dashed var(--ink)"; // you are here
    here.style.outlineOffset = "4px";
  }
  const count = path.filter(step => done[step.key]).length;
  go.textContent = count ? `Next: ${next.name} (${count} of ${path.length} done) \u2192` : `Start here: ${next.name} \u2192`;
  go.href = "#modules";
}).observe(document.getElementById("app"), { childList: true });
