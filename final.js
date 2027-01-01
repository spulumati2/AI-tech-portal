// Final challenge, certificate, and keeping opened sections and typed text across redraws.
// Loaded before app.js.
MODS.forEach((m, i) => m.l.forEach((lesson, j) => {
  lesson[1] = lesson[1].replace("<h4>Go deeper</h4>", `<details data-id="d${i}${j}"><summary>Go deeper: ${lesson[0]}</summary>`) + "</details>";
}));

const EXAM = [ // question, then options; the first option is right (they get shuffled)
  ["Using a trained model on new input is called", "Inference", "Training", "Overfitting"],
  ["Finding groups in data with no labels is", "Unsupervised learning", "Supervised learning", "Reinforcement learning"],
  ["The amount of text a model can consider at once is its", "Context window", "Training cutoff", "Parameter"],
  ["Which study plan helps memory most?", "Short self-quizzes spread over several days", "One long reread the night before", "Copying an AI summary"],
  ["You want tutoring, not answers. What do you tell the AI?", "Ask me one step at a time and do not solve it", "Give me the final answer fast", "Write it in my style"],
  ["Your code fails. What do you read first?", "The last line of the error", "A random line of code", "Nothing, just ask for a new program"],
  ["A realistic fake video made with AI is a", "Deepfake", "Token", "Prompt"],
  ["An AI gives a quote you cannot find anywhere. You", "Leave it out", "Keep it because it sounds right", "Credit it to a famous person"],
  ["Which is safest to type into a chatbot?", "A question with no names or personal details", "A friend’s password", "A screenshot of classmates’ grades"]
];
const PASS = 7;

const root = document.getElementById("app");
const opened = new Set(), typed = {};
root.addEventListener("toggle", e => {
  const title = e.target.firstElementChild.textContent;
  if (e.target.open) opened.add(title); else opened.delete(title);
}, true);
root.addEventListener("input", e => { if (e.target.id) typed[e.target.id] = e.target.value; });

document.head.insertAdjacentHTML("beforeend", `<style>
#cert{text-align:center;border:6px double var(--accent);padding:24px;margin-top:16px;border-radius:8px}
fieldset{border:0;padding:0;margin:0 0 16px}fieldset label{display:block;padding:6px 0}
@media print{:root{color-scheme:light}body *{visibility:hidden}#cert,#cert *{visibility:visible}#cert{position:absolute;top:0;left:0;width:100%}#cert button,#cert .noprint{display:none}}
</style>`);
document.getElementById("settings").insertAdjacentHTML("beforebegin", '<h2 id="final">Final challenge</h2><div class="card" id="exam"></div>');
const exam = document.getElementById("exam");
const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let state = "";

function showExam(next) {
  state = next;
  if (next === "locked") {
    exam.innerHTML = "<p>Finish all lessons, quizzes, scenarios and prompts to unlock the final challenge.</p>";
  } else if (next === "passed") {
    exam.innerHTML = `<p class="right">You passed.</p>
      <p><label>Name for your certificate <input id="name" style="font:inherit"></label></p>
      <div id="cert"><h3>Certificate of completion</h3><p><b id="who">Your name</b></p>
      <p>finished every AI Tech Hub activity and passed the final challenge.</p><p class="mute">${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}</p></div>
      <button id="print">Print certificate</button>`;
  } else {
    exam.innerHTML = `<p>Get ${PASS} of ${EXAM.length} right to earn your certificate.</p>` +
      shuffle(EXAM.map((q, i) => i)).map(i => `<fieldset><legend><b>${EXAM[i][0]}</b></legend>` +
        shuffle([1, 2, 3]).map(n => `<label><input type="radio" name="e${i}" value="${n}"> ${EXAM[i][n]}</label>`).join("") + "</fieldset>").join("") +
      '<button class="primary" id="grade">Check my answers</button><div id="result" role="status"></div>';
  }
}

exam.addEventListener("input", e => {
  if (e.target.id === "name") document.getElementById("who").textContent = e.target.value || "Your name";
});
exam.addEventListener("click", e => {
  if (e.target.id === "print") window.print();
  if (e.target.id === "again") showExam("open");
  if (e.target.id !== "grade") return;
  const picks = EXAM.map((q, i) => exam.querySelector(`[name="e${i}"]:checked`)?.value);
  const result = document.getElementById("result");
  if (picks.includes(undefined)) { result.textContent = "Answer every question first."; return; }
  const missedQs = EXAM.filter((q, i) => picks[i] !== "1");
  if (EXAM.length - missedQs.length >= PASS) {
    try { localStorage.setItem("aihub-final", "1"); } catch {}
    showExam("passed");
  } else {
    e.target.disabled = true;
    result.innerHTML = `<p class="wrong">${EXAM.length - missedQs.length} of ${EXAM.length}. Review these, then try again:</p><ul>${missedQs.map(q => `<li>${q[0]}</li>`).join("")}</ul><button id="again">Try again</button>`;
  }
});

new MutationObserver(() => {
  root.querySelectorAll("details").forEach(d => { if (opened.has(d.firstElementChild.textContent)) d.open = true; });
  for (const id in typed) {
    const box = document.getElementById(id);
    if (box) { box.value = typed[id]; box.dispatchEvent(new Event("input", { bubbles: true })); }
  }
  // count() and TOTAL come from app.js, which has loaded by the time this runs.
  let passed = false;
  try {
    if (count("") === 0) localStorage.removeItem("aihub-final");
    passed = localStorage.getItem("aihub-final") === "1";
  } catch {}
  const next = count("") < TOTAL ? "locked" : passed || state === "passed" && count("") === TOTAL ? "passed" : "open";
  if (next !== state) showExam(next);
}).observe(root, { childList: true });
