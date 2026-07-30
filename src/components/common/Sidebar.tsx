import React from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  LayoutDashboard, 
  FileText, 
  ShoppingBag, 
  ShoppingCart, 
  FolderOpen, 
  Newspaper, 
  Users, 
  Palette, 
  Settings, 
  ShieldCheck, 
  ExternalLink
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isPublicPreview: boolean;
  setIsPublicPreview: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isPublicPreview,
  setIsPublicPreview,
}) => {
  const { hasPermission, pages, products, orders, blogPosts } = useCMS();

  const categories = [
    {
      name: 'Core',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
          resource: 'analytics',
          action: 'read',
        },
        {
          id: 'pages',
          label: 'Page Builder',
          icon: FileText,
          resource: 'pages',
          action: 'read',
          badge: pages.length,
        },
        {
          id: 'media',
          label: 'Media Manager',
          icon: FolderOpen,
          resource: 'media',
          action: 'read',
        },
      ],
    },
    {
      name: 'Modules',
      items: [
        {
          id: 'products',
          label: 'E-commerce (Products)',
          icon: ShoppingBag,
          resource: 'products',
          action: 'read',
          badge: products.length,
        },
        {
          id: 'orders',
          label: 'Orders & Invoices',
          icon: ShoppingCart,
          resource: 'orders',
          action: 'read',
          badge: orders.length,
        },
        {
          id: 'blog',
          label: 'Blog Engine',
          icon: Newspaper,
          resource: 'blog',
          action: 'read',
          badge: blogPosts.length,
        },
      ],
    },
    {
      name: 'System',
      items: [
        {
          id: 'rbac',
          label: 'User Management',
          icon: Users,
          resource: 'roles',
          action: 'read',
        },
        {
          id: 'theme',
          label: 'Theme Customizer',
          icon: Palette,
          resource: 'settings',
          action: 'read',
        },
        {
          id: 'settings',
          label: 'System Settings',
          icon: Settings,
          resource: 'settings',
          action: 'read',
        },
      ],
    },
  ];

  return (
    <aside className="w-60 bg-slate-900 text-slate-300 min-h-screen flex flex-col border-r border-slate-800 flex-shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800/60">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 bg-indigo-600 rounded-md flex items-center justify-center font-black text-white italic text-base shadow-sm">
            O
          </div>
          <span className="text-white font-bold text-base tracking-tight">
            OmniCMS <span className="text-[10px] bg-indigo-500/20 text-indigo-400 font-mono px-1.5 py-0.5 rounded ml-1 border border-indigo-500/20">v1.0</span>
          </span>
        </div>
      </div>

      {/* Nav Menu Categories */}
      <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2.5 pb-1">
              {cat.name}
            </div>

            {cat.items.map((item) => {
              const allowed = hasPermission(item.resource as any, item.action as any);
              const Icon = item.icon;
              const isActive = activeTab === item.id && !isPublicPreview;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (allowed) {
                      setIsPublicPreview(false);
                      setActiveTab(item.id);
                    }
                  }}
                  disabled={!allowed}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                      : allowed
                      ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'opacity-40 cursor-not-allowed text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="text-xs">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.badge !== undefined && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? 'bg-indigo-800 text-indigo-100'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {!allowed && (
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-600" title="Permission Required" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Status Footer Box */}
      <div className="p-3 border-t border-slate-800">
        <div className="bg-indigo-900/40 p-3 rounded-lg border border-indigo-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">PostgreSQL Status</p>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
          <div className="text-xs text-slate-300 font-mono flex items-center justify-between">
            <span>Neon_DB: Active</span>
          </div>
          <button
            onClick={() => setIsPublicPreview(true)}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-indigo-600/60 hover:bg-indigo-600 text-white text-[10px] font-bold transition mt-1"
          >
            <span>Preview Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </aside>
  );
};

