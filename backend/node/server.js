import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PYTHON_URL = process.env.PYTHON_URL || "http://localhost:5001";

async function callPythonAI(endpoint, idea) {
  try {
    const res = await fetch(`${PYTHON_URL}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Python AI error: ${res.status} ${text}`);
    }

    return await res.json();
  } catch (err) {
    console.error(`❌ Error calling Python AI (${endpoint}):`, err.message);
    return { error: "AI service unavailable. Make sure Python server is running." };
  }
}

app.post("/api/polish", async (req, res) => {
  const idea = req.body.idea?.trim();
  if (!idea) return res.status(400).json({ error: "No idea provided" });
  const data = await callPythonAI("polish", idea);
  res.json(data);
});

app.post("/api/name", async (req, res) => {
  const idea = req.body.idea?.trim();
  if (!idea) return res.status(400).json({ error: "No idea provided" });
  const data = await callPythonAI("name", idea);
  res.json(data);
});

app.post("/api/tagline", async (req, res) => {
  const idea = req.body.idea?.trim();
  if (!idea) return res.status(400).json({ error: "No idea provided" });
  const data = await callPythonAI("tagline", idea);
  res.json(data);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Node.js backend running on port ${PORT}`);
  console.log(`➡️  Python AI server expected at ${PYTHON_URL}`);
});
