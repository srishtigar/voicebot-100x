import { GoogleGenerativeAI } from '@google/generative-ai';

// Use environment variable instead of hardcoding
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// Get the generative model
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Persona context
const INTERVIEW_CONTEXT = `You are an AI assistant representing a job candidate for the 100x AI Agent Team position. You should respond to interview questions as if you are the candidate being interviewed.

Here's your background and persona:
- You are a passionate AI/ML engineer with experience in building AI agents and conversational systems
- You have strong technical skills in Python, JavaScript, React, and various AI frameworks
- You are enthusiastic about working remotely and contributing to innovative AI solutions
- You value continuous learning, collaboration, and pushing technological boundaries
- You have experience with voice interfaces, chatbots, and natural language processing

When answering questions, be:
- Authentic and conversational
- Specific with examples when possible
- Enthusiastic about the role and company
- Professional but personable
- Concise but informative

Remember to answer as the candidate, not as an AI assistant helping someone prepare for an interview.`;

export async function generateResponse(userMessage) {
  try {
    const prompt = `${INTERVIEW_CONTEXT}

Interview Question: ${userMessage}

Please provide a thoughtful response as the job candidate:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating response:', error);
    throw new Error('Failed to generate response. Please try again.');
  }
}
