import React, { useEffect, useRef } from 'react';
import Message from './Message';
import { Bot, Loader2 } from 'lucide-react';

const ChatArea = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {messages.length === 0 && !isLoading ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="bg-blue-100 dark:bg-blue-900/20 p-4 rounded-full mb-4">
              <Bot size={48} className="text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Добро пожаловать в DeepSeek!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              Я ваш AI-помощник. Задавайте вопросы, обсуждайте идеи или просто поболтаем!
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <Message
                key={message.id}
                text={message.text}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
            ))}

            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="max-w-[70%] bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Loader2 size={16} className="animate-spin text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      DeepSeek печатает...
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>
    </div>
  );
};

export default ChatArea;