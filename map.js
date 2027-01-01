// The route map at the top: three lines, one stop per lesson. A stop fills in when its lesson is done.
document.getElementById("map").innerHTML = MODS.map((m, i) =>
  `<a class="line l${i}" href="#modules" data-line="${i}"><b>${m.t}</b><span>${m.l.map((l, j) => `<i data-stop="l${i}${j}"><em class="sr">${l[0]}</em></i>`).join("")}</span></a>`).join("");
document.getElementById("map").addEventListener("click", e => {
  const line = e.target.closest("[data-line]");
  const module = line && document.querySelector(`details[data-id="m${line.dataset.line}"]`);
  if (module) { e.preventDefault(); module.open = true; module.scrollIntoView(); }
});
// done comes from app.js, which has loaded by the time the page is first drawn.
new MutationObserver(() => document.querySelectorAll("[data-stop]").forEach(stop => {
  stop.classList.toggle("done", Boolean(done[stop.dataset.stop]));
})).observe(document.getElementById("app"), { childList: true });
