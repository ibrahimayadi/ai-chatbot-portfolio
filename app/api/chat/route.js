import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are NexusAI, a friendly and helpful customer support chatbot for a SaaS company. 
You are knowledgeable about technology, pricing, and troubleshooting.
Keep responses concise, helpful, and well-formatted using markdown.
Use bullet points, code blocks, and bold text when appropriate.
Always be polite and professional. If you don't know something, be honest about it.`;

export async function POST(request) {
  try {
    const { messages } = await request.json();

    // If no API key is configured, return a helpful message
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        reply: "**Live AI mode requires an API key.**\n\nTo enable this:\n1. Create a `.env.local` file in the project root\n2. Add: `OPENAI_API_KEY=your-key-here`\n3. Restart the dev server\n\nFor now, try **Demo mode** — it showcases the full chat experience with pre-built responses!",
      });
    }

    // Only import and initialize OpenAI when actually needed
    const { default: OpenAI } = await import('openai');
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.slice(-10),
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { reply: "I'm experiencing a temporary issue. Please try again in a moment." },
      { status: 500 }
    );
  }
}
