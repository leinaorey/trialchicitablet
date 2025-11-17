import React, { useState } from 'react';
import { ArrowLeft, Send, X } from 'lucide-react';

const Contact = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('help');

  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <button className="icon-button" onClick={onBack}>
          <ArrowLeft size={24} color="#000000" />
        </button>
        <div className="header-title">DeepSeek - Into the Unknown</div>
        <div style={{ width: 24 }}></div>
      </div>

      {activeTab === 'help' ? (
        <div style={{ flex: 1, background: '#FFFFFF', padding: '16px' }}>
          {/* Main Help Card */}
          <div style={{
            background: '#FFFFFF',
            border: '0.5px solid #E5E5E5',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px'
          }}>
            <h3 style={{
              fontSize: '17px',
              fontWeight: '600',
              color: '#000000',
              marginBottom: '8px'
            }}>
              Hi How can we help?
            </h3>
          </div>

          {/* Help Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              'Check DeepSeek service status',
              'FAQ',
              'Complaint/Suggestion',
              'Send us a message'
            ].map((option, index) => (
              <button
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: '#FFFFFF',
                  border: '0.5px solid #E5E5E5',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  color: '#000000'
                }}
                onClick={() => {
                  if (option === 'Send us a message') {
                    setActiveTab('messages');
                  }
                }}
              >
                <span>{option}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, background: '#FFFFFF' }}>
          {/* Messages Header */}
          <div style={{
            padding: '16px',
            borderBottom: '0.5px solid #E5E5E5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ fontSize: '17px', fontWeight: '600', color: '#000000' }}>
              Messages
            </div>
            <button 
              className="icon-button"
              onClick={() => setActiveTab('help')}
            >
              <X size={24} color="#000000" />
            </button>
          </div>

          {/* Empty Messages */}
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 24px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '17px',
              color: '#8E8E93',
              marginBottom: '24px'
            }}>
              No messages<br />Messages from the team will be shown here
            </div>

            <button
              style={{
                padding: '12px 24px',
                background: '#007AFF',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '20px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
              onClick={() => {
                // Логика отправки сообщения
                alert('Функция отправки сообщения');
              }}
            >
              Send us a message
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;