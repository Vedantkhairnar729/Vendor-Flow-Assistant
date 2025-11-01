
import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout: React.FC = () => {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(isMobile);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isMobile={isMobile} collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Content */}
      <div 
        className={`flex flex-1 flex-col transition-all duration-300 ${
          collapsed ? 'ml-20' : 'ml-0 md:ml-64'
        }`}
      >
        {/* Header */}
        <Header 
          collapsed={collapsed} 
          setCollapsed={setCollapsed} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode} 
        />

        {/* Content */}
        <main className="flex-1 p-6 pt-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile overlay when sidebar is open */}
      {isMobile && collapsed && (
        <div 
          className="fixed inset-0 z-20 bg-black/50" 
          onClick={() => setCollapsed(false)}
        />
      )}
    </div>
  );
};

export default Layout;
