import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X } from 'lucide-react';

type Message = {
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'assistant',
      content: 'Hello! I\'m your resume building assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI response (replace with actual AI integration)
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage.content);
      setMessages(prev => [...prev, {
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }]);
      setIsLoading(false);
    }, 1000);
  };

  const getAIResponse = (userMessage: string) => {
    // Simple response logic (replace with actual AI integration)
    const message = userMessage.toLowerCase();
    if (message.includes('template')) {
      return 'We have several professional templates available. You can choose from Modern, Minimal, or Professional styles. Which one interests you?';
    } else if (message.includes('experience') || message.includes('work history')) {
      return 'To add work experience, go to the Experience section and click "Add Experience". Include your job title, company name, dates, and key achievements.';
    } else if (message.includes('education')) {
      return 'You can add your education details in the Education section. Include your degree, institution name, graduation date, and relevant coursework.';
    } else if (message.includes('skill')) {
      return 'Add your skills in the Skills section. You can categorize them and rate your proficiency level.';
    } else if (message.includes('download') || message.includes('export')) {
      return 'You can download your resume as a PDF by clicking the "Export" button at the top of the preview panel.';
    } else if (message.includes('help') || message.includes('start')) {
      return 'I can help you create a professional resume. Start by filling out your personal information, then add your experience, education, and skills. What would you like to work on first?';
    }
    return 'I\'m here to help with your resume. You can ask me about templates, adding experience, education, skills, or how to export your resume.';
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
        aria-label="Toggle chat assistant"
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-20 right-4 w-96 bg-white rounded-lg shadow-xl transition-all duration-300 transform ${
        isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      } z-50`}>
        {/* Chat Header */}
        <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center gap-2">
          <Bot size={20} />
          <h3 className="font-semibold">Resume Assistant</h3>
        </div>

        {/* Messages Container */}
        <div className="h-96 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] rounded-lg p-3 ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  {message.type === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                  <span className="text-xs opacity-75">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                <div className="flex gap-1">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
                  <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>●</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}