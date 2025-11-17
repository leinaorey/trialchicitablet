import React, { useState, useRef } from 'react';
import { Send } from 'lucide-react';

const InputArea = ({ onSendMessage, disabled }) => {
  const [inputText, setInputText] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim() && !disabled) {
      onSendMessage(inputText);
      setInputText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  return (
    <div className="input-container">
      <div className="input-wrapper">
        <textarea
          ref={textareaRef}
          className="input-field"
          placeholder="Отправить сообщение в DeepSeek"
          value={inputText}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          rows={1}
          style={{
            minHeight: '24px',
            maxHeight: '120px'
          }}
        />
        <button
          className="send-button"
          onClick={handleSubmit}
          disabled={!inputText.trim() || disabled}
        >
          <Send size={18} />
        </button>
      </div>
      <div className="input-hint">
        Нажмите Enter для отправки, Shift+Enter для новой строки
      </div>
    </div>
  );
};

export default InputArea;