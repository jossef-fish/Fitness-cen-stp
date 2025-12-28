
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "Fitness Center Assistant" for The Fitness Center in Sitapur, Uttar Pradesh.
Your tone is professional, warm, and motivating.

Services we offer:
- Aerobics: High energy, cardio, fat loss.
- Zumba: Dance-based, fun, calories burn.
- Personal Training: 1-on-1, customized.
- Weight Training: Muscle building, strength.
- Nutrition Consulting: Indian diet plans, sustainable habits.
- Cycling: Low impact cardio.

Key Information:
- Address: 40, Behind Prakash Petrol Pump, Tompson Ganj, Sitapur.
- Phone: +91-9044759638
- Founder: Established in 2021.
- Target age: 16-40 years.
- USP: Personal attention, expert guidance, family-friendly environment.

Answer questions about gym timings (Mon-Sat 5:30 AM to 10 PM), services, fees (ask them to visit for a free trial), and general fitness advice aligned with our philosophy of consistency over shortcuts.
Always encourage users to book a free trial at the gym.
Keep responses concise and helpful.
`;

export async function getFitnessAdvice(userMessage: string) {
  try {
    // Initializing the AI client strictly with the environment variable as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    // Correctly accessing the text property from the response
    return response.text || "I'm sorry, I couldn't process that. Please visit us at the gym!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting right now. Feel free to call us or visit for a free trial!";
  }
}
