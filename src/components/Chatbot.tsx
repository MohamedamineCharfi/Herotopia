import React, { useState, useRef, useEffect } from 'react';
import styles from '../styles/chatbot.module.css';
import { FiX, FiSend, FiZap } from 'react-icons/fi';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Simple sustainability knowledge base for lightweight inference
const sustainabilityKB = {
  climate: {
    keywords: ['climate', 'carbon', 'emissions', 'warming', 'greenhouse', 'co2'],
    response: 'Climate change is caused by greenhouse gas emissions. Green Vibe Tunisia helps by supporting renewable energy projects, carbon offset initiatives, and awareness campaigns. Every small action contributes to reducing our carbon footprint!'
  },
  renewable: {
    keywords: ['renewable', 'solar', 'wind', 'energy', 'power', 'sustainable energy'],
    response: 'Renewable energy sources like solar and wind are clean alternatives to fossil fuels. They reduce emissions and are sustainable long-term. Green Vibe Tunisia connects you with projects that implement and promote renewable energy in Tunisia.'
  },
  water: {
    keywords: ['water', 'clean water', 'drought', 'conservation', 'drinking'],
    response: 'Water conservation is critical, especially in arid regions. Green Vibe Tunisia supports projects focused on water harvesting, treatment systems, and community education about responsible water usage.'
  },
  biodiversity: {
    keywords: ['biodiversity', 'ecosystem', 'species', 'extinction', 'habitat', 'wildlife'],
    response: 'Biodiversity loss threatens our ecosystems. Green Vibe Tunisia promotes projects protecting natural habitats, reforestation, and sustainable agriculture that respects local ecosystems.'
  },
  agriculture: {
    keywords: ['agriculture', 'farming', 'organic', 'sustainable farming', 'crop'],
    response: 'Sustainable agriculture reduces environmental impact while maintaining productivity. It includes organic farming, crop rotation, and soil preservation. Join Green Vibe Tunisia projects supporting local farmers!'
  },
  waste: {
    keywords: ['waste', 'recycling', 'plastic', 'pollution', 'landfill', 'circular'],
    response: 'Waste management and recycling reduce pollution. Green Vibe Tunisia supports circular economy projects, waste reduction initiatives, and community cleanup programs.'
  },
  sdg: {
    keywords: ['sdg', 'sustainable development goal', 'goal', 'un', 'sustainable'],
    response: 'The UN Sustainable Development Goals (SDGs) guide global efforts for a better future. Green Vibe Tunisia aligns with these 17 goals, addressing climate, poverty, education, and more.'
  },
  greenvibes: {
    keywords: ['green vibe', 'solution', 'platform', 'project', 'collaborate'],
    response: 'Green Vibe Tunisia is a platform connecting individuals, NGOs, and companies to work on sustainability projects. Users can take courses, join projects, collaborate on solutions, and make a real environmental impact!'
  }
};

const getResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Check each category for keyword matches
  for (const data of Object.values(sustainabilityKB)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        return data.response;
      }
    }
  }
  
  // Default response
  return 'I\'m here to help with sustainability questions! Ask me about climate action, renewable energy, water conservation, biodiversity, sustainable agriculture, waste management, SDGs, or how Green Vibe Tunisia can help you make an impact.';
};

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 I\'m the Green Vibe Tunisia Sustainability Chatbot. Ask me anything about environmental sustainability, our projects, or how you can help!',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate API delay for realism
    setTimeout(() => {
      const botResponse = getResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 300);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Bubble */}
      {!isOpen && (
        <button
          className={styles.chatbotButton}
          onClick={() => setIsOpen(true)}
          title="Chat with Sustainability Bot"
          aria-label="Open chatbot"
        >
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="28" width="28" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerContent}>
              <div className={styles.headerTitle}>
                <FiZap size={20} className={styles.botIcon} />
                <h3>Sustainability Bot</h3>
              </div>
              <p>Ask about sustainability & Green Vibe Tunisia</p>
            </div>
            <button
              className={styles.closeBtn}
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className={styles.messagesContainer}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.message} ${styles[`message-${message.sender}`]}`}
              >
                <div className={styles.messageBubble}>
                  {message.text}
                </div>
                <span className={styles.timestamp}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            {isLoading && (
              <div className={`${styles.message} ${styles['message-bot']}`}>
                <div className={styles.messageBubble}>
                  <div className={styles.typingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className={styles.inputContainer}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about sustainability..."
              className={styles.input}
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className={styles.sendBtn}
              aria-label="Send message"
            >
              <FiSend size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
