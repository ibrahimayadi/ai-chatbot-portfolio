import './globals.css';

export const metadata = {
  title: 'NexusAI — Intelligent Customer Support Chatbot',
  description: 'AI-powered customer support chatbot built with React, Node.js, and OpenAI. Demo by a full-stack developer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
