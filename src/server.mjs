import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { chatChain } from "./llm.mjs";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Teacher Bot Server Running");
});

// Chat route
app.post("/chat", async (req, res) => {
  try {

      const { message, sessionId } = req.body;
        const userInput = message;

        if (!userInput) {
            return res.status(400).json({ error: 'Missing input message' });
        }

        const response = await chatChain.invoke(
            { input: userInput },
            {
                configurable: {
                    sessionId: sessionId || "default_session"
                }
            }
        );
        res.json({ response });

  } catch (error) {
    console.error("REAL ERROR:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});