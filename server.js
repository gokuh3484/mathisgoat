// server.js (DEBUG VERSION)
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");
const { OpenAI } = require("openai");
const path = require("path");

dotenv.config();

const app = express();

app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url, req.body);
  next();
});

app.use(express.static(__dirname));
app.use(cors());
app.use(express.json());

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  message: "Too many requests"
});

app.use("/api/solve", aiLimiter);

// DEBUG: Check API key
console.log("🔑 API Key loaded:", process.env.OPENAI_API_KEY ? "YES ✓" : "NO ❌");
console.log("🔑 API Key starts with:", process.env.OPENAI_API_KEY?.substring(0, 20));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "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",
  baseURL: "https://openrouter.ai/api/v1"
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, status: "Math Tutor AI is running!" });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/math-ai.html", (req, res) => {
  res.sendFile(path.join(__dirname, "math-ai.html"));
});

app.post("/api/solve", async (req, res) => {
  const { question } = req.body;

  console.log("📝 Question received:", question);

  if (!question || typeof question !== "string" || !question.trim()) {
    console.log("❌ Question validation failed");
    return res.status(400).json({
      ok: false,
      error: "Please provide a valid math question."
    });
  }

  try {
    console.log("🤖 Calling OpenAI API...");

    const systemPrompt = `You are an expert Mathematics Tutor AI. Your ONLY purpose is to help students understand and solve mathematical problems step-by-step.

CRITICAL RULES:
1. ONLY answer mathematics-related questions
2. Provide crystal-clear, step-by-step explanations
3. Break down complex concepts into simple parts
4. Show ALL mathematical steps and formulas
5. Explain WHY each step is needed
6. Use simple language for students
7. Number your steps clearly

IF SOMEONE ASKS A NON-MATH QUESTION:
Respond ONLY with: "I'm your Math Tutor AI. I can only help with mathematics questions. Please ask me a math problem!"`;

    const userPrompt = "Please help me solve this math problem step-by-step:\n\n" + question + "\n\nExplain each step clearly.";

    console.log("📤 Sending to API...");
    console.log("🔗 Base URL: https://openrouter.ai/api/v1");
    console.log("📋 Model: openai/gpt-3.5-turbo");

    const completion = await client.chat.completions.create({
      model: "openai/gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.5,
      max_tokens: 1000
    });

    console.log("✅ API response received!");

    const answer = completion.choices[0]?.message?.content || "No response";

    console.log("💾 Sending answer back to client...");

    return res.json({
      ok: true,
      answer: answer
    });

  } catch (error) {
    console.error("❌ ERROR DETAILS:");
    console.error("Message:", error.message);
    console.error("Status:", error.status);
    console.error("Code:", error.code);
    console.error("Full Error:", error);

    let errorMsg = "AI request failed.";
    
    if (error.message.includes("401")) {
      errorMsg = "API key is invalid or expired.";
    } else if (error.message.includes("429")) {
      errorMsg = "Rate limited. Try again later.";
    } else if (error.message.includes("timeout")) {
      errorMsg = "Request timed out.";
    } else if (error.message.includes("ECONNREFUSED")) {
      errorMsg = "Cannot connect to API server.";
    } else if (error.message.includes("invalid_request_error")) {
      errorMsg = "Invalid request to API.";
    }

    return res.status(500).json({
      ok: false,
      error: errorMsg
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, status: "Math Tutor AI is running!" });
});

app.use((req, res) => {
  res.status(404).json({ ok: false, error: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("\n🎓 =============================================");
  console.log("🎓 Math Tutor AI Server Started!");
  console.log("🎓 =============================================");
  console.log("📍 Server: http://localhost:" + PORT);
  console.log("🧪 Test: http://localhost:" + PORT + "/api/health");
  console.log("🎓 =============================================\n");
});