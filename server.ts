import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());

// Initialize GoogleGenAI server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Routes
app.post("/api/dino/survival-advisor", async (req, res) => {
  try {
    const { biome, weather, gear } = req.body;
    const prompt = `You are the Master Survival Expert of PRIMEVAL, an intense prehistoric dinosaur survival game.
A survivor is venturing into the wilderness with these conditions:
- Biome: ${biome || "Dense Jungle"}
- Weather: ${weather || "Torrential Monsoon"}
- Current Gear: ${gear || "Stone Spear and Rags"}

Provide an immersive, tactical survival report in JSON format containing:
1. scenarioTitle: A dramatic title for this survival encounter.
2. threatLevel: 'Low' | 'Moderate' | 'Extreme' | 'Death Sentence'
3. immediateDanger: A 2-sentence description of the primary dinosaur or environmental threat.
4. tacticalAdvice: 3 bullet points of actionable survival steps.
5. recommendedLoot: 2 items they should craft immediately.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scenarioTitle: { type: Type.STRING },
            threatLevel: { type: Type.STRING },
            immediateDanger: { type: Type.STRING },
            tacticalAdvice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            recommendedLoot: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["scenarioTitle", "threatLevel", "immediateDanger", "tacticalAdvice", "recommendedLoot"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Survival Advisor Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate survival advice." });
  }
});

app.post("/api/dino/dossier", async (req, res) => {
  try {
    const { dinoName } = req.body;
    const prompt = `Provide a detailed paleontological and survival dossier for the dinosaur/creature "${dinoName || "Tyrannosaurus Rex"}" in the context of the survival game PRIMEVAL.

Return a JSON object with:
1. name: Scientific name and common name.
2. diet: 'Carnivore' | 'Herbivore' | 'Omnivore'
3. temper: Aggression level description.
4. tamingMethod: How players can tame or pacify this beast.
5. favoredFood: Best food or kibble for taming.
6. combatRole: What role this creature serves in combat or utility.
7. dangerRating: Number from 1 to 10.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            diet: { type: Type.STRING },
            temper: { type: Type.STRING },
            tamingMethod: { type: Type.STRING },
            favoredFood: { type: Type.STRING },
            combatRole: { type: Type.STRING },
            dangerRating: { type: Type.INTEGER },
          },
          required: ["name", "diet", "temper", "tamingMethod", "favoredFood", "combatRole", "dangerRating"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Dino Dossier Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate dino dossier." });
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(Number(port), "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
