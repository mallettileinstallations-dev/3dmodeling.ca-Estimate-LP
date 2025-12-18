import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhanceProjectBrief = async (userInput: string): Promise<string> => {
  if (!userInput || userInput.length < 5) return "";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a senior architectural project manager at a high-end rendering firm in Toronto.
        
        Task: Rewrite the user's rough project description into a professional, clear, and detailed project brief suitable for a rendering artist. 
        Focus on extracting architectural style, mood, lighting, and purpose (marketing, planning approval, design development).
        
        If the location is mentioned (e.g., Toronto neighborhoods like Yorkville, The Beaches, High Park), implicitly mention how the rendering should respect the local context (e.g., "blending with the historic brick vernacular of the Annex").
        
        Keep it concise (under 150 words) but professional.
        
        User Input: "${userInput}"
      `,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster simple text tasks
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Error enhancing brief:", error);
    return "Could not enhance brief at this time. Please proceed with your original description.";
  }
};