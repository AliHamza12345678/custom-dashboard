import React from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  Bell, 
  Search, 
  Moon, 
  Sun, 
  Eye, 
  LayoutDashboard, 
  ShieldCheck
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isPublicPreview: boolean;
  setIsPublicPreview: (preview: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  isPublicPreview,
  setIsPublicPreview,
}) => {
  const { currentUser, roles, theme, store } = useCMS();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    store.switchUserRole(e.target.value);
  };

  const toggleDarkMode = () => {
    store.updateTheme({ darkMode: !theme.darkMode });
  };

  const formatTabTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'System Architecture Dashboard';
      case 'pages': return 'Dynamic Page Builder';
      case 'products': return 'Product Stock & Inventory';
      case 'orders': return 'Orders & Customer Invoices';
      case 'blog': return 'Blog Engine & Publications';
      case 'media': return 'Media Manager Assets';
      case 'rbac': return 'User Access Control & RBAC';
      case 'theme': return 'Theme & Aesthetics Engine';
      case 'settings': return 'Global System Settings';
      default: return 'System Control Center';
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between transition-colors">
      {/* Left Title & Breadcrumb */}
      <div className="flex items-center gap-4">
        <h2 className="text-base font-bold text-slate-800 dark:text-white">
          {formatTabTitle(activeTab)}
        </h2>
        <div className="h-4 w-[1px] bg-slate-300 dark:bg-slate-700 hidden sm:block"></div>
        <span className="text-xs text-slate-500 font-medium hidden sm:inline">
          Home / {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} / Control
        </span>
      </div>

      {/* Right Search, Role Switcher, & Actions */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-2.5 top-2 text-slate-400" />
          <input
            type="text"
            placeholder="Search components & records..."
            className="pl-8 pr-4 py-1.5 bg-slate-100 dark:bg-slate-800 border-none rounded-md text-xs w-64 ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 outline-none transition-all"
          />
        </div>

        {/* Live Site Preview Toggle */}
        <button
          onClick={() => setIsPublicPreview(!isPublicPreview)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
            isPublicPreview
              ? 'bg-amber-500 text-white shadow-sm hover:bg-amber-600'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
          }`}
          title="Toggle Public Site Preview"
        >
          {isPublicPreview ? (
            <>
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Live Storefront</span>
            </>
          )}
        </button>

        {/* Role Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Role:</span>
          <select
            value={currentUser.roleCode}
            onChange={handleRoleChange}
            className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            {roles.map((r) => (
              <option key={r.id} value={r.code} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Toggle Light/Dark Theme"
        >
          {theme.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <button className="relative p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500"></span>
        </button>

        {/* User Profile Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <img
            src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm"
          />
          <div className="hidden sm:block text-right leading-tight">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{currentUser.name}</div>
            <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold">{currentUser.roleCode}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

