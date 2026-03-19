import { useState, useRef, useEffect } from 'react';
import { Send, Circle } from 'lucide-react';

interface ChatMessage {
  id: string;
  author: string;
  message: string;
  timestamp: Date;
  isOwn: boolean;
}

interface LiveChatProps {
  lessonTitle: string;
}

export default function LiveChat({ lessonTitle }: LiveChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      author: 'Marina Silva',
      message: 'Ótima aula! Muito clara e didática.',
      timestamp: new Date(Date.now() - 5 * 60000),
      isOwn: false
    },
    {
      id: '2',
      author: 'João Santos',
      message: 'Alguém tem dúvida sobre a parte de tipografia?',
      timestamp: new Date(Date.now() - 3 * 60000),
      isOwn: false
    },
    {
      id: '3',
      author: 'Você',
      message: 'Excelente explicação sobre cores!',
      timestamp: new Date(Date.now() - 1 * 60000),
      isOwn: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      author: 'Você',
      message: inputValue,
      timestamp: new Date(),
      isOwn: true
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full bg-[#1A1A1A] rounded-lg border border-[#2A2A2A] overflow-hidden">
      {/* Header */}
      <div className="bg-[#0F0F0F] border-b border-[#2A2A2A] px-4 py-4">
        <div className="flex items-center gap-2 mb-2">
          <Circle className="w-3 h-3 fill-green-500 text-green-500" />
          <span className="text-sm font-semibold text-[#D4A574]">AO VIVO</span>
        </div>
        <h3 className="text-[#F5F5F5] font-bold text-sm">Chat da Aula</h3>
        <p className="text-xs text-[#808080] mt-1">{lessonTitle}</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.isOwn
                  ? 'bg-[#D4A574] text-[#0F0F0F]'
                  : 'bg-[#2A2A2A] text-[#F5F5F5]'
              }`}
            >
              {!msg.isOwn && (
                <p className="text-xs font-semibold mb-1 text-[#D4A574]">
                  {msg.author}
                </p>
              )}
              <p className="text-sm break-words">{msg.message}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.isOwn ? 'text-[#0F0F0F]/70' : 'text-[#808080]'
                }`}
              >
                {formatTime(msg.timestamp)}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-[#0F0F0F] border-t border-[#2A2A2A] p-4">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escreva uma mensagem..."
            className="flex-1 bg-[#2A2A2A] text-[#F5F5F5] placeholder-[#808080] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A574] transition-all"
          />
          <button
            type="submit"
            className="bg-[#D4A574] text-[#0F0F0F] rounded-lg p-2 hover:bg-[#C9A961] transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
