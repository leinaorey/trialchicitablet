import React, { useState, useEffect } from 'react';
import ChatScreen from './components/ChatScreen';
import Sidebar from './components/Sidebar';
import Settings from './components/Settings';
import './App.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);

  // Загрузка данных
  useEffect(() => {
    const saved = localStorage.getItem('deepseek-conversations');
    if (saved) {
      const parsed = JSON.parse(saved);
      setConversations(parsed);
      if (parsed.length > 0) {
        setActiveConversation(parsed[parsed.length - 1].id);
      }
    }
  }, []);

  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('deepseek-conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  const getActiveConversation = () => {
    return conversations.find(conv => conv.id === activeConversation);
  };

  const handleNewChat = () => {
    const newConv = {
      id: Date.now().toString(),
      title: 'Новый чат',
      messages: [],
      createdAt: new Date().toISOString()
    };
    setConversations(prev => [...prev, newConv]);
    setActiveConversation(newConv.id);
    setSidebarOpen(false);
    setCurrentScreen('chat');
  };

  const handleSelectConversation = (id) => {
    setActiveConversation(id);
    setSidebarOpen(false);
    setCurrentScreen('chat');
  };

  const handleSendMessage = async (text) => {
    if (!text.trim() || !activeConversation) return;

    const userMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date().toISOString()
    };

    setConversations(prev => prev.map(conv => 
      conv.id === activeConversation 
        ? {
            ...conv,
            messages: [...conv.messages, userMessage],
            title: conv.messages.length === 0 ? text.trim().slice(0, 20) + '...' : conv.title
          }
        : conv
    ));

    // Используем реальный API вместо имитации
    try {
      const aiResponseText = await sendToDeepSeekAPI(text);
      
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        text: aiResponseText,
        isUser: false,
        timestamp: new Date().toISOString()
      };

      setConversations(prev => prev.map(conv => 
        conv.id === activeConversation 
          ? { ...conv, messages: [...conv.messages, aiResponse] }
          : conv
      ));
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      const errorResponse = {
        id: (Date.now() + 1).toString(),
        text: 'Извините, произошла ошибка при получении ответа',
        isUser: false,
        timestamp: new Date().toISOString()
      };

      setConversations(prev => prev.map(conv => 
        conv.id === activeConversation 
          ? { ...conv, messages: [...conv.messages, errorResponse] }
          : conv
      ));
    }
  };

  const generateAIResponse = (text) => {
    const responses = [
      `Я понимаю ваш вопрос о "${text}". Это интересная тема для обсуждения!`,
      `Спасибо за вопрос! "${text}" - это важная тема, заслуживающая внимания.`,
      `Отлично! Давайте обсудим "${text}". Это перспективное направление.`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'settings':
        return <Settings onBack={() => setCurrentScreen('chat')} />;
      case 'chat':
      default:
        return (
          <ChatScreen
            messages={getActiveConversation()?.messages || []}
            onSendMessage={handleSendMessage}
            onMenuClick={() => setSidebarOpen(true)}
            onSettingsClick={() => setCurrentScreen('settings')}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        conversations={conversations}
        activeConversation={activeConversation}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
      />
    </div>
  );
}

const sendToDeepSeekAPI = async (userMessage) => {
  try {
    // Замените 'YOUR_DEEPSEEK_API_KEY' на ваш реальный API ключ
    const DEEPSEEK_API_KEY = process.env.REACT_APP_DEEPSEEK_API_KEY || 'YOUR_DEEPSEEK_API_KEY';
    
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "user",
            content: userMessage
          }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};