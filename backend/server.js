
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test endpoint
app.get("/", (req, res) => {
    res.send("SmartStudy AI Backend is running!");
});

// Test connection endpoint
app.post("/api/test", (req, res) => {
    res.json({
        message: "React and Express are connected successfully!"
    });
});

// Gemini AI summarization endpoint
app.post("/api/summarize", async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                error: "Please provide notes to summarize."
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Gemini API key is missing."
            });
        }

        const ai = new GoogleGenAI({ apiKey });

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `You are a helpful study assistant.
Summarize the following student notes into clear,
easy-to-understand bullet points.
Preserve important concepts and definitions.

Student notes:
${text}`
        });

        res.json({
            summary: response.text,
            source: "GEMINI"
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Failed to generate summary. Please try again."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
