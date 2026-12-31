// A short question unlocks each lesson's "Mark complete" button.
RANKS[3][0] = 300; // reachable even when every question earns half points
const GATES = { // question, options, index of the right one
  l00: ["A model aces its training examples but fails on new ones. This is…", ["Inference", "Overfitting", "A rule"], 1],
  l01: ["Why can the same prompt get different answers?", ["Picking the next token is often partly random", "The model forgets English", "Tokens are deleted"], 0],
  l02: ["What is a hallucination?", ["A slow reply", "A spelling mistake in your prompt", "Made-up information that sounds believable"], 2],
  l10: ["Which tool is described as answering from sources you upload?", ["GitHub Copilot", "NotebookLM", "Grammarly"], 1],
  l11: ["Which part of a prompt is “Don’t write my answers”?", ["A limit", "The material", "The goal"], 0],
  l12: ["Where does a Python error usually name the problem?", ["In the first line of your code", "In the file name", "In the last line of the error"], 2],
  l20: ["Why keep your drafts and notes?", ["To make the essay longer", "To show how you did your work", "So AI can copy them"], 1],
  l21: ["How can you test an answer for bias?", ["Change one detail, like a name, and compare", "Ask it to reply faster", "Read it twice"], 0],
  l22: ["Which should you remove before pasting a report?", ["The topic", "The headings", "A classmate’s name and grade"], 2]
};
const unlocked = {};
let last = null, wrongGate = null;
const app = document.getElementById("app");

// Registered before app.js, so the answer is recorded before the page is redrawn.
app.addEventListener("click", e => {
  const b = e.target.closest("button[data-gate]");
  last = b ? [b.dataset.gate, b.dataset.g] : null;
  if (!b) return;
  const id = b.dataset.gate, right = +b.dataset.g === GATES[id][2];
  if (right) unlocked[id] = true;
  wrongGate = right ? null : id;
});

new MutationObserver(() => {
  if (document.getElementById("status").textContent === "Progress erased.") for (const id in unlocked) delete unlocked[id];
  app.querySelectorAll("button.primary[data-lesson]").forEach(button => {
    const id = button.dataset.lesson, [q, options] = GATES[id];
    if (unlocked[id]) return;
    button.disabled = true;
    button.style.opacity = .5;
    button.insertAdjacentHTML("beforebegin", `<p><b>Unlock this lesson: ${q}</b></p>` +
      options.map((o, i) => `<button class="option" data-gate="${id}" data-g="${i}">${o}</button>`).join("") +
      (wrongGate === id ? '<p class="mute" role="alert">Not yet. Look back at this lesson and try again.</p>' : ""));
  });
  // Keep keyboard users where they were after the redraw.
  if (last) app.querySelector(unlocked[last[0]] ? `[data-lesson="${last[0]}"]` : `[data-gate="${last[0]}"][data-g="${last[1]}"]`)?.focus({ preventScroll: true });
}).observe(app, { childList: true });
