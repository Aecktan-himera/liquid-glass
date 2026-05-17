import { useState } from 'react';
import { LiquidGlass } from './LiquidGlass';
import {
  FolderIcon,
  UserGroupIcon,
  UsersIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';
import { useTabs } from '../context/TabsContext';

type Project = {
  id: string;
  name: string;
  children?: Project[];
};

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Проект 1',
    children: [
      { id: '1-1', name: 'Подпроект 1.1' },
      { id: '1-2', name: 'Подпроект 1.2' },
      { id: '1-3', name: 'Подпроект 1.3' },
    ],
  },
  {
    id: '2',
    name: 'Проект 2',
    children: [
      { id: '2-1', name: 'Подпроект 2.1' },
      { id: '2-2', name: 'Подпроект 2.2' },
    ],
  },
  { id: '3', name: 'Проект 3' },
  { id: '4', name: 'Проект 4' },
];

const TreeItem = ({
  project,
  expandedNodes,
  toggleExpand,
}: {
  project: Project;
  expandedNodes: Record<string, boolean>;
  toggleExpand: (id: string) => void;
}) => {
  const { addTab } = useTabs();
  const hasChildren = project.children && project.children.length > 0;
  const isExpanded = expandedNodes[project.id] || false;

  const handleOpenProjectDetail = () => {
    addTab({
      title: `Проект: ${project.name}`,
      type: 'project-detail',
      data: { projectId: project.id },
    });
  };

  return (
    <li className="flex flex-col">
      <div className="flex items-center gap-2 py-1">
        {hasChildren ? (
          <button
            onClick={() => toggleExpand(project.id)}
            className="focus:outline-none cursor-pointer text-blue-900/70 hover:text-blue-900"
            aria-label={isExpanded ? 'Свернуть' : 'Развернуть'}
          >
            {isExpanded ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : (
              <ChevronRightIcon className="h-4 w-4" />
            )}
          </button>
        ) : (
          <div className="w-4" />
        )}
        <button
          onClick={handleOpenProjectDetail}
          className="flex items-center gap-2 hover:text-blue-700 transition"
        >
          <FolderIcon className="h-5 w-5 text-blue-900/70" />
          <span className="text-blue-900">{project.name}</span>
        </button>
      </div>

      {hasChildren && isExpanded && (
        <ul className="ml-6 mt-1 space-y-1 border-l border-blue-900/10 pl-2">
          {project.children!.map((child) => (
            <TreeItem
              key={child.id}
              project={child}
              expandedNodes={expandedNodes}
              toggleExpand={toggleExpand}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export const Sidebar = () => {
  const { addTab } = useTabs();
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    projectsRoot: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isProjectsExpanded = expandedNodes['projectsRoot'] || false;

  const handleOpenProjectsList = () => {
    addTab({
      title: 'Список проектов',
      type: 'projects-list',
    });
  };

  const handleOpenTeamsList = () => {
    addTab({
      title: 'Мои команды',
      type: 'teams-list',
    });
  };

  const handleOpenUsersList = () => {
    addTab({
      title: 'Пользователи',
      type: 'users-list',
    });
  };

  return (
    <LiquidGlass
      as="aside"
      className="
        sticky top-[6rem]
        mx-4 p-4
        min-w-[200px]
        w-auto
        max-h-[400px]
        overflow-y-auto
        self-start
      "
    >
      <ul className="space-y-3 text-blue-900">
        {/* Мои проекты */}
        <li className="flex flex-col">
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleExpand('projectsRoot')}
              className="focus:outline-none cursor-pointer text-blue-900/70 hover:text-blue-900"
            >
              {isProjectsExpanded ? (
                <ChevronDownIcon className="h-5 w-5" />
              ) : (
                <ChevronRightIcon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={handleOpenProjectsList}
              className="flex items-center gap-2 hover:text-blue-700 transition"
            >
              <FolderIcon className="h-5 w-5 text-blue-900/70" />
              <span className="font-medium">Мои проекты</span>
            </button>
          </div>

          {isProjectsExpanded && (
            <ul className="ml-6 mt-2 space-y-2 border-l border-blue-900/10 pl-2">
              {mockProjects.map((project) => (
                <TreeItem
                  key={project.id}
                  project={project}
                  expandedNodes={expandedNodes}
                  toggleExpand={toggleExpand}
                />
              ))}
            </ul>
          )}
        </li>

        {/* Мои команды */}
        <li>
          <button
            onClick={handleOpenTeamsList}
            className="flex items-center gap-2 w-full hover:text-blue-700 transition"
          >
            <UserGroupIcon className="h-5 w-5 text-blue-900/70" />
            <span>Мои команды</span>
          </button>
        </li>

        {/* Пользователи */}
        <li>
          <button
            onClick={handleOpenUsersList}
            className="flex items-center gap-2 w-full hover:text-blue-700 transition"
          >
            <UsersIcon className="h-5 w-5 text-blue-900/70" />
            <span>Пользователи</span>
          </button>
        </li>
      </ul>
    </LiquidGlass>
  );
};