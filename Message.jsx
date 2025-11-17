import React from 'react';

const Message = ({ text, isUser, timestamp }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`message ${isUser ? 'message-user' : 'message-ai'}`}>
      <div className="message-bubble">
        {text}
      </div>
      <div className="message-time">
        {formatTime(timestamp)}
      </div>
    </div>
  );
};

export default Message;