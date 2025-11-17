import React from 'react';
import { X, Plus, Trash2, Calendar } from 'lucide-react';

const Sidebar = ({ 
  isOpen, 
  onClose, 
  conversations, 
  activeConversation, 
  onSelectConversation, 
  onNewChat,
  onDeleteConversation 
}) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Сегодня';
    if (diffDays === 1) return 'Вчера';
    if (diffDays < 7) return `${diffDays} дней назад`;
    return date.toLocaleDateString('ru-RU');
  };

  const groupConversationsByDate = () => {
    const groups = {
      today: [],
      yesterday: [],
      week: [],
      month: []
    };

    conversations.forEach(conv => {
      const date = new Date(conv.createdAt);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) groups.today.push(conv);
      else if (diffDays === 1) groups.yesterday.push(conv);
      else if (diffDays < 7) groups.week.push(conv);
      else groups.month.push(conv);
    });

    return groups;
  };

  const groups = groupConversationsByDate();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-title">История чатов</div>
          <button className="sidebar-close" onClick={onClose}>
            <X size={24} color="#000000" />
          </button>
        </div>

        {/* New Chat Button */}
        <div style={{ padding: '16px', borderBottom: '0.5px solid #E5E5E5' }}>
          <button
            onClick={onNewChat}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: '#007AFF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Plus size={20} />
            Новый чат
          </button>
        </div>

        {/* Conversations List */}
        <div className="sidebar-content">
          {/* Today */}
          {groups.today.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '12px',
                padding: '0 8px'
              }}>
                Сегодня
              </div>
              {groups.today.map(conv => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={activeConversation === conv.id}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              ))}
            </div>
          )}

          {/* Yesterday */}
          {groups.yesterday.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '12px',
                padding: '0 8px'
              }}>
                Вчера
              </div>
              {groups.yesterday.map(conv => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={activeConversation === conv.id}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              ))}
            </div>
          )}

          {/* This Week */}
          {groups.week.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '12px',
                padding: '0 8px'
              }}>
                7 дней
              </div>
              {groups.week.map(conv => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={activeConversation === conv.id}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              ))}
            </div>
          )}

          {/* This Month */}
          {groups.month.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#000000',
                marginBottom: '12px',
                padding: '0 8px'
              }}>
                30 дней
              </div>
              {groups.month.map(conv => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={activeConversation === conv.id}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              ))}
            </div>
          )}

          {conversations.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '48px 24px',
              color: '#8E8E93',
              fontSize: '16px'
            }}>
              Нет истории чатов
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="conversations-total">
            Всего бесед: {conversations.length}
          </div>
          <button 
            className="clear-button"
            onClick={() => {
              if (conversations.length > 0 && window.confirm('Очистить всю историю?')) {
                localStorage.removeItem('deepseek-conversations');
                window.location.reload();
              }
            }}
          >
            Очистить всё
          </button>
        </div>
      </div>
    </>
  );
};

const ConversationItem = ({ conversation, isActive, onSelect, onDelete }) => {
  const [showDelete, setShowDelete] = React.useState(false);

  return (
    <div
      className={`conversation-item ${isActive ? 'active' : ''}`}
      onClick={() => onSelect(conversation.id)}
      onMouseEnter={() => setShowDelete(true)}
      onMouseLeave={() => setShowDelete(false)}
    >
      <div className="conversation-title">{conversation.title}</div>
      {conversation.messages.length > 0 && (
        <div className="conversation-preview">
          {conversation.messages[conversation.messages.length - 1].text}
        </div>
      )}
      <div className="conversation-meta">
        <Calendar size={12} color="#8E8E93" />
        <span className="conversation-date">
          {new Date(conversation.createdAt).toLocaleDateString('ru-RU')}
        </span>
        <span className="conversation-count">
          {conversation.messages.length} сообщ.
        </span>
        
        {showDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(conversation.id);
            }}
            style={{
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <Trash2 size={14} color="#FF3B30" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;