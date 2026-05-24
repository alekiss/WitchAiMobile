import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyAcLcOyZMBJIjKl6hFbQbIc7hZUVeRiHFI"; 
const genAI = new GoogleGenerativeAI(API_KEY);

export const askOracle = async (prompt: string, base64Image?: string) => {
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

  if (base64Image) {
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image,
          mimeType: "image/jpeg",
        },
      },
    ]);
    return result.response.text();
  }

  const result = await model.generateContent(prompt);
  return result.response.text();
};