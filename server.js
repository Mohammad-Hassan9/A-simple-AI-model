import express from "express";
import bodyParser from "body-parser";
import { thinkAndRemember } from "./sonymemo.js";

const app = express();
app.use(bodyParser.json());
app.use(express.static("."));

app.post("/ask", (req, res) => {
  const msg = req.body.message;
  if(!msg) return res.json({ reply: "I need input..." });
  const reply = thinkAndRemember(msg);
  res.json({ reply });
});

app.listen(3000, () => console.log("☭ SovietGPT running at http://localhost:3000"));
