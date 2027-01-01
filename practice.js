// A real example and a task for every lesson, shown before "Go deeper". Loaded after deeper.js, before final.js.
const PRACTICE = [[
  ["A music app suggests songs from what you played and skipped. Nobody wrote a rule for your taste.", "Name one app you use that learns from examples. What are its examples?"],
  ["Your phone keyboard suggests the next word. A chatbot does a far stronger version of that.", "Tap your keyboard’s middle suggestion ten times. Does the sentence make sense? Is it true?"],
  ["You ask for a quote from a novel. It writes one that sounds right but is not in the book.", "Take one fact from any AI answer and find it in a source you trust."]
], [
  ["You have a history test Friday. On Monday you quiz yourself, miss the causes question, and retest it Wednesday.", "Without looking back, say three things a language model does. Then check."],
  ["“Help with my essay” gets a vague reply. “Ask me three questions about my thesis” gets you thinking.", "Write a five-part prompt: who, goal, material, limits, format."],
  ["The error says NameError: name 'totl' is not defined. The name is a typo for total.", "Before asking AI, say in one sentence what you expected and what happened."]
], [
  ["Your teacher allows AI for brainstorming only. You use it for ideas, then write every sentence yourself and say so.", "Find one class’s AI rule. If there is none, write the question you would ask."],
  ["You ask for “a picture of a scientist” many times and mostly get one kind of person.", "Ask the same question with one detail changed. What is different?"],
  ["Instead of pasting a friend’s message with their name, you describe the problem without it.", "Rewrite this safely: “Why did Jordan Reyes in period 3 fail?”"]
]];
MODS.forEach((m, i) => m.l.forEach((lesson, j) => {
  const [example, task] = PRACTICE[i][j];
  // The Go deeper heading is already in the text, so the new part goes in front of it.
  lesson[1] = lesson[1].replace("<h4>Go deeper</h4>", `<p class="example"><b>Real life:</b> ${example}</p><p class="task"><b>Your turn:</b> ${task}</p><h4>Go deeper</h4>`);
}));
