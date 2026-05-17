import React, { createContext, useContext, useState } from 'react';
import  { type ReactNode } from 'react'

export type TabType =
  | 'projects-list'
  | 'project-detail'
  | 'users-list'
  | 'teams-list'
  | 'calendar'
  | 'contacts';

export interface Tab {
  id: string;
  title: string;
  type: TabType;
  data?: any; // e.g., projectId for project-detail
}

interface TabsContextValue {
  tabs: Tab[];
  activeTabId: string | null;
  addTab: (tab: Omit<Tab, 'id'>) => void;
  closeTab: (tabId: string) => void;
  setActiveTab: (tabId: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export const TabsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);

  const addTab = (tab: Omit<Tab, 'id'>) => {
    const id = `${tab.type}-${Date.now()}-${Math.random()}`;
    setTabs((prev) => {
      // Avoid duplicate tabs for same project detail or same list?
      // For simplicity, always create new tab.
      const newTab = { ...tab, id };
      return [...prev, newTab];
    });
    setActiveTabId(id);
  };

  const closeTab = (tabId: string) => {
    setTabs((prev) => {
      const index = prev.findIndex((t) => t.id === tabId);
      const newTabs = prev.filter((t) => t.id !== tabId);
      if (activeTabId === tabId) {
        if (newTabs.length > 0) {
          const newActive = newTabs[Math.min(index, newTabs.length - 1)];
          setActiveTabId(newActive.id);
        } else {
          setActiveTabId(null);
        }
      }
      return newTabs;
    });
  };

  const setActiveTab = (tabId: string) => {
    if (tabs.some((t) => t.id === tabId)) {
      setActiveTabId(tabId);
    }
  };

  return (
    <TabsContext.Provider value={{ tabs, activeTabId, addTab, closeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
};

export const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('useTabs must be used within a TabsProvider');
  }
  return context;
};