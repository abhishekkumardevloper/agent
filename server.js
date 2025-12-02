// Simple AI Course Helper Agent backend using Node.js + Express

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const OpenAI = require("openai").default;

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a friendly AI tutor helping college students with their course questions. " +
            "Explain concepts in simple language, step by step, and use short examples. " +
            "If the question is not related to studies or courses, answer briefly and bring the topic back to academics.",
        },
        ...messages,
      ],
      temperature: 0.4,
    });

    const reply =
      response.choices?.[0]?.message?.content ||
      "Sorry, I could not generate an answer. Please try again.";

    res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: "Something went wrong while talking to the AI.",
      details: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
