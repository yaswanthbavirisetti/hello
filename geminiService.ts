import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists (handled gracefully in UI if missing)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getCakeSuggestion = async (query: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, my AI brain is currently offline. Please try again later or contact the bakery directly!";
  }

  try {
    const model = ai.models.get({model: 'gemini-2.5-flash'});
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User request: "${query}". 
      
      You are an expert cake consultant for "SweetDreams Bakery". 
      Suggest a creative cake design, flavor combination, and decoration style based on the user's request.
      Keep it appetizing, short (under 100 words), and enthusiastic. 
      Focus on visual description and taste.`,
    });

    return response.text || "I couldn't dream up a cake right now. How about a classic Chocolate Truffle?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I had a bit of a brain freeze. Please ask me again.";
  }
};

export const generateCakeMessage = async (occasion: string, recipient: string): Promise<string[]> => {
    if (!ai) return ["Happy Birthday!", "Congratulations!", "Best Wishes"];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate 3 short, catchy cake inscription messages (max 5 words each) for this occasion: "${occasion}" for recipient: "${recipient}". Return them as a simple JSON array of strings.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });
        
        const text = response.text;
        if(text) return JSON.parse(text);
        return ["Best Wishes!"];
    } catch (e) {
        return ["Happy Celebration!", "Best Wishes!", "Congratulations!"];
    }
}
