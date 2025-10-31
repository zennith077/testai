
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = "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"; // simpan di server

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Kamu adalah asisten AI ramah." },
        { role: "user", content: message },
      ],
    }),
  });

  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Server jalan di http://localhost:3000"));
