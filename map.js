// The route map at the top: three lines, one stop per lesson. A stop fills in when its lesson is done.
// The button under the map always leads to the next unfinished stop.
const map = document.getElementById("map"), go = document.querySelector(".cta");
map.innerHTML = MODS.map((m, i) =>
  `<a class="line l${i}" href="#modules" data-line="${i}"><b>${m.t}</b><span>${m.l.map((l, j) => `<i data-stop="l${i}${j}" title="${l[0]}"><em class="sr">${l[0]}</em></i>`).join("")}</span></a>`).join("");

// Opens a module, then scrolls to one of its lessons (or to the module itself).
function travel(i, j) {
  const module = document.querySelector(`details[data-id="m${i}"]`);
  module.open = true;
  (j === undefined ? module : module.querySelectorAll(":scope > h3")[j]).scrollIntoView();
}
map.addEventListener("click", e => {
  const line = e.target.closest("[data-line]");
  if (!line) return;
  e.preventDefault();
  const stop = e.target.closest("[data-stop]");
  travel(line.dataset.line, stop ? +stop.dataset.stop[2] : undefined);
});
let next;
go.addEventListener("click", e => {
  if (!next) return; // all lessons done: the link goes to the final challenge
  e.preventDefault();
  travel(next[1], +next[2]);
});

// done comes from app.js, which has loaded by the time the page is first drawn.
new MutationObserver(() => {
  const stops = [...map.querySelectorAll("[data-stop]")];
  stops.forEach(s => {
    s.classList.toggle("done", Boolean(done[s.dataset.stop]));
    s.style.outline = "";
  });
  const stop = stops.find(s => !done[s.dataset.stop]);
  next = stop && stop.dataset.stop;
  if (stop) {
    stop.style.outline = "3px dashed var(--ink)"; // you are here
    stop.style.outlineOffset = "4px";
    go.textContent = `${stops.some(s => done[s.dataset.stop]) ? "Next stop" : "Start here"}: ${stop.title} →`;
    go.href = "#modules";
  } else {
    go.textContent = "All stops done. Go to the final challenge →";
    go.href = "#final";
  }
}).observe(document.getElementById("app"), { childList: true });
