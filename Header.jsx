import React from 'react';
import { Menu, Settings, ArrowLeft, MoreVertical } from 'lucide-react';

const Header = ({ 
  onMenuClick, 
  onSettingsClick, 
  currentView, 
  onBack, 
  title 
}) => {
  const isChatView = currentView === 'chat';

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {!isChatView ? (
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Назад"
            >
              <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
            </button>
          ) : (
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Меню"
            >
              <Menu size={20} className="text-gray-600 dark:text-gray-300" />
            </button>
          )}
          
          <h1 className="text-lg font-semibold text-gray-800 dark:text-white">
            {title}
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          {isChatView && (
            <>
              <button
                onClick={onSettingsClick}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Настройки"
              >
                <Settings size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
              <button
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Еще"
              >
                <MoreVertical size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;