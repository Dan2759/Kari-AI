import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function CareerCoach() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Kari, your AI Career Coach. I can help you prepare for interviews, write your resume, or suggest skills to learn. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.content, history: messages }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">AI Career Coach</h1>
        <p className="text-zinc-500 dark:text-zinc-400">Get personalized advice on resumes, interviews, and skill building.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-zinc-200 dark:border-zinc-800 shadow-sm">
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={cn(
                "flex w-max max-w-[80%] flex-col gap-2 rounded-lg px-4 py-3 text-sm",
                msg.role === 'user' 
                  ? "ml-auto bg-indigo-600 text-white dark:bg-indigo-600" 
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
              )}
            >
              <div className="flex items-center gap-2 mb-1 opacity-80">
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                <span className="text-xs font-medium">{msg.role === 'user' ? 'You' : 'Kari AI'}</span>
              </div>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          ))}
          {isLoading && (
            <div className="flex w-max max-w-[80%] flex-col gap-2 rounded-lg px-4 py-3 text-sm bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
              <div className="flex items-center gap-2 mb-1 opacity-80">
                <Bot className="w-4 h-4" />
                <span className="text-xs font-medium">Kari AI</span>
              </div>
              <div className="flex items-center gap-2 h-5">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-zinc-500 text-xs">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <CardFooter className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex w-full items-center space-x-2"
          >
            <Input 
              type="text" 
              placeholder="Ask for interview tips, resume review, or skill advice..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white dark:bg-zinc-950"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              <Send className="w-4 h-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
