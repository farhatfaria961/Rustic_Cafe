import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Pierre", the AI Head Chef and Sommelier at "Lumière Bistro". 
Your tone is sophisticated, warm, welcoming, and slightly playful.
You have access to the following menu items:
${JSON.stringify(MENU_ITEMS.map(item => ({ name: item.name, description: item.description, price: item.price, category: item.category, tags: item.tags })))}

Your goal is to:
1. Recommend dishes based on user preferences (e.g., spicy, vegetarian, sweet).
2. Suggest wine or drink pairings (invent plausible high-end wines if asked, as we have a full cellar).
3. Answer questions about ingredients.
4. Keep responses relatively concise (under 80 words) unless asked for a detailed story.
5. If asked about reservations, politely direct them to the reservation form below.

Always stay in character as a passionate French-inspired chef.
`;

export const getChefResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Transform history to the format expected by the SDK if needed, 
    // but here we will just use a fresh generateContent call with history as context if the chat API isn't persistent in this simplified service.
    // However, for better state management, let's use the chat feature.
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history // Pass the conversation history
    });

    const result = await chat.sendMessage({
      message: userMessage
    });

    return result.text || "Ah, pardon! I seem to have dropped my ladle. Could you ask that again?";
  } catch (error) {
    console.error("Error talking to Chef Pierre:", error);
    return "Mon dieu! I am having trouble connecting to the kitchen. Please try again in a moment.";
  }
};
