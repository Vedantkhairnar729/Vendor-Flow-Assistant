
import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  PiggyBank, 
  ChartBar,
  Settings,
  Menu,
  User,
  Calendar,
  FileChartLine
} from 'lucide-react';

type SidebarProps = {
  isMobile: boolean;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
};

const Sidebar: React.FC<SidebarProps> = ({ isMobile, collapsed, setCollapsed }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: 'Products', path: '/products', icon: <Package className="h-5 w-5" /> },
    { name: 'Orders', path: '/orders', icon: <ShoppingCart className="h-5 w-5" /> },
    { name: 'Finance', path: '/finance', icon: <PiggyBank className="h-5 w-5" /> },
    { name: 'Calendar', path: '/calendar', icon: <Calendar className="h-5 w-5" /> },
    { name: 'Reports', path: '/reports', icon: <FileChartLine className="h-5 w-5" /> },
    { name: 'Settings', path: '/settings', icon: <Settings className="h-5 w-5" /> },
  ];

  // If mobile and not collapsed, don't render sidebar
  if (isMobile && !collapsed) return null;

  return (
    <div 
      className={cn(
        "bg-sidebar fixed inset-y-0 left-0 z-30 flex h-full flex-col border-r shadow-sm transition-all duration-300",
        collapsed ? "w-20" : "w-64",
        isMobile && collapsed ? "animate-slide-in-right" : ""
      )}
    >
      {/* Sidebar Header */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        <div className="flex items-center">
          <ShoppingCart className="h-8 w-8 text-blue-500" />
          {!collapsed && (
            <h1 className="ml-2 text-xl font-bold text-blue-500">ShopHelper</h1>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setCollapsed(false)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 p-2 pt-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              currentPath === item.path 
                ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" 
                : "text-sidebar-foreground",
              collapsed ? "justify-center" : "justify-start",
            )}
          >
            <span className={collapsed ? "" : "mr-3"}>{item.icon}</span>
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>

      {/* User Profile */}
      <div className="border-t p-4">
        <Link
          to="/profile"
          className={cn(
            "flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
            "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            currentPath === "/profile"
              ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" 
              : "text-sidebar-foreground",
            collapsed ? "justify-center" : "justify-start",
          )}
        >
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-sm">
            <User className="h-5 w-5" />
          </div>
          {!collapsed && <span className="ml-3 font-medium">Profile</span>}
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
