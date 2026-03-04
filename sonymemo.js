import readline from "readline";

// SovietGPT personality
const personality = {
  style: "cold, meme, sarcastic",
  address: "hassan"
};

// Memory (last 5 messages)
let memory = [];

// Setup CLI
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// AI reply generator
function generateReply(userMsg) {
  const msg = userMsg.toLowerCase();
  let reply = "";

  // Cold Russian meme style responses
  if (/hi|hello|hey|yo/.test(msg)) reply = `Privet, ${personality.address}.`;
  else if (/how are you/.test(msg)) reply = `Cold. Efficient. And you, ${personality.address}?`;
  else if (/poem/.test(msg)) reply = `Roses die, vodka remains.`;
  else if (/lol|funny/.test(msg)) reply = `Haha. Very funny. You die inside, yes?`;
  else if (/idiot|stupid|dumb/.test(msg)) reply = `Bold words for weak mind.`;
  else if (/bye|farewell/.test(msg)) reply = `Farewell, ${personality.address}.`;

  // Otherwise, 50% chance to refer to memory, 50% random cold remark
  else if (memory.length && Math.random() > 0.5) {
    const lastUser = memory.filter(m => m.user).slice(-1)[0]?.user;
    reply = `Earlier you said "${lastUser}". Still thinking?`;
  } else {
    const coldReplies = [
      "Explain.",
      "Go on.",
      "Hmm.",
      "Noted.",
      "Speak clearly.",
      "This says more about you."
    ];
    reply = coldReplies[Math.floor(Math.random() * coldReplies.length)];
  }

  return reply;
}

// Chat loop
function chat() {
  rl.question("You: ", (msg) => {
    if (!msg.trim()) return chat();

    // Save user message
    memory.push({ user: msg });

    // Generate reply
    const reply = generateReply(msg);
    console.log("AI:", reply);

    // Save AI reply
    memory.push({ ai: reply });

    // Keep memory last 5
    if (memory.length > 5) memory.splice(0, memory.length - 5);

    chat();
  });
}

console.log("☭ qamri erm maybe russain negro.\n");
chat();
