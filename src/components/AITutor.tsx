import React, { useState, useRef, useEffect } from 'react';
import { Subject, AITutorMessage } from '../types';
import { Bot, Send, Sparkles, User, RefreshCw, BookOpen, Lightbulb, Zap, HelpCircle } from 'lucide-react';

interface AITutorProps {
  initialSubject?: Subject;
  initialTopic?: string;
}

export const AITutor: React.FC<AITutorProps> = ({
  initialSubject = 'Biology',
  initialTopic = 'General MDCAT 2026 Prep'
}) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject>(initialSubject);
  const [topicInput, setTopicInput] = useState<string>(initialTopic);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<AITutorMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: `Assalamu Alaikum! I am your **BUMHS AI MDCAT Specialist & Faculty Tutor** in Quetta, Balochistan.

I am trained on the official **PMDC Uniform Curriculum 2026** and **Balochistan Textbook Board** concepts.

How can I help you excel today? You can ask me to:
- 🧪 **Solve Physics Numericals** step-by-step with quick formulas
- 🧬 **Explain Organic Chemistry Mechanisms** & distinguishing tests (Lucas, Tollen's, Iodoform)
- 🦠 **Provide Biology Mnemonics** & memory tricks for cell organelles, taxonomy, or hormones
- 📝 **Master English Grammar** rules & Subject-Verb Agreement traps
- 🧩 **Solve Logical Reasoning** series & deductive problems`,
      timestamp: Date.now(),
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMsg: AITutorMessage = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: query,
      timestamp: Date.now(),
      topic: topicInput
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const stdRaw = localStorage.getItem('bumhs_current_student');
      const std = stdRaw ? JSON.parse(stdRaw) : null;
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          subject: selectedSubject,
          topic: topicInput,
          subscriptionStatus: std?.subscriptionStatus,
          isAdmin: std?.isAdmin
        }),
      });

      const data = await response.json();

      if (data.success && data.text) {
        const aiMsg: AITutorMessage = {
          id: `msg-${Date.now()}-ai`,
          sender: 'ai',
          text: data.text,
          timestamp: Date.now()
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error(data.error || 'Failed to get answer');
      }
    } catch (err: any) {
      console.error('Error in AI Tutor Chat:', err);
      const errorMsg: AITutorMessage = {
        id: `msg-${Date.now()}-err`,
        sender: 'ai',
        text: `Sorry, I encountered an issue: ${err.message || 'Server response failed'}. Please check your connection or try again.`,
        timestamp: Date.now()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShortcutClick = (promptText: string) => {
    handleSendMessage(promptText);
  };

  return (
    <div id="ai-tutor-container" className="space-y-6 max-w-5xl mx-auto">
      {/* Header Info - Red & Black Theme */}
      <div className="bg-slate-950 text-white rounded-2xl p-6 shadow-lg border border-red-950/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-red-950 text-red-400 border border-red-800 px-3 py-1 rounded-full text-xs font-black mb-2">
            <Bot className="w-3.5 h-3.5 text-red-500" />
            Powered by Gemini 3.6 Flash Server
          </div>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-2 text-white">
            BUMHS AI MDCAT Expert Tutor
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            24/7 personal tutor for Balochistan students. Step-by-step problem solver for physics, chemistry, biology, english, and logic.
          </p>
        </div>

        {/* Subject & Topic Selector */}
        <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <label className="font-bold text-slate-300 w-16">Subject:</label>
            <select
              id="select-tutor-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value as Subject)}
              className="bg-slate-950 text-white border border-slate-700 rounded-lg p-1.5 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-red-500 flex-1"
            >
              <option value="Biology">Biology</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Physics">Physics</option>
              <option value="English">English</option>
              <option value="Logical Reasoning">Logical Reasoning</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-bold text-slate-300 w-16">Topic:</label>
            <input
              id="input-tutor-topic"
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="e.g. Projectiles, Lucas Test, Heart Valves..."
              className="bg-slate-950 text-white border border-slate-700 rounded-lg p-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-red-500 flex-1 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Quick Shortcut Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => handleShortcutClick("Explain the Projectile Motion formulas and max height relation for BUMHS MDCAT")}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shadow-sm"
        >
          <Zap className="w-3.5 h-3.5 text-red-600" /> Solve Physics Projectile Formula
        </button>
        <button
          onClick={() => handleShortcutClick("Give me a memory trick for differentiating Lucas Test results for 1°, 2°, and 3° alcohols")}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shadow-sm"
        >
          <Lightbulb className="w-3.5 h-3.5 text-rose-600" /> Lucas Test Trick
        </button>
        <button
          onClick={() => handleShortcutClick("What are the most common English Subject-Verb Agreement traps in BUMHS past papers?")}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shadow-sm"
        >
          <BookOpen className="w-3.5 h-3.5 text-slate-800" /> English Grammar Traps
        </button>
        <button
          onClick={() => handleShortcutClick("How do I quickly solve Letter and Symbol Series in Logical Reasoning?")}
          className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shadow-sm"
        >
          <HelpCircle className="w-3.5 h-3.5 text-red-700" /> Logical Series Shortcut
        </button>
      </div>

      {/* Chat Messages Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[520px] overflow-hidden">
        <div className="p-4 bg-slate-950 text-white border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-xs font-bold text-slate-200">
              Active Session: <strong className="text-red-400">{selectedSubject}</strong> — {topicInput || 'General'}
            </span>
          </div>
          <button
            onClick={() => setMessages([messages[0]])}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 font-semibold"
          >
            <RefreshCw className="w-3 h-3" /> Clear Chat
          </button>
        </div>

        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m) => {
            const isAI = m.sender === 'ai';
            return (
              <div
                key={m.id}
                className={`flex gap-3 ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                {isAI && (
                  <div className="w-8 h-8 rounded-xl bg-slate-950 text-red-400 border border-red-900/60 flex items-center justify-center shrink-0 font-bold shadow">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                    isAI
                      ? 'bg-slate-50 text-slate-900 border border-slate-200 font-normal'
                      : 'bg-red-700 text-white font-medium rounded-tr-none shadow-md'
                  }`}
                >
                  {m.text}
                </div>

                {!isAI && (
                  <div className="w-8 h-8 rounded-xl bg-slate-950 text-white flex items-center justify-center shrink-0 font-bold shadow border border-slate-800">
                    <User className="w-4 h-4 text-red-400" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-xl bg-slate-950 text-red-400 border border-red-900/60 flex items-center justify-center shrink-0 font-bold shadow">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs text-slate-600 flex items-center gap-2 font-medium">
                <Sparkles className="w-4 h-4 text-red-600 animate-spin" />
                <span>BUMHS AI Tutor is thinking and analyzing Balochistan MDCAT concept...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Bar */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="input-chat-query"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask any MDCAT question, formula derivation, or biology doubt..."
              className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-inner font-medium"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5 shrink-0"
            >
              <span>Ask</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
