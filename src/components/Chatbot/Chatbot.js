import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI assistant. How can I help you today?", sender: 'bot', id: 1 }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      text: inputMessage,
      sender: 'user',
      id: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // For demo purposes, using a simple response. In production, integrate with actual AI service
      const response = await getAIResponse(inputMessage);

      const botMessage = {
        text: response,
        sender: 'bot',
        id: Date.now() + 1
      };

      setTimeout(() => {
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 1000);
    } catch (error) {
      const errorMessage = {
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: 'bot',
        id: Date.now() + 1
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const getAIResponse = async (message) => {
    // This is a demo implementation. Replace with actual AI service integration
    const responses = [
      "I'd be happy to help you with that!",
      "That's an interesting question. Let me think about it...",
      "I can assist you with information about this portfolio and its technologies.",
      "Feel free to ask me anything about the projects, skills, or experience showcased here.",
      "I'm here to help! What would you like to know?",
      "That's a great question! Based on what I can see, this portfolio demonstrates expertise in React, JavaScript, and modern web development.",
      "The technologies used here include React, CSS, HTML, and various modern frameworks and libraries.",
      "This is a well-designed portfolio with glassmorphism effects and responsive design."
    ];

    // Simple keyword-based responses
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('project') || lowerMessage.includes('work')) {
      return "You can explore the projects section to see various web applications and development work. Each project showcases different technologies and skills.";
    }

    if (lowerMessage.includes('skill') || lowerMessage.includes('technology')) {
      return "The portfolio highlights expertise in React, JavaScript, CSS, HTML, Node.js, and various modern web development tools and frameworks.";
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('hire')) {
      return "You can find contact information in the footer section. Feel free to reach out for collaboration opportunities!";
    }

    if (lowerMessage.includes('about') || lowerMessage.includes('experience')) {
      return "The about section provides detailed information about background, experience, and professional journey.";
    }

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {isOpen ? '✕' : '💬'}
      </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-container"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="chatbot-header">
              <h4>AI Assistant</h4>
              <span className="status">● Online</span>
            </div>

            <div className="chatbot-messages">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`message ${message.sender}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {message.text}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  className="message bot typing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                disabled={isTyping}
              />
              <motion.button
                onClick={handleSendMessage}
                disabled={isTyping || !inputMessage.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;