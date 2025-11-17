import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Agreement = ({ onBack }) => {
  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <button className="icon-button" onClick={onBack}>
          <ArrowLeft size={24} color="#000000" />
        </button>
        <div className="header-title">Соглашение об обслуживании</div>
        <div style={{ width: 24 }}></div>
      </div>

      <div style={{ flex: 1, background: '#FFFFFF', padding: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button style={{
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
          }}>
            <span>Условия использования</span>
          </button>

          <button style={{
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
          }}>
            <span>Политика конфиденциальности</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Agreement;