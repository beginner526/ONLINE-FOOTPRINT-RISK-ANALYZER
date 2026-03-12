import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface RiskAnalysis {
  score: number;
  risks: {
    category: string;
    detected: string;
    explanation: string;
    severity: 'low' | 'medium' | 'high';
  }[];
  suggestions: string[];
}

export async function analyzeFootprint(platform: string, content: string): Promise<RiskAnalysis> {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following digital footprint data from ${platform} for privacy risks.
    Data: ${content}
    
    Provide a risk score (0-100, where 100 is perfectly safe), a list of detected risks with explanations and severity, and privacy improvement suggestions.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                detected: { type: Type.STRING },
                explanation: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ["low", "medium", "high"] }
              },
              required: ["category", "detected", "explanation", "severity"]
            }
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["score", "risks", "suggestions"]
      }
    }
  });

  const response = await model;
  return JSON.parse(response.text || "{}");
}

export async function generateSafeContent(originalContent: string): Promise<string> {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a privacy expert and social media strategist. 
    Your task is to rewrite the provided social media content (bio, post, or profile info) to be "Privacy-First" while remaining engaging and professional.
    
    STRICT GUIDELINES:
    1. REMOVE ALL PII: Eliminate phone numbers, specific email addresses, exact home/work addresses, and specific birth dates.
    2. GENERALIZE LOCATIONS: Change specific addresses or small neighborhoods to city or region names (e.g., "123 Main St, Brooklyn" -> "New York City").
    3. MAINTAIN TONE: If the original is professional, keep it professional. If it's creative/fun, keep that energy.
    4. NO PLACEHOLDERS: Do not use [REDACTED] or [PHONE NUMBER]. Instead, rewrite the sentence naturally.
    5. ENGAGEMENT: Ensure the content still sounds human and appealing for a social media profile.
    
    Original Content: "${originalContent}"
    
    Provide ONLY the rewritten safe version text.`,
  });

  const response = await model;
  return response.text || "";
}

export async function analyzeImage(platform: string, base64Image: string, mimeType: string): Promise<RiskAnalysis> {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        inlineData: {
          data: base64Image,
          mimeType: mimeType,
        },
      },
      {
        text: `Analyze this screenshot from ${platform} for privacy risks. 
        Identify any sensitive personal information visible (names, phone numbers, locations, emails, etc.).
        Provide a risk score (0-100, where 100 is perfectly safe), a list of detected risks with explanations and severity, and privacy improvement suggestions.`,
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                detected: { type: Type.STRING },
                explanation: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ["low", "medium", "high"] }
              },
              required: ["category", "detected", "explanation", "severity"]
            }
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["score", "risks", "suggestions"]
      }
    }
  });

  const response = await model;
  return JSON.parse(response.text || "{}");
}
