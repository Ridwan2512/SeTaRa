import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI features might fail.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API: Assistant Chat (Eksplorasi)
app.post("/api/chat", async (req, res) => {
  const { prompt, history } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    const ai = getGeminiClient();
    
    // Format contents payload for Gemini Chat
    // History is expected to be an array of { role: 'user' | 'model', parts: [{ text: string }] }
    const filePrompt = `Siswa disabilitas bertanya: "${prompt}". 
Jawab dengan ramah, penuh semangat edukatif, singkat padat (maksimal 3 paragraf), dalam bahasa Indonesia. 
Fokus pada aksesibilitas, kesetaraan belajar, dan tips praktis sesuai dengan hambatan belajarnya.`;

    const chatHistory = history || [];
    
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...chatHistory,
        { role: "user", parts: [{ text: filePrompt }] }
      ],
      config: {
        systemInstruction: "Kamu adalah SeTaRa AI, asisten pembelajaran inklusif yang ramah, hangat, dan suportif bagi penyandang disabilitas (seperti tunanetra, tunarungu, ADHD, dll). Gunakan bahasa Indonesia yang mudah dimengerti, edukatif, dan selalu menyemangati mereka.",
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI response" });
  }
});

// 3. API: Object Vision Scanner (SCAN)
app.post("/api/scan", async (req, res) => {
  const { base64Image } = req.body;
  
  if (!base64Image) {
    return res.status(400).json({ error: "Base64 image data is required" });
  }

  try {
    const ai = getGeminiClient();
    
    // Extract base64 details
    const matches = base64Image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
    let mimeType = "image/png";
    let base64Data = base64Image;

    if (matches && matches.length === 3) {
      mimeType = matches[1];
      base64Data = matches[2];
    }

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Data,
      },
    };

    const textPart = {
      text: "Kembalikan detail objek yang di-scan ini dalam format JSON terstruktur untuk siswa berkebutuhan khusus."
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [imagePart, textPart],
      config: {
        systemInstruction: `Kamu adalah pendeteksi objek cerdas SeTaRa untuk siswa berkebutuhan khusus (terutama tunanetra dan kesulitan belajar). 
Analisis objek pada gambar yang diberikan dan berikan respons yang rapi dalam format JSON. 
Gunakan bahasa Indonesia yang jelas, hangat, dan deskriptif.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objectName: { 
              type: Type.STRING, 
              description: "Nama pendek objek tunggal utama dalam bahasa Indonesia (misal: 'Bola Sepak', 'Buku Pelajaran', 'Kacamata Hitam')." 
            },
            category: { 
              type: Type.STRING, 
              description: "Kategori objek (Olahraga, Peralatan Belajar, Aksesoris, Alat Makan, dll)." 
            },
            confidence: { 
              type: Type.INTEGER, 
              description: "Tingkat keyakinan deteksi dari 0 sampai 100." 
            },
            audioText: { 
              type: Type.STRING, 
              description: "Deskripsi audio suara singkat maksimal 2 kalimat yang menggambarkan penampilan objek secara ramah untuk didengarkan tunanetra." 
            },
            tactileGuidance: { 
              type: Type.STRING, 
              description: "Instruksi perabaan fisik (sensasi bentuk, tekstur, atau tumpuan) yang mempermudah mengenali objek lewat rabaan tangan." 
            },
          },
          required: ["objectName", "category", "confidence", "audioText", "tactileGuidance"],
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Vision/Scan Error:", error);
    res.status(500).json({ error: error.message || "Gagal mengidentifikasi objek" });
  }
});

// Setup Vite Dev server or production static serving
async function startServer() {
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
    console.log(`Server runs on http://localhost:${PORT}`);
  });
}

startServer();
