import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

const FontSize = ({ onBack }) => {
  const [fontSize, setFontSize] = useState(16);

  const fontSizes = [
    { value: 14, label: 'A', size: 'Мелкий' },
    { value: 16, label: 'A', size: 'По умолчанию' },
    { value: 18, label: 'A', size: 'Крупный' },
    { value: 20, label: 'A', size: 'Очень крупный' }
  ];

  const getActiveSize = () => {
    return fontSizes.find(font => font.value === fontSize) || fontSizes[1];
  };

  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <button className="icon-button" onClick={onBack}>
          <ArrowLeft size={24} color="#000000" />
        </button>
        <div className="header-title">Размер шрифта</div>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="font-size-container">
        {/* Description */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '17px',
            fontWeight: '600',
            color: '#000000',
            marginBottom: '8px'
          }}>
            Предпросмотр размера шрифта
          </h3>
          <p style={{
            fontSize: '15px',
            color: '#8E8E93',
            lineHeight: '1.4',
            marginBottom: '8px'
          }}>
            Вы можете изменить размер шрифта, перетащив ползунок ниже.
          </p>
          <p style={{
            fontSize: '15px',
            color: '#8E8E93',
            lineHeight: '1.4'
          }}>
            Если у вас есть какие-либо вопросы или предложения, пожалуйста, сообщите об этом команде DeepSeek.
          </p>
        </div>

        {/* Slider */}
        <div style={{ marginBottom: '32px' }}>
          <input
            type="range"
            min="14"
            max="20"
            step="2"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            style={{
              width: '100%',
              height: '4px',
              background: '#E5E5EA',
              borderRadius: '2px',
              outline: 'none',
              WebkitAppearance: 'none'
            }}
          />
          
          {/* Size Labels */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '16px'
          }}>
            {fontSizes.map((font) => (
              <div 
                key={font.value}
                style={{
                  textAlign: 'center',
                  cursor: 'pointer'
                }}
                onClick={() => setFontSize(font.value)}
              >
                <div 
                  style={{
                    fontSize: `${font.value}px`,
                    fontWeight: fontSize === font.value ? '600' : '400',
                    color: fontSize === font.value ? '#007AFF' : '#000000',
                    marginBottom: '4px'
                  }}
                >
                  {font.label}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: fontSize === font.value ? '#007AFF' : '#8E8E93'
                }}>
                  {font.size}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div style={{
          borderTop: '0.5px solid #E5E5E5',
          paddingTop: '24px'
        }}>
          <h4 style={{
            fontSize: '17px',
            fontWeight: '600',
            color: '#000000',
            marginBottom: '16px'
          }}>
            Следуйте системным требованиям.
          </h4>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {['A: По умолчанию', 'B: А'].map((item, index) => (
              <div 
                key={index}
                style={{
                  padding: '16px',
                  background: '#F2F2F7',
                  borderRadius: '10px',
                  fontSize: `${fontSize}px`,
                  color: '#000000',
                  lineHeight: '1.4'
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FontSize;