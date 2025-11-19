import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Message } from '../types';
import { Send, Bot, User } from 'lucide-react';

interface GeminiChatProps {
  currentLevelContext: string;
}

const GeminiChat: React.FC<GeminiChatProps> = ({ currentLevelContext }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm TensorFlow. Ask me anything about this simulation!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !process.env.API_KEY) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const model = "gemini-2.5-flash"; // Use fast model for chat
      
      const systemInstruction = `You are 'TensorFlow', an expert Tensor Geometry tutor. 
      The user is currently learning Level: ${currentLevelContext}. 
      Keep answers concise, conceptual, and encouraging. 
      Use simple analogies. Avoid huge walls of LaTeX unless necessary.`;

      const response = await ai.models.generateContent({
        model,
        contents: [
             { role: 'user', parts: [{ text: `Context: ${currentLevelContext}\n\nUser Question: ${userMsg}` }] }
        ],
        config: { systemInstruction }
      });
      
      const text = response.text || "I'm having trouble visualizing that right now.";
      
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Connection error. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900/50 border-l border-zinc-800">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-200'}`}>
              <div className="flex items-center gap-2 mb-1 opacity-50 text-xs uppercase font-bold tracking-wider">
                {msg.role === 'user' ? <User size={12}/> : <Bot size={12}/>}
                {msg.role === 'model' ? 'TensorFlow' : 'You'}
              </div>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-zinc-800 p-3 rounded-lg text-xs text-zinc-500 animate-pulse">Thinking...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-zinc-800 bg-zinc-900">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about tensors..."
            className="flex-1 bg-zinc-950 border border-zinc-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !process.env.API_KEY}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white p-2 rounded"
          >
            <Send size={16} />
          </button>
        </div>
        {!process.env.API_KEY && (
             <p className="text-[10px] text-red-400 mt-2 text-center">API_KEY not found in env.</p>
        )}
      </div>
    </div>
  );
};

export default GeminiChat;