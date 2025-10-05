import { GoogleGenerativeAI } from "@google/generative-ai";

// Replace 'YOUR_API_KEY_HERE' with your actual API key
const genAI = new GoogleGenerativeAI("YOUR_API_KEY_HERE");

export async function summarize(text: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(`Summarize this meeting:\n\n${text}`);
 
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Error summarizing text:", error);
    return "An error occurred while summarizing the text.";
  }
}
