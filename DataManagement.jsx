import React, { useState } from 'react';
import { ArrowLeft, LogOut, Trash2, UserX } from 'lucide-react';

const DataManagement = ({ onBack }) => {
  const [trainingEnabled, setTrainingEnabled] = useState(true);

  const handleLogoutAll = () => {
    if (window.confirm('Вы уверены, что хотите выйти со всех устройств?')) {
      // Логика выхода со всех устройств
      alert('Выход со всех устройств выполнен');
    }
  };

  const handleDeleteChats = () => {
    if (window.confirm('Удалить все чаты? Это действие нельзя отменить.')) {
      localStorage.removeItem('deepseek-conversations');
      window.location.reload();
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Удалить аккаунт? Это действие нельзя отменить.')) {
      // Логика удаления аккаунта
      alert('Аккаунт удален');
    }
  };

  return (
    <div className="screen">
      {/* Header */}
      <div className="header">
        <button className="icon-button" onClick={onBack}>
          <ArrowLeft size={24} color="#000000" />
        </button>
        <div className="header-title">Управление данными</div>
        <div style={{ width: 24 }}></div>
      </div>

      <div className="data-management-container">
        {/* Training Section */}
        <div className="data-section">
          <h2 className="data-title">Улучшим модель для всех</h2>
          <p className="data-description">
            Разрешить использовать ваш контент для обучения наших моделей и обучения наших сервисов. 
            Мы принимаем меры для защиты вашей конфиденциальности.
          </p>
          
          {/* Toggle Switch */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '16px', color: '#000000' }}>Разрешить обучение</span>
            <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={trainingEnabled}
                onChange={(e) => setTrainingEnabled(e.target.checked)}
                style={{ display: 'none' }}
              />
              <div style={{
                width: '51px',
                height: '31px',
                borderRadius: '15.5px',
                background: trainingEnabled ? '#007AFF' : '#C7C7CC',
                position: 'relative',
                transition: 'background 0.3s'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  left: trainingEnabled ? '22px' : '2px',
                  width: '27px',
                  height: '27px',
                  borderRadius: '13.5px',
                  background: '#FFFFFF',
                  transition: 'left 0.3s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </div>
            </label>
          </div>
        </div>

        {/* Danger Actions */}
        <div className="data-section">
          <div className="danger-actions">
            <button className="danger-button" onClick={handleLogoutAll}>
              <LogOut size={20} color="#FF3B30" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '16px', fontWeight: '500' }}>Выйти со всех устройств</div>
              </div>
            </button>

            <button className="danger-button" onClick={handleDeleteChats}>
              <Trash2 size={20} color="#FF3B30" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '16px', fontWeight: '500' }}>Удалить все чаты</div>
              </div>
            </button>

            <button className="danger-button" onClick={handleDeleteAccount}>
              <UserX size={20} color="#FF3B30" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '16px', fontWeight: '500' }}>Удалить аккаунт</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;