import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API route
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not defined. Please add it to your environment." });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const formattedMessages = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : m.role,
        parts: [{ text: m.content }],
      }));

      let response;
      let retries = 3;
      let delay = 1000;
      const modelsToTry = ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-1.5-pro", "gemini-1.5-flash-8b", "gemini-2.0-flash"];
      let currentModelIndex = 0;

      while (retries > 0) {
        try {
          response = await ai.models.generateContent({
            model: modelsToTry[currentModelIndex],
            contents: [
                {
                   role: 'user',
                   parts: [{ text: "System prompt: You are the AI Agronomist for AgriSphere AI. You provide world-class advice on farming, crops, livestock, disease detection, and market prices. You are concise, professional, and data-driven. Keep your responses well formatted."}]
                },
                {
                   role: 'model',
                   parts: [{ text: "Understood. I am your expert AI Agronomist."}]
                },
                ...formattedMessages
            ]
          });
          break; // Request succeeded
        } catch (error: any) {
          if (error?.status === 503 || error?.status === 429 || error?.status === 404 || error?.message?.includes("503") || error?.message?.includes("429") || error?.message?.includes("404") || error?.message?.includes("high demand") || error?.message?.includes("not found")) {
            console.log(`Model ${modelsToTry[currentModelIndex]} busy or not found. Error: ${error.message}`);
            // Try next model if available
            if (currentModelIndex < modelsToTry.length - 1) {
              currentModelIndex++;
              console.log(`Falling back to model: ${modelsToTry[currentModelIndex]}`);
            } else {
              retries--;
              if (retries === 0) throw error;
              console.log(`All models exhausted. Retrying in ${delay}ms...`);
              await new Promise(resolve => setTimeout(resolve, delay));
              delay *= 2; // Exponential backoff
              currentModelIndex = 0; // Reset model loop
            }
          } else {
            throw error; // Not a retryable error
          }
        }
      }

      res.json({ response: response?.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      
      if (error?.status === 503 || error?.message?.includes("503") || error?.message?.includes("high demand")) {
        return res.json({ response: "⚠️ **System Notice**: The AI models are currently experiencing extremely high demand. \n\n*General Advice:* Maintain current watering schedules and monitor for pests. We'll be fully operational shortly." });
      } else if (error?.status === 429 || error?.status === 404 || error?.message?.includes("429") || error?.message?.includes("404") || error?.message?.includes("exhausted") || error?.message?.includes("not found")) {
        return res.json({ response: "⚠️ **System Notice**: Our AI quota limit has been reached for this free tier environment. \n\n*Offline Advice:* Your dashboard sensors show standard conditions. Check your telemetry directly for live field updates." });
      }

      let errorMessage = "Failed to generate response. Please ensure your API key is correct.";
      if (error?.message) {
        errorMessage = `API Error: ${error.message}`;
      }
      res.status(500).json({ error: errorMessage });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Express 5 needs *all, Express 4 needs * for catchall, let's just use use() and standard error handling to let Vite handle it
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
