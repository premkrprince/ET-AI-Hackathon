import { createContext, useContext, useState } from 'react';

const DashboardUiContext = createContext(null);

export function DashboardUiProvider({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [theme, setTheme] = useState('CyberDark');

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const toggleTheme = () => setTheme(prev => prev === 'CyberDark' ? 'NeonMatrix' : 'CyberDark');

  return (
    <DashboardUiContext.Provider value={{ isSidebarOpen, setIsSidebarOpen, toggleSidebar, activeTab, setActiveTab, theme, toggleTheme }}>
      {children}
    </DashboardUiContext.Provider>
  );
}

export function useDashboardUi() {
  const context = useContext(DashboardUiContext);
  if (!context) throw new Error("useDashboardUi must be utilized inside a DashboardUiProvider ecosystem.");
  return context;
}
