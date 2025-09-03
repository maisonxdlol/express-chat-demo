const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(bodyParser.json());

let messages = [];

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.post("/messages", (req, res) => {
  const { user, text } = req.body;
  if (!user || !text) {
    return res.status(400).json({ error: "user and text are required" });
  }
  const msg = { user, text, time: new Date().toLocaleTimeString() };
  messages.push(msg);
  res.json({ status: "message sent", msg });
});

app.listen(port, () => {
  console.log(`chat server running at http://localhost:${port}`);
});