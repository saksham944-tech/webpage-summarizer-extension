import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

if (!process.env.GEMINI_API_KEY) {
  console.log("GEMINI_API_KEY is missing from .env file");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
  res.send("Gemini backend is running successfully.");
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithFallback(prompt) {
  const models = [
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash"
  ];

  let lastError = null;

  for (const model of models) {
    try {
      console.log(`Trying model: ${model}`);

      const response = await ai.models.generateContent({
        model,
        contents: prompt
      });

      console.log(`Success with model: ${model}`);
      return response.text;
    } catch (error) {
      lastError = error;

      console.log(`Model failed: ${model}`);
      console.log(error.message);

      await wait(1500);
    }
  }

  throw lastError;
}

app.post("/summarize", async (req, res) => {
  try {
    const { title, text, type } = req.body;

    console.log("Request received from extension.");
    console.log("Title:", title);
    console.log("Text length:", text ? text.length : 0);

    if (!text || text.length < 100) {
      return res.status(400).json({
        error: "Not enough readable text found on this page."
      });
    }

    const limitedText = text.slice(0, 9000);

    let instruction = "";

    if (type === "short") {
      instruction = "Create a short 4-5 line summary.";
    } else if (type === "detailed") {
      instruction = "Create a detailed explanation with sections and examples if useful.";
    } else if (type === "bullets") {
      instruction = "Summarize the webpage only in bullet points.";
    } else if (type === "simple") {
      instruction = "Explain this webpage in very simple language, like explaining to a 10-year-old.";
    } else if (type === "study") {
      instruction = "Convert this webpage into study notes with headings, key points, definitions, and final revision points.";
    } else {
      instruction = "Create a clear and useful summary.";
    }

    const prompt = `
You are an intelligent webpage summarizer.

${instruction}

Title: ${title}

Webpage Text:
${limitedText}

Return the answer in this exact format:

SHORT SUMMARY:
Write a short 4-5 line summary.

KEY POINTS:
- Point 1
- Point 2
- Point 3
- Point 4
- Point 5

IMPORTANT TERMS:
- Term: Meaning
- Term: Meaning

FINAL TAKEAWAY:
One simple final conclusion.
`;

    const summary = await generateWithFallback(prompt);

    res.json({
      summary
    });
  } catch (error) {
    console.log("Error while summarizing:");
    console.log(error);

    let cleanMessage = "AI service is busy right now. Please try again after a minute.";

    if (error.status === 429) {
      cleanMessage = "Free API limit reached. Please wait and try again later.";
    }

    if (error.status === 503) {
      cleanMessage = "Gemini is busy right now because of high demand. Try again after 1-2 minutes.";
    }

    if (error.message && error.message.includes("API key")) {
      cleanMessage = "Gemini API key problem. Please check your .env file.";
    }

    res.status(500).json({
      error: cleanMessage
    });
  }
});

app.post("/ask", async (req, res) => {
  try {
    const { title, text, question } = req.body;

    console.log("Question received from extension.");
    console.log("Title:", title);
    console.log("Question:", question);
    console.log("Text length:", text ? text.length : 0);

    if (!question || question.length < 2) {
      return res.status(400).json({
        error: "Please enter a valid question."
      });
    }

    if (!text || text.length < 100) {
      return res.status(400).json({
        error: "Not enough readable text found on this page."
      });
    }

    const limitedText = text.slice(0, 9000);

    const prompt = `
You are an AI assistant that answers questions based only on the webpage content provided.

Title: ${title}

Webpage Text:
${limitedText}

User Question:
${question}

Rules:
- Answer only using the webpage content.
- If the answer is not present in the webpage, say: "I could not find this information on the page."
- Keep the answer clear and useful.
- Do not make up facts.

Answer:
`;

    const answer = await generateWithFallback(prompt);

    res.json({
      answer
    });
  } catch (error) {
    console.log("Error while answering question:");
    console.log(error);

    let cleanMessage = "AI service is busy right now. Please try again after a minute.";

    if (error.status === 429) {
      cleanMessage = "Free API limit reached. Please wait and try again later.";
    }

    if (error.status === 503) {
      cleanMessage = "Gemini is busy right now because of high demand. Try again after 1-2 minutes.";
    }

    if (error.message && error.message.includes("API key")) {
      cleanMessage = "Gemini API key problem. Please check your .env file.";
    }

    res.status(500).json({
      error: cleanMessage
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});