import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize the Gemini AI client
// The API Key is injected via the environment variable process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes a crop image to identify diseases and suggest treatments.
 * @param base64Data Raw base64 string (without the data URL prefix)
 * @param mimeType The mime type of the image (e.g., 'image/jpeg')
 */
export const analyzeCropImage = async (base64Data: string, mimeType: string): Promise<AnalysisResult> => {
  try {
    const modelId = "gemini-3-flash-preview"; 
    
    // We request a structured JSON response to make the UI rendering cleaner and more reliable.
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            text: `You are Genius Farmer, an expert plant pathologist and agronomist. 
            Analyze the provided image of a crop/plant. 
            Identify if there is any disease, pest, or deficiency.
            If the plant looks healthy, state that it is healthy.
            
            Provide the output in strict JSON format with the following fields:
            - diseaseName: The name of the disease or "Healthy".
            - confidence: High, Medium, or Low.
            - description: A brief explanation of the visual symptoms observed.
            - organicSolution: A detailed organic or home-remedy treatment.
            - chemicalSolution: A recommendation for chemical treatment (fungicide/pesticide) if applicable.
            - preventativeMeasures: 2-3 bullet points on how to prevent this in the future.`
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diseaseName: { type: Type.STRING },
            confidence: { type: Type.STRING },
            description: { type: Type.STRING },
            organicSolution: { type: Type.STRING },
            chemicalSolution: { type: Type.STRING },
            preventativeMeasures: { type: Type.STRING },
          },
          required: ["diseaseName", "confidence", "description", "organicSolution", "chemicalSolution", "preventativeMeasures"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    // Clean the text in case it's wrapped in markdown code blocks
    const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();

    return JSON.parse(cleanedText) as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};