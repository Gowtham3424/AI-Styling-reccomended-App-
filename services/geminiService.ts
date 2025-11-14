import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { UserDetails, StylePreferences, StyleTips } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
    return {
        inlineData: {
            data: base64.split(',')[1],
            mimeType,
        },
    };
};

export const generateStyledImage = async (
    userPhoto: string,
    userDetails: UserDetails,
    stylePreferences: StylePreferences,
    customPrompt?: string
): Promise<string> => {
    const photoPart = fileToGenerativePart(userPhoto, 'image/jpeg');

    let prompt = `A person with a physical appearance closely resembling the person in the provided image.
    **Person's Details:**
    - Height: ${userDetails.height}
    - Body Shape: ${userDetails.bodyShape}
    - Skin Tone: ${userDetails.skinTone}
    **Styling Request:**
    - Occasion: ${stylePreferences.occasion}
    - Style: ${stylePreferences.style}
    - Color Palette: ${stylePreferences.colorPalette}
    Create a high-quality, realistic, full-body virtual try-on image of this person wearing a fashionable outfit that matches these criteria. The background should be a simple, neutral studio setting.`;

    if (customPrompt) {
        prompt += `\n\n**IMPORTANT USER MODIFICATION:** The user wants to change the previously generated image. Please apply the following change: "${customPrompt}". Generate a new image that incorporates this specific modification while keeping the other style elements and the person's appearance consistent.`;
    }


    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [photoPart, { text: prompt }],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }

    throw new Error("No image generated from the API.");
};

export const generateStyleTips = async (
    userDetails: UserDetails,
    stylePreferences: StylePreferences
): Promise<StyleTips> => {
    const prompt = `Based on the following user profile, provide personalized styling tips and related health tips for maintaining skin tone consistency.
    **User Profile:**
    - Height: ${userDetails.height}
    - Body Shape: ${userDetails.bodyShape}
    - Skin Tone: ${userDetails.skinTone}
    **Desired Style:**
    - Occasion: ${stylePreferences.occasion}
    - Style: ${stylePreferences.style}
    - Color Palette: ${stylePreferences.colorPalette}
    
    Return the tips in the specified JSON format.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    stylingTips: {
                        type: Type.ARRAY,
                        description: "A list of 3-5 specific styling tips tailored to the user's profile and preferences.",
                        items: { type: Type.STRING },
                    },
                    healthTips: {
                        type: Type.ARRAY,
                        description: "A list of 2-3 health and wellness tips related to skin care and maintaining a consistent skin tone.",
                        items: { type: Type.STRING },
                    },
                },
                required: ["stylingTips", "healthTips"],
            },
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as StyleTips;
};