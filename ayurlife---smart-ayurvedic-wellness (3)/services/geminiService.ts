
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSymptomsWithAI = async (symptoms: string, doshaProfile: string) => {
  try {
    const prompt = `
      Act as an expert Ayurvedic Doctor.
      The user has the following Dosha profile: ${doshaProfile}.
      The user is reporting these symptoms: "${symptoms}".
      
      Please provide a response in the following Markdown format:
      1. **Potential Imbalance**: Which dosha is likely aggravated?
      2. **Immediate Home Remedies**: 3 simple kitchen remedies.
      3. **Dietary Adjustments**: What to eat and what to avoid.
      4. **Lifestyle Advice**: Sleep, exercise, or routine changes.
      5. **Disclaimer**: A strong advice to consult a real doctor if symptoms persist.
      
      Keep the tone empathetic, holistic, and professional.
    `;

    // Updated model to gemini-3-flash-preview as recommended for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    // response.text is a property, not a method
    return response.text;
  } catch (error) {
    console.error("Error analyzing symptoms:", error);
    return "I apologize, but I am unable to connect to the Ayurvedic knowledge base at the moment. Please try again later.";
  }
};
