import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return genAIClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Custom Workout Plan Generator
app.post("/api/ai-workout-generator", async (req, res) => {
  try {
    const { goal, fitnessLevel, durationMinutes, equipment, targetMuscles, notes } = req.body;
    const ai = getGenAI();

    if (!ai) {
      // Return smart fallback plan if no API key
      return res.json({
        success: true,
        source: "fallback",
        workout: {
          title: `${fitnessLevel || "Intermediate"} ${goal || "Full Body"} Power Plan`,
          description: `Custom ${durationMinutes || 30}-minute routine optimized for ${equipment || "any equipment"} targeting ${targetMuscles?.join(", ") || "major muscle groups"}.`,
          difficulty: fitnessLevel || "Intermediate",
          estimatedMinutes: Number(durationMinutes) || 35,
          targetMuscles: targetMuscles || ["Chest", "Back", "Legs", "Core"],
          exercises: [
            {
              name: equipment === "Bodyweight / No Equipment" ? "Explosive Push-Ups" : "Dumbbell Bench Press",
              sets: 4,
              reps: "10-12",
              restSeconds: 60,
              targetMuscle: "Chest",
              tips: "Keep core tight, lower with a 2-second controlled tempo, and exhale on the press."
            },
            {
              name: equipment === "Bodyweight / No Equipment" ? "Inverted Rows or Doorframe Rows" : "Dumbbell Bent-Over Row",
              sets: 4,
              reps: "10-12",
              restSeconds: 60,
              targetMuscle: "Back",
              tips: "Squeeze shoulder blades together at top without shrugging traps."
            },
            {
              name: equipment === "Bodyweight / No Equipment" ? "Bulgarian Split Squats" : "Goblet Squats",
              sets: 3,
              reps: "12-15",
              restSeconds: 75,
              targetMuscle: "Quads & Glutes",
              tips: "Drive through the mid-foot and maintain an upright torso."
            },
            {
              name: equipment === "Bodyweight / No Equipment" ? "Pike Push-Ups" : "Overhead Shoulder Press",
              sets: 3,
              reps: "8-10",
              restSeconds: 60,
              targetMuscle: "Shoulders",
              tips: "Lock out overhead safely, engaging the core to avoid arching your lower back."
            },
            {
              name: "Hollow Body Hold or Plank",
              sets: 3,
              reps: "45 sec",
              restSeconds: 45,
              targetMuscle: "Core & Abs",
              tips: "Press lower back firmly into the floor and brace abs like taking a punch."
            }
          ],
          warmup: [
            "Arm circles & shoulder dislocates (60s)",
            "World's greatest stretch (3 reps/side)",
            "Bodyweight squats (15 reps)"
          ],
          cooldown: [
            "Doorway chest stretch (30s)",
            "Hamstring stretch (30s)",
            "Child's pose & deep breathing (60s)"
          ]
        }
      });
    }

    const prompt = `You are an elite, certified strength & conditioning coach and sports physiologist.
Create a detailed, scientifically structured single-session workout plan based on the following parameters:
- Goal: ${goal || "Muscle Gain & General Fitness"}
- Fitness Level: ${fitnessLevel || "Intermediate"}
- Target Session Duration: ${durationMinutes || 35} minutes
- Equipment Available: ${equipment || "Dumbbells and Bodyweight"}
- Target Muscles: ${Array.isArray(targetMuscles) ? targetMuscles.join(", ") : "Full Body"}
- Additional Notes / Constraints: ${notes || "None"}

Respond strictly with valid, well-formed JSON conforming to this schema:
{
  "title": "Short descriptive workout title",
  "description": "2-sentence punchy overview of workout benefits",
  "difficulty": "Beginner | Intermediate | Advanced",
  "estimatedMinutes": 35,
  "targetMuscles": ["Chest", "Triceps", "Core"],
  "exercises": [
    {
      "name": "Exercise Name",
      "sets": 3,
      "reps": "10-12",
      "restSeconds": 60,
      "targetMuscle": "Primary muscle",
      "tips": "Biomechanical cue for form and injury prevention"
    }
  ],
  "warmup": ["Warmup step 1", "Warmup step 2"],
  "cooldown": ["Cooldown step 1", "Cooldown step 2"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    const workout = JSON.parse(text);
    return res.json({ success: true, source: "ai", workout });
  } catch (error: any) {
    console.error("AI Workout Generator Error:", error);
    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate AI workout plan"
    });
  }
});

// AI Fitness Coach Chat
app.post("/api/ai-coach-chat", async (req, res) => {
  try {
    const { message, chatHistory, userProfile } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        reply: "You're doing great! Keep progressive overload steady, aim for 1.6-2.2g of protein per kg of bodyweight, get 7-8 hours of sleep for muscle recovery, and track your lifts consistently.",
        source: "fallback"
      });
    }

    const systemInstruction = `You are PulseCoach, a motivating, scientifically grounded, friendly fitness coach.
You speak clearly with high empathy, practical fitness advice, workout form cues, recovery strategies, and realistic nutrition guidance.
You support both English and Hindi/Hinglish if the user asks in Hindi. Keep responses concise, structured with bullet points where helpful, and actionable.
User details: Goal=${userProfile?.goal || "Fitness"}, Level=${userProfile?.level || "Intermediate"}, Weight=${userProfile?.weight || "70"}kg.`;

    const prompt = `${systemInstruction}\n\nUser Question: ${message}`;
    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    return res.json({ reply: response.text, source: "ai" });
  } catch (error: any) {
    console.error("AI Coach Chat Error:", error);
    return res.status(500).json({ error: error?.message || "Coach unavailable at the moment" });
  }
});

// Start Server & mount Vite
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PulseFit server listening on http://0.0.0.0:${PORT}`);
  });
}

start();
