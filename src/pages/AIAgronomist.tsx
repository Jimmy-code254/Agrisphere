import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useSettings } from "../contexts/SettingsContext";

export default function AIAgronomist() {
  const { t } = useSettings();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: t("ai.hello") }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // Add user message locally
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to communicate with AI server.");
      }

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.response
      }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `⚠️ **System Notice**: ${error.message}\n\n**Offline Fallback Advice**: While our AI agronomist is temporarily unreachable, please continue to rely on the real-time telemetry alerts on your Dashboard for immediate action. We will restore full AI functionality shortly.`
      }]);
      console.error("AI Agronomist Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <Card className="flex-1 flex flex-col overflow-hidden border-slate-200 dark:border-slate-800 shadow-sm">
        <CardHeader className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pb-4 shrink-0 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-900 rounded-xl flex items-center justify-center">
              <Bot className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {t("ai.title")}
                <span className="bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs px-2 py-0.5 rounded-full font-bold">GEMINI POWERED</span>
              </CardTitle>
              <CardDescription>{t("ai.subtitle")}</CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/50 transition-colors duration-200">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
              <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.role === 'assistant' ? 'bg-emerald-100 dark:bg-emerald-900' : 'bg-slate-200 dark:bg-slate-700'}`}>
                {msg.role === 'assistant' ? <Bot className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <User className="h-4 w-4 text-slate-600 dark:text-slate-300" />}
              </div>
              <div className={`rounded-2xl px-5 py-3.5 max-w-[80%] shadow-sm whitespace-pre-wrap ${
                msg.role === 'assistant' 
                  ? 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200' 
                  : 'bg-emerald-600 text-white'
              }`}>
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-sm prose-emerald dark:prose-invert max-w-none">
                      <Markdown remarkPlugins={[remarkGfm]}>{msg.content}</Markdown>
                    </div>
                  ) : (
                    <p>{msg.content}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="shrink-0 h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                <Bot className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl px-5 py-3.5 shadow-sm flex items-center">
                <Loader2 className="h-4 w-4 text-emerald-600 animate-spin mr-2" />
                <span className="text-sm text-slate-500 dark:text-slate-400">Analyzing query with Gemini AI...</span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </CardContent>

        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0 transition-colors duration-200">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t("ai.askPlaceholder")}
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all bg-slate-50 dark:bg-slate-800 dark:text-white"
            />
            <Button onClick={handleSend} disabled={isLoading} className="rounded-xl px-6 h-auto bg-emerald-600 hover:bg-emerald-700">
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
             {["What's the optimal fertilizer for Zone B?", "Identify pest damage on maize", "Current export requirements for Avocados"].map((suggestion, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(suggestion)}
                  className="whitespace-nowrap rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-emerald-600 transition-colors"
                >
                  {suggestion}
                </button>
             ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
