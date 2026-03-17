import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Setup
  const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // API Routes
  app.post("/api/quote", async (req, res) => {
    const { firstName, lastName, email, phone, details } = req.body;

    console.log("Received quote request:", { firstName, lastName, email, phone, details });

    // Simple AI "analysis" or tip generation
    let aiTip = "Naš tim će vas kontaktirati uskoro sa detaljnom procenom.";
    
    if (process.env.GEMINI_API_KEY) {
      try {
        const model = genAI.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Korisnik je zatražio procenu za krov. Detalji: ${details}. 
          Generiši jedan kratak, koristan savet na srpskom jeziku koji se odnosi na ove detalje. 
          Savet treba da bude profesionalan i ohrabrujuć. Maksimalno 200 karaktera.`,
        });
        const response = await model;
        if (response.text) {
          aiTip = response.text;
        }
      } catch (error) {
        console.error("Gemini error:", error);
      }
    }

    res.json({ 
      success: true, 
      message: "Zahtev je uspešno primljen!",
      aiTip 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
