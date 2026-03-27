# NexusAI — AI-Powered Customer Support Chatbot

A full-stack AI chatbot built with **React**, **Next.js**, **Node.js**, and **OpenAI GPT-4**. Features real-time conversation, markdown rendering, context-aware responses, and a sleek dark-theme UI.

![NexusAI Screenshot](screenshot.png)

## Features

- **Dual Mode** — Demo mode with smart pre-built responses + Live AI mode powered by GPT-4
- **Markdown Support** — Rich responses with code blocks, tables, lists, and formatting
- **Context-Aware** — Maintains conversation history for coherent multi-turn dialogues
- **Responsive Design** — Works seamlessly on desktop and mobile
- **Real-time Typing Indicators** — Smooth animations for natural chat experience
- **One-Click Deploy** — Ready for Vercel deployment

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Next.js 14, Tailwind CSS |
| Backend | Next.js API Routes (Node.js) |
| AI | OpenAI GPT-4o-mini |
| Styling | Tailwind CSS + Custom CSS |
| Deployment | Vercel |

## Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ai-chatbot-portfolio.git
cd ai-chatbot-portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the chatbot works immediately in Demo mode.

### Enable Live AI Mode (Optional)

1. Create a `.env.local` file:
   ```
   OPENAI_API_KEY=your-openai-api-key
   ```
2. Restart the dev server
3. Switch to "Live AI" mode in the sidebar

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repo to GitHub
2. Import it on [vercel.com](https://vercel.com)
3. Add `OPENAI_API_KEY` as an environment variable (optional)
4. Deploy — done!

## Project Structure

```
├── app/
│   ├── api/chat/route.js    # Backend API endpoint
│   ├── globals.css           # Global styles + animations
│   ├── layout.js             # Root layout with metadata
│   └── page.js               # Main chat interface
├── public/                   # Static assets
├── next.config.js
├── tailwind.config.js
└── package.json
```

## License

MIT — feel free to use this as a template for your own projects.
