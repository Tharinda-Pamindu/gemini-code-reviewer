
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function reviewCode(code: string, language: string): Promise<string> {
  const model = "gemini-2.5-flash";

  const systemInstruction = `You are an expert code reviewer and senior software engineer. Your task is to analyze the provided code snippet and provide a concise, constructive, and professional code review.
- Focus on identifying potential bugs, performance issues, style inconsistencies, security vulnerabilities, and areas for improvement.
- Provide clear explanations for each point and suggest specific code improvements where applicable.
- Format your feedback using Markdown. Use headings for categories (e.g., ### Performance, ### Readability), bullet points for individual issues, and backticks for inline code.
- Be direct and helpful.`;

  const contents = `Please review the following ${language} code:\n\n\`\`\`${language.toLowerCase()}\n${code}\n\`\`\``;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Error during code review: ${error.message}`;
    }
    return "An unknown error occurred while communicating with the AI."
  }
}
