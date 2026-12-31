// Loaded after content.js: adds depth to each lesson and a hint for each wrong quiz answer.
const DEEP = [[
`<p><b>How learning works.</b> A model starts with many adjustable numbers called <b>parameters</b>. It guesses, compares the guess with the right answer, and nudges the numbers to be less wrong. This repeats a huge number of times. That is <b>training</b>. Using the finished model on something new is called <b>inference</b>.</p><p><b>Three styles:</b> learning from labeled examples (supervised), finding groups without labels (unsupervised), and learning from rewards, like practicing a game (reinforcement).</p><p><b>The real test</b> is data the model has never seen. A model that only memorizes its examples is <b>overfitting</b>, like memorizing answers without understanding the method.</p>`,
`<p><b>Step by step:</b> 1. Your prompt is split into tokens. 2. The model weighs which earlier tokens matter most for what comes next (this is called <b>attention</b>). 3. It gives possible next tokens a probability. 4. One is picked and added. 5. Repeat.</p><p>Picking is often partly random, so the same question can get different answers. The <b>context window</b> is how much text the model can consider at once. A model also has a <b>training cutoff</b>: without a search tool, it may not know recent events.</p>`,
`<p><b>Check in three steps:</b> 1. Circle the claims you could prove true or false: names, dates, numbers, quotes. 2. Find each in your textbook, a library database or an official site. 3. If you cannot confirm it, leave it out.</p><p>Asking the same chatbot “are you sure?” is not a check. It can repeat or reverse itself either way. Math can be wrong too, so redo the steps yourself.</p>`
], [
`<p><b>Pick the right tool.</b> Chatbots (ChatGPT, Claude, Gemini): explaining and practicing. NotebookLM: questions about sources you upload. Khanmigo: tutoring. GitHub Copilot: coding. Grammarly: checking writing. All can be wrong.</p><p><b>A study plan:</b> Day 1, quiz yourself and list misses. Day 3, retest the misses. Day 6, explain the topic aloud with no notes. Spreading practice out helps memory more than one long cram.</p>`,
`<p><b>Build a prompt from five parts:</b> who you are, the goal, your material, the limits and the format.</p><p>“I’m in 10th grade (who). Help me understand photosynthesis (goal) using my notes below (material). Don’t write my answers (limits). Ask one question at a time (format).”</p><p><b>Then follow up:</b> “Explain it more simply,” “Give a different example,” or “Here it is in my words. What did I get wrong?”</p>`,
`<p><b>Read the error first.</b> The last line of a Python error usually names the problem, and the lines above show where. Change one thing at a time and run it again. Print values to see what the program is really doing.</p><p><b>For math formulas:</b> ask what each symbol means, then test with easy numbers you can check by hand. You have learned it when you can fix a similar problem without help.</p>`
], [
`<p><b>Think of three zones.</b> Often fine: quizzing yourself or explaining a concept. Ask first: brainstorming, outlining, grammar feedback. Usually cheating: turning in AI work as yours, or using AI on a test. Your teacher’s rule beats this list.</p><p>AI detectors make mistakes. Keep drafts and notes so you can show how you did your work.</p>`,
`<p><b>Test for bias:</b> change one detail, such as a name or gender, and compare the answers. Ask: who is missing? Would this be fair to them? Bias matters most when AI helps decide things about people, like hiring or grading.</p><p>AI can also make realistic fake photos, voices and video, called <b>deepfakes</b>. Before sharing, find who posted it first and whether trusted outlets confirm it. Never make one of a real person to embarrass them.</p>`,
`<p><b>Before you press send, ask:</b> Could this identify someone? Would I mind if a teacher or stranger read it? Do I have permission to share it? Photos, voice recordings and screenshots count too.</p><p>Deleting a chat may not erase every copy right away. Check the tool’s privacy settings. If AI says something upsetting or unsafe, stop and tell a trusted adult.</p>`
]];
MODS.forEach((m, i) => m.l.forEach((lesson, j) => lesson[1] += "<h4>Go deeper</h4>" + DEEP[i][j]));

const HINTS = {
  q00: "Who finds the rule? In machine learning, the program works it out from examples.",
  q01: "Think of the peanut butter example. Does it look facts up, or continue text?",
  q02: "Sounding sure and being right are different things.",
  q10: "Which option makes you pull the answer from your own memory?",
  q11: "A helper needs to know what should happen, what did happen and what you tried. Never share logins.",
  q12: "Length and politeness matter less than telling the model your situation.",
  q20: "AI can invent sources that look real. What proves one exists?",
  q21: "Which option identifies nobody?",
  q22: "Silence is not permission. Who sets the rule?",
  s0: "Your name is on the slides too. Which choice is honest and fair to your teammate?",
  s1: "If you cannot find where a number came from, can you stand behind it?",
  s2: "Which choice stays inside “debugging only”?"
};
// app.js redraws #app after each click, so add the hint after every redraw.
new MutationObserver(() => document.querySelectorAll("#app .wrong").forEach(p => {
  let el = p.previousElementSibling;
  while (el && !el.dataset.key) el = el.previousElementSibling;
  const hint = el && HINTS[el.dataset.key];
  if (hint) p.textContent = "Not quite. " + hint + " Try again.";
})).observe(document.getElementById("app"), { childList: true });
