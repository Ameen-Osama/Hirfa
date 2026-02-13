import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

// Helper to initialize the client. Ideally called once or lazily.
const getClient = (): GoogleGenAI => {
    if (!aiClient) {
        if (!process.env.API_KEY) {
            console.error("API_KEY is missing from environment variables.");
            throw new Error("API Key missing");
        }
        aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return aiClient;
};

export const editImageWithGemini = async (imageBase64: string, prompt: string): Promise<string> => {
    try {
        const ai = getClient();
        
        // Using gemini-2.5-flash-image for image editing tasks as per documentation
        const model = 'gemini-2.5-flash-image';
        
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: imageBase64
                        }
                    },
                    {
                        text: `Edit this image based on the following instruction: ${prompt}. Return only the edited image.`
                    }
                ]
            }
        });

        // The model returns parts. We need to find the image part.
        const candidates = response.candidates;
        if (candidates && candidates.length > 0) {
            for (const part of candidates[0].content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    return part.inlineData.data;
                }
            }
        }
        
        throw new Error("No image generated.");
    } catch (error) {
        console.error("Gemini Edit Image Error:", error);
        throw error;
    }
};

export const generateRepairAdvice = async (imageBase64: string): Promise<string> => {
    try {
        const ai = getClient();
        const model = 'gemini-2.5-flash-image';

        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: imageBase64
                        }
                    },
                    {
                        text: "Analyze this image of a home repair issue. Provide a brief, professional assessment of what might be wrong and estimated effort to fix it. Keep it under 50 words in Arabic."
                    }
                ]
            }
        });
        
        return response.text || "لم أتمكن من تحليل الصورة.";
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        return "حدث خطأ أثناء تحليل الصورة.";
    }
};