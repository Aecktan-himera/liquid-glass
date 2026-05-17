import React from 'react';
import { useTabs } from '../context/TabsContext';
import { LiquidGlass } from './LiquidGlass';
import { XMarkIcon } from '@heroicons/react/24/outline';

// Mock content components remain same but I'll add a bit more styling
const ProjectsList = () => {
  const mockProjects = [
    { id: '1', name: 'Проект 1' },
    { id: '2', name: 'Проект 2' },
    { id: '3', name: 'Проект 3' },
  ];
  return (
    <div className="p-2">
      <h3 className="text-xl font-semibold mb-4 text-white">Список проектов</h3>
      <ul className="space-y-2">
        {mockProjects.map((p) => (
          <li key={p.id} className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProjectDetail = ({ projectId }: { projectId: string }) => {
  return (
    <div className="p-2">
      <h3 className="text-xl font-semibold mb-2 text-white">Детали проекта</h3>
      <p className="text-white/80">ID проекта: {projectId}</p>
      <p className="text-white/80">Название: Проект {projectId}</p>
      <p className="text-white/80 mt-4">Описание: Здесь будет подробная информация о проекте, задачах и участниках.</p>
    </div>
  );
};

const UsersList = () => (
  <div className="p-2">
    <h3 className="text-xl font-semibold mb-4 text-white">Список пользователей</h3>
    <ul className="space-y-2">
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Анна Иванова</li>
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Петр Петров</li>
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Мария Сидорова</li>
    </ul>
  </div>
);

const TeamsList = () => (
  <div className="p-2">
    <h3 className="text-xl font-semibold mb-4 text-white">Мои команды</h3>
    <ul className="space-y-2">
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Команда разработки</li>
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Дизайн-команда</li>
      <li className="p-3 bg-white/20 rounded-lg backdrop-blur-sm text-white">Маркетинг</li>
    </ul>
  </div>
);

const CalendarPlaceholder = () => (
  <div className="p-2">
    <h3 className="text-xl font-semibold mb-4 text-white">Календарь</h3>
    <p className="text-white/80">Здесь будет календарь задач и событий.</p>
  </div>
);

const ContactsPlaceholder = () => (
  <div className="p-2">
    <h3 className="text-xl font-semibold mb-4 text-white">Контакты</h3>
    <p className="text-white/80">Список контактов и информация о команде.</p>
  </div>
);

export const TabsContainer: React.FC = () => {
  const { tabs, activeTabId, closeTab, setActiveTab } = useTabs();

  const renderContent = () => {
    const activeTab = tabs.find((t) => t.id === activeTabId);
    if (!activeTab) {
      return (
        <div className="p-8 text-center text-white/70 text-lg">
          🚀 Выберите пункт меню, чтобы открыть вкладку
        </div>
      );
    }

    switch (activeTab.type) {
      case 'projects-list':
        return <ProjectsList />;
      case 'project-detail':
        return <ProjectDetail projectId={activeTab.data.projectId} />;
      case 'users-list':
        return <UsersList />;
      case 'teams-list':
        return <TeamsList />;
      case 'calendar':
        return <CalendarPlaceholder />;
      case 'contacts':
        return <ContactsPlaceholder />;
      default:
        return <div className="text-white">Неизвестный тип вкладки</div>;
    }
  };

  return (
    <LiquidGlass className="flex flex-col p-0 overflow-hidden shadow-2xl">
      {/* Tab Bar - brighter styling */}
      {tabs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 border-b border-white/30 px-3 pt-3 bg-black/20 backdrop-blur-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                group flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-medium transition-all duration-200
                ${
                  activeTabId === tab.id
                    ? 'bg-white/40 text-white shadow-lg shadow-black/20 backdrop-blur-md border-b-2 border-white/60'
                    : 'bg-white/15 text-white/80 hover:bg-white/30 hover:text-white hover:shadow-md'
                }
              `}
            >
              <span className="text-sm">{tab.title}</span>
              <XMarkIcon
                className="h-4 w-4 opacity-80 hover:opacity-100 hover:scale-110 transition"
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.id);
                }}
              />
            </button>
          ))}
        </div>
      )}
      {/* Tab Content */}
      <div className="p-5 bg-black/10 backdrop-blur-sm">
        {renderContent()}
      </div>
    </LiquidGlass>
  );
};