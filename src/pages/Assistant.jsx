import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import './Assistant.css';

export default function Assistant() {
  const [messages, setMessages] = useState([
    { id: 1, text: "INITIALIZING FIFA ASSISTANT...", sender: 'system' },
    { id: 2, text: "I am your AI World Cup Companion. How can I assist you with tournament data?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI thinking and responding
    setTimeout(() => {
      let response = "I don't have the data for that yet.";
      const query = input.toLowerCase();
      
      if (query.includes('brazil')) {
        response = "Brazil's next match is against Serbia. They have an 85% probability of topping Group G based on current tactical models.";
      } else if (query.includes('qualify') || query.includes('group')) {
        response = "To calculate qualification scenarios, I need a specific group or team. Running What-If simulations...";
      } else if (query.includes('stadium') || query.includes('where')) {
        response = "The 2026 World Cup features 16 stadiums across USA, Canada, and Mexico. The final will be held at MetLife Stadium.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'ai' }]);
    }, 1000);
  };

  return (
    <div className="assistant-page">
      <div className="assistant-header">
        <h1 className="text-gradient">AI TOURNAMENT ASSISTANT</h1>
        <div className="scanline-thin"></div>
      </div>

      <div className="chat-container glass-panel">
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message-row ${msg.sender}`}>
              {msg.sender === 'ai' && <div className="avatar ai-avatar">AI</div>}
              {msg.sender === 'system' && <div className="avatar sys-avatar">SYS</div>}
              <div className={`message-bubble ${msg.sender}`}>
                {msg.text}
              </div>
              {msg.sender === 'user' && <div className="avatar user-avatar">U</div>}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            className="chat-input glass-panel"
            placeholder="Query tournament database..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="send-btn">
            <Send size={20} color="var(--neon-blue)" />
          </button>
        </form>
      </div>
    </div>
  );
}
