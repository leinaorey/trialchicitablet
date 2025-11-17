import React, { useState } from 'react';
import { ArrowLeft, Mail, Globe, Sun, Moon, Monitor, ChevronRight } from 'lucide-react';

const Settings = ({ onBack }) => {
  const [appearance, setAppearance] = useState('system');
  const [language, setLanguage] = useState('russian');

  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <button className="icon-button" onClick={onBack}>
          <ArrowLeft size={24} color="#000000" />
        </button>
        <div className="header-title">Настройки</div>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="settings-container">
        {/* Profile Section */}
        <div className="settings-section">
          <div className="settings-title">Профиль</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={20} color="#8E8E93" />
                <span style={{ fontSize: '16px', color: '#000000' }}>Email</span>
              </div>
              <span style={{ fontSize: '16px', color: '#8E8E93' }}>alis*******@gmail.com</span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Globe size={20} color="#8E8E93" />
                <span style={{ fontSize: '16px', color: '#000000' }}>Google</span>
              </div>
              <span style={{ fontSize: '14px', color: '#34C759' }}>Подключено</span>
            </div>

            <button 
              className="settings-item"
              onClick={() => window.location.hash = '/data-management'}
            >
              <div className="settings-item-content">
                <span>Управление данными</span>
              </div>
              <ChevronRight size={20} className="settings-item-arrow" />
            </button>
          </div>
        </div>

        {/* App Section */}
        <div className="settings-section">
          <div className="settings-title">Приложение</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Language */}
            <div>
              <div style={{ fontSize: '16px', color: '#000000', marginBottom: '8px' }}>Язык</div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '0.5px solid #C7C7CC',
                  borderRadius: '10px',
                  fontSize: '16px',
                  background: '#FFFFFF',
                  color: '#000000'
                }}
              >
                <option value="russian">Русский</option>
                <option value="english">English</option>
                <option value="spanish">Español</option>
                <option value="polish">Polski</option>
                <option value="french">Français</option>
              </select>
            </div>

            {/* Appearance */}
            <div>
              <div style={{ fontSize: '16px', color: '#000000', marginBottom: '8px' }}>Внешний вид</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[
                  { value: 'system', icon: Monitor, label: 'Система' },
                  { value: 'light', icon: Sun, label: 'Свет' },
                  { value: 'dark', icon: Moon, label: 'Темный' }
                ].map(({ value, icon: Icon, label }) => (
                  <button
                    key={value}
                    onClick={() => setAppearance(value)}
                    style={{
                      flex: 1,
                      padding: '12px 8px',
                      border: `1px solid ${appearance === value ? '#007AFF' : '#C7C7CC'}`,
                      borderRadius: '10px',
                      background: appearance === value ? '#E3F2FD' : '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Icon size={20} color={appearance === value ? '#007AFF' : '#8E8E93'} />
                    <span style={{
                      fontSize: '14px',
                      color: appearance === value ? '#007AFF' : '#000000'
                    }}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <button 
              className="settings-item"
              onClick={() => window.location.hash = '/font-size'}
            >
              <div className="settings-item-content">
                <span>Размер шрифта</span>
              </div>
              <ChevronRight size={20} className="settings-item-arrow" />
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="settings-section">
          <div className="settings-title">О программе</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0'
            }}>
              <span style={{ fontSize: '16px', color: '#000000' }}>Проверить обновления</span>
              <span style={{ fontSize: '14px', color: '#8E8E93' }}>1.4.1(110)</span>
            </div>

            <button className="settings-item">
              <div className="settings-item-content">
                <span>Соглашение об обслуживании</span>
              </div>
              <ChevronRight size={20} className="settings-item-arrow" />
            </button>

            <button className="settings-item">
              <div className="settings-item-content">
                <span>Свяжитесь с нами</span>
              </div>
              <ChevronRight size={20} className="settings-item-arrow" />
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="settings-section">
          <button
            style={{
              width: '100%',
              padding: '16px',
              background: 'none',
              border: '0.5px solid #FF3B30',
              borderRadius: '10px',
              color: '#FF3B30',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
            onClick={() => {
              if (window.confirm('Вы уверены, что хотите выйти?')) {
                localStorage.removeItem('deepseek-conversations');
                window.location.reload();
              }
            }}
          >
            Выйти
          </button>
        </div>

        {/* Footer */}
        <div style={{ 
          padding: '24px 16px',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '12px',
            color: '#8E8E93',
            lineHeight: 1.4
          }}>
            Сгенерирование ИИ, только для справок. Используйте законно.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;