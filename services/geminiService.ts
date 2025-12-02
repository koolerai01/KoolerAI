import { GoogleGenAI, Type } from "@google/genai";
import { EnrichmentResponse } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const enrichProgram = async (url: string): Promise<EnrichmentResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  // Schema definition for strict JSON output
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      companyName: { type: Type.STRING },
      logo: { type: Type.STRING, description: "A valid logo URL if known, or a placeholder image URL" },
      tagline: { type: Type.STRING },
      description: { type: Type.STRING },
      commissionType: { type: Type.STRING, enum: ["CPA", "RevShare", "Hybrid", "CPL", "Unknown"] },
      commissionAmount: { type: Type.STRING },
      cookieWindow: { type: Type.STRING },
      payoutMethods: { type: Type.ARRAY, items: { type: Type.STRING } },
      minimumPayout: { type: Type.STRING },
      approvalTime: { type: Type.STRING },
      pros: { type: Type.ARRAY, items: { type: Type.STRING } },
      cons: { type: Type.ARRAY, items: { type: Type.STRING } },
      verticals: { type: Type.ARRAY, items: { type: Type.STRING } },
      seoTitle: { type: Type.STRING },
      seoDescription: { type: Type.STRING },
      keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
    required: [
      "companyName", "tagline", "description", "commissionType", "commissionAmount",
      "cookieWindow", "payoutMethods", "minimumPayout", "approvalTime", "pros", "cons",
      "verticals", "seoTitle", "seoDescription", "keywords"
    ],
  };

  const prompt = `
    You are an expert affiliate marketing analyst. 
    Analyze the following affiliate program URL or Company Name: "${url}".
    
    1. Infer or retrieve details about their affiliate program.
    2. If the URL is generic (e.g., 'bolt.new'), assume the user means the affiliate program associated with that product/company.
    3. Return a JSON object matching the schema provided.
    4. For the 'logo', try to guess a public logo URL (e.g. from wikimedia or clearbit) or return 'https://picsum.photos/200/200' if unsure.
    5. Write a catchy tagline and a marketer-friendly description.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (!response.text) {
      throw new Error("Empty response from AI");
    }

    const data = JSON.parse(response.text) as EnrichmentResponse;
    return data;
  } catch (error) {
    console.error("Gemini Enrichment Error:", error);
    throw error;
  }
};