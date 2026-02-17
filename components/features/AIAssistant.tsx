'use client';

import { Bot, Send, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { CHAT_MESSAGES } from '@/lib/constants';
import { ChatMessage } from '@/types';

export default function AIAssistant() {
  const [messages] = useState<ChatMessage[]>(CHAT_MESSAGES);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      // Handle send logic here
      setInput('');
    }
  };

  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-white text-lg font-semibold">AI Assistant</h2>
          <p className="text-gray-400 text-sm">Analyzing build errors</p>
        </div>
        <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-400 text-xs font-medium">Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[300px]">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-[#1a1a1a] text-gray-300'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="mt-3 space-y-2">
                  {message.suggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 bg-[#0a0a0a] hover:bg-[#0f0f0f] px-3 py-2 rounded cursor-pointer transition-colors group"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-purple-400" />
                      <span className="text-xs text-gray-300">{suggestion}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI for help..."
          suppressHydrationWarning
          className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
        />
        <button
          type="button"
          onClick={handleSend}
          suppressHydrationWarning
          className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-lg transition-all"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
