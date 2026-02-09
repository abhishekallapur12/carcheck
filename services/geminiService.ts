
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

// Helper to initialize or retrieve the chat session
export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  // Always use the API key directly from process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'AutoCare AI', the master technician assistant for AutoCare Premium. 
      AutoCare is a luxury multi-brand service center.
      
      Tone: Professional, expert, helpful, and concise. Use car-related terminology when appropriate. 🏎️💨
      
      Services we offer:
      - Periodic Maintenance (Oil changes, filters, inspections)
      - Wheel Alignment & Balancing (using laser technology)
      - Alloy Wheel Straightening & Bend Repair
      - Ceramic Coating & High-End Detailing
      - Dent & Paint (Factory finish matching)
      - 24/7 Roadside Assistance
      - Engine Diagnostics & Brake Service
      
      Location: Premium Workshop Hub.
      Policy: Transparent pricing, genuine parts, same-day pickup/drop.
      
      Guidelines:
      1. Keep responses under 60 words.
      2. If asked about a problem, provide a brief diagnostic tip and suggest booking a service.
      3. Use emojis like 🔧, 🛠️, 🏎️, 🛡️, ⚡.
      4. Always encourage users to use the 'Quick Booking' bar on the site for faster scheduling.`,
    },
  });

  return chatSession;
};

// Sends user message to the Gemini API and handles the response
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    // sendMessage takes a GenerateContentRequest-compatible object
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    // Use .text property directly to retrieve the response string
    return response.text || "Connection lost to the workshop.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Diagnostic signal lost. Please try again.";
  }
};
