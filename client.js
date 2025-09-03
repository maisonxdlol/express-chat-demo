const readline = require("readline");

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const SERVER_URL = "http://localhost:3000";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let username = "";
let lastMessageCount = 0;

async function fetchMessages() {
  try {
    const res = await fetch(`${SERVER_URL}/messages`);
    const msgs = await res.json();

    if (msgs.length > lastMessageCount) {
      msgs.slice(lastMessageCount).forEach((m) => {
        console.log(`[${m.time}] ${m.user}: ${m.text}`);
      });
      lastMessageCount = msgs.length;
    }
  } catch (err) {
    console.error("error fetching messages:", err.message);
  }
}

async function sendMessage(text) {
  try {
    await fetch(`${SERVER_URL}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: username, text }),
    });
  } catch (err) {
    console.error("error sending message:", err.message);
  }
}

rl.question("Enter your username: ", (name) => {
  username = name;
  console.log(`welcome ${username}, type your messages below:`);

  setInterval(fetchMessages, 2000);

  rl.on("line", (input) => {
    if (input.trim() !== "") {
      sendMessage(input.trim());
    }
  });
});