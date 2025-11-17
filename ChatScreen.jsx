import React, { useState, useRef, useEffect } from 'react';
import { Menu, Settings, Send, Bot, User } from 'lucide-react';
import './ChatScreen.css';

const ChatScreen = ({ messages, onSendMessage, onMenuClick, onSettingsClick }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const fadeAnim = useRef(0);

  useEffect(() => {
    // Анимация появления
    fadeAnim.current = 1;
  }, []);

  useEffect(() => {
    // Автопрокрутка к новым сообщениям
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderMessage = (item, index) => (
    <div
      key={item.id}
      className={`message ${item.isUser ? 'user-message' : 'ai-message'}`}
      style={{
        opacity: fadeAnim.current,
        transform: `translateY(${fadeAnim.current === 1 ? 0 : 20}px)`,
        transition: 'opacity 0.3s ease, transform 0.3s ease'
      }}
    >
      <div className="message-content">
        {/* Аватар */}
        <div className={`avatar ${item.isUser ? 'user-avatar' : 'ai-avatar'}`}>
          {item.isUser ? (
            <User size={16} color="#FFFFFF" />
          ) : (
            <Bot size={16} color="#FFFFFF" />
          )}
        </div>

        {/* Сообщение */}
        <div className={`message-bubble ${item.isUser ? 'user-bubble' : 'ai-bubble'}`}>
          <div className={`message-text ${item.isUser ? 'user-text' : 'ai-text'}`}>
            {item.text}
          </div>
        </div>
      </div>

      {/* Время */}
      <div className={`message-time ${item.isUser ? 'user-time' : 'ai-time'}`}>
        {formatTime(item.timestamp)}
      </div>
    </div>
  );

  const WelcomeScreen = () => (
    <div className="welcome-screen">
      <div className="welcome-icon">
        <div className="bot-icon">
          <img src="/icon-512.png" alt="DeepSeek" width="80" height="80" />
        </div>
      </div>
      
      <div className="welcome-title">Привет, я DeepSeek</div>
      
      <div className="welcome-subtitle">
        Чем могу помочь вам сегодня?
      </div>
    </div>
  ); 

  <div style={{ height: '500px' }}></div>

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="header">
        <button 
          onClick={onMenuClick} 
          className="icon-button"
        >
          <Menu size={24} color="#000000" />
        </button>
        
        <div className="header-title">DeepSeek</div>
        
        <button 
          onClick={onSettingsClick} 
          className="icon-button"
        >
          <Settings size={24} color="#000000" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="chat-area">
        {messages.length === 0 ? (
          <div className="messages-list welcome-container">
            <WelcomeScreen />
          </div>
        ) : (
          <div className="messages-list messages-content">
            {messages.map((message, index) => renderMessage(message, index))}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Area */}
        <div className="input-container">
          <div className="input-wrapper">
            <textarea
              className="input-field"
              placeholder="Отправить сообщение в DeepSeek"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              maxLength={500}
              rows={1}
            />
            <button 
              className={`send-button ${!inputText.trim() ? 'send-button-disabled' : ''}`}
              onClick={handleSend}
              disabled={!inputText.trim()}
            >
              <Send size={18} color="#FFFFFF" />
            </button>
          </div>
          
          <div className="input-hint">
            Нажмите Enter для отправки, Shift+Enter для новой строки
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;