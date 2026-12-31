// Lessons, quizzes, prompts and scenarios. The last number marks the right option (from 0).
// Lesson text is HTML. check() adds a question with a hidden answer.
const check = (q, a) => `<details><summary>Check yourself: ${q}</summary><p>${a}</p></details>`;
const START = "the cat sat on the mat. the cat ate the fish. the dog sat on the rug.";
const GAME = `<p><b>Your turn: be the model.</b> This tiny program learns only from the sentences in the first box. It counts which word comes after which.</p>
<p><label>Training sentences<br><textarea id="train" rows="3" style="width:100%;font:inherit">${START}</textarea></label></p>
<p><label>Guess what comes after <input id="word" value="the" style="font:inherit"></label></p>
<p id="guess" aria-live="polite"><b>cat 33%, mat 17%, fish 17%, dog 17%, rug 17%</b></p>
<p>Try this: add "the dog" three more times. Why does the top guess change? Then type a word it never saw.</p>`;

const MODS=[
{t:"AI foundations",badge:"Pattern Finder",l:[
["Rules or examples?","<p>Say you want to catch junk email. You could <b>write a rule</b>: “If it says FREE PRIZE, it’s junk.” But a sender can write FR33 PR1ZE and slip past.</p><p>With <b>machine learning</b>, you instead show the computer thousands of emails already marked “junk” or “not junk.” It works out which clues tend to go with junk. Those examples are called <b>training data</b>. Bad or one-sided examples lead to bad guesses.</p>" + check("A photo app learned “dog” only from pictures of golden retrievers. What might go wrong?", "It may miss poodles or pugs. It never saw enough different dogs.")],
["How a chatbot writes","<p>Finish this: “Peanut butter and ___.” You probably thought “jelly,” because you’ve seen it often. A <b>language model</b> does something like this: it predicts what comes next, adds it, and repeats.</p><p>It works with <b>tokens</b>, which are words or pieces of words. Real models learn far richer patterns than word counts, but the game below shows the basic idea.</p>" + GAME],
["Why it can be wrong","<p>The model is built to produce <b>likely</b> text. Likely is not the same as true. If you ask about a book that doesn’t exist, it may still describe a plot smoothly. This is called a <b>hallucination</b>.</p><p>A confident tone tells you nothing about accuracy. For facts that matter, check a source you trust.</p>" + check("Which needs checking more: a brainstorm of party themes, or a date for your history essay?", "The date. It is a fact you will be graded on, and a wrong one can look just as convincing as a right one.")]],
q:[["Which is machine learning?",["A programmer writes every spam rule","A model learns spam patterns from labeled emails","A list sorted alphabetically"],1],["What does a language model mainly do?",["Looks up verified facts","Understands you like a friend","Predicts likely next tokens"],2],["An AI answer sounds very confident. What now?",["Check it against a reliable source","Trust it","Ask it to sound surer"],0]]},
{t:"Practical tools and study techniques",badge:"Study Strategist",l:[
["Make it quiz you","<p>Rereading feels easy, but pulling an answer out of your own memory is what makes it stick. So don’t just ask for a summary.</p><p>Copy this: <b>“Here are my notes. Ask me one question at a time. Wait for my answer, then tell me what I missed.”</b></p><p>Check its corrections against your class materials. Before using any AI tool, check its age limit and your school’s rules.</p>" + check("Close your eyes: what is a token?", "A word or a piece of a word that a language model works with.")],
["Ask for hints, not answers","<p>A good prompt says who you are, what you want and what it should <b>not</b> do.</p><p>Weak: “Do question 4.”<br>Better: <b>“I’m in 9th grade. I’m stuck on solving 3x + 5 = 20. Don’t give the answer. Ask me what the first step should be.”</b></p><p>Now write one for a class you find hard.</p>"],
["Fix code without copying","<p>Tell the AI four things: what you expected, what happened, the error message and what you tried.</p><p>Example: “I expected 1 to 10 to add up to 55, but got 45. My loop is <code>range(1,10)</code>. Give me a hint.”</p>" + check("Why is the total 45?", "range(1,10) stops before 10. Use range(1,11).")]],
q:[["Best way to study for a bio test?",["Read an AI summary once","Have AI quiz you and answer from memory","Have AI do the review sheet"],1],["Your code crashes. What should you share?",["Expected result, error and your attempt","Just “it’s broken”","Your school login"],0],["A strong prompt includes…",["As few words as possible","Lots of “please”","Context, a goal and constraints"],2]]},
{t:"Ethics and academic integrity",badge:"Integrity Guardian",l:[
["Is this cheating?","<p>Rules differ by class and even by assignment, so check first. A useful question: <b>is AI doing the thing I’m supposed to be learning?</b></p><p>If AI helped and it’s allowed, say how: “I used [tool] on [date] to quiz myself.” Use the citation style your teacher asks for.</p>" + check("The goal is learning to write a thesis, and AI writes yours. Is that okay?", "No. It did the skill you were meant to practice.")],
["Bias and made-up sources","<p>Models learn from human writing, including unfair ideas in it. If most examples of “engineer” describe men, the output can lean that way.</p><p>Models can also invent quotes and sources. Open each source and find the claim yourself. If you can’t find it, don’t use it.</p>"],
["Keep private things private","<p>What you type may be stored or reviewed by the company. Before pasting, remove names, grades, addresses, passwords and health details, yours or anyone’s.</p><p>Instead of “Why did Maya Lopez get a D?”, ask “How can a student improve a low lab report grade?”</p><p>In group work, agree on AI use together.</p>"]],
q:[["AI gives you a perfect citation. You…",["Paste it in","Find the source and read it","Change the date"],1],["Which is safe to paste?",["A classmate’s grades","Your home address","A practice paragraph with no personal details"],2],["The assignment says nothing about AI. You…",["Ask your teacher","Assume anything goes","Use it secretly"],0]]}];
const PROMPTS=[
["History","Tell me about the Civil War.","I’m in 10th grade studying causes of the US Civil War. Ask me 5 questions, one at a time, then tell me what I missed.","Gives level, topic, format and keeps you doing the recall."],
["Coding","Fix my code.","My Python loop should sum 1 to 10 but prints 45. Here it is: for i in range(1,10). Give a hint, not the answer.","States expected and actual results and asks for a hint."],
["Essay","Write my essay about social media.","Here is my thesis on social media and sleep. Give two counterarguments I should address. Don’t write any of the essay.","You keep authorship and set a clear limit."]];
const SCEN=[
["Group project: a teammate pasted AI text into your shared slides, unchecked. The class requires disclosure.",["Leave it, it’s their slide","Talk with the team, verify, rewrite and disclose","Delete their slide without telling them"],1,"Everyone shares responsibility. Fix it openly together."],
["Research paper: a great statistic from a chatbot has no source you can find.",["Leave it out or replace it with a verified one","Cite the chatbot as the original study","Guess a likely source"],0,"An unverifiable number may be invented."],
["Coding assignment: AI help is allowed for debugging only. It is 11 p.m. and nothing works.",["Ask for the whole program","Copy a friend’s file","Ask for a hint on your error and note the help"],2,"That stays inside the rule. Asking for an extension is fine too."]];
const RANKS=[[0,"Curator"],[100,"Prompt Explorer"],[220,"AI Strategist"],[350,"Ethical Webmaster"]];

// Next-word game: count which word follows the chosen one in the training sentences.
document.addEventListener("input", e => {
  if (e.target.id !== "train" && e.target.id !== "word") return;
  const get = id => document.getElementById(id).value.toLowerCase();
  const word = get("word").trim(), seen = new Map();
  for (const sentence of get("train").split(/[.!?\n]+/)) {
    const w = sentence.match(/[a-z']+/g) || [];
    w.forEach((x, i) => { if (x === word && w[i + 1]) seen.set(w[i + 1], (seen.get(w[i + 1]) || 0) + 1); });
  }
  const total = [...seen.values()].reduce((a, b) => a + b, 0);
  document.getElementById("guess").textContent = total
    ? [...seen].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([x, n]) => `${x} ${Math.round(n / total * 100)}%`).join(", ")
    : "No idea. It has never seen anything follow that word.";
});
