import React from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  FileText, 
  Plus, 
  ArrowUpRight, 
  Package, 
  Clock,
  Sparkles,
  Download,
  Server
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';

interface AnalyticsDashboardProps {
  setActiveTab: (tab: string) => void;
}

const SALES_GRAPH_DATA = [
  { month: 'Jan', revenue: 14200, orders: 120, visitors: 4500 },
  { month: 'Feb', revenue: 19800, orders: 165, visitors: 5800 },
  { month: 'Mar', revenue: 17500, orders: 140, visitors: 5200 },
  { month: 'Apr', revenue: 24600, orders: 210, visitors: 7100 },
  { month: 'May', revenue: 28900, orders: 250, visitors: 8400 },
  { month: 'Jun', revenue: 34200, orders: 290, visitors: 9800 },
  { month: 'Jul', revenue: 42100, orders: 360, visitors: 12400 },
];

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ setActiveTab }) => {
  const { orders, products, pages, blogPosts, currentUser, theme, store } = useCMS();

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  const pipelineItems = [
    { title: 'Landing Page / Q4 Campaign', author: 'Sarah Connor', type: 'Dynamic Page', status: 'Published', time: '2m ago' },
    { title: 'Product Launch / Wireless Pro', author: 'Admin', type: 'Product', status: 'Draft', time: '1h ago' },
    { title: 'Case Study: Future Tech Stack', author: 'Dave Bowman', type: 'Blog Post', status: 'Published', time: '5h ago' },
    { title: 'Technical Architecture Spec', author: 'System', type: 'Media / PDF', status: 'Archived', time: '2d ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards Grid (High Density archetype style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
                ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              +12.4%
            </span>
          </div>
          <div className="mt-4 h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-[65%]"></div>
          </div>
        </div>

        {/* Active Users */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Active Users</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">1,482</h3>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Active Now
            </span>
          </div>
          <div className="mt-4 flex items-end gap-1 h-4">
            <div className="h-2 w-1 bg-indigo-200 dark:bg-indigo-900"></div>
            <div className="h-3 w-1 bg-indigo-300 dark:bg-indigo-800"></div>
            <div className="h-2 w-1 bg-indigo-200 dark:bg-indigo-900"></div>
            <div className="h-4 w-1 bg-indigo-500"></div>
            <div className="h-3 w-1 bg-indigo-300 dark:bg-indigo-800"></div>
            <div className="h-4 w-1 bg-indigo-600"></div>
            <div className="h-2 w-1 bg-indigo-200 dark:bg-indigo-900"></div>
            <div className="h-3.5 w-1 bg-indigo-400"></div>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pending Orders</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">{orders.length}</h3>
            </div>
            <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Needs Action
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-4">
            Average processing time: <span className="text-slate-600 dark:text-slate-300 font-bold">1.2h</span>
          </p>
        </div>

        {/* Server Health */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Server Health</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">99.98%</h3>
            </div>
            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Optimal
            </span>
          </div>
          <div className="mt-4 text-[10px] font-mono text-slate-500 truncate">
            PostgreSQL v15.0 Active (Neon)
          </div>
        </div>
      </div>

      {/* Main Grid: Revenue Performance + Personalization mini panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Revenue Performance Graph (3 cols) */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">System Revenue Performance</h3>
              <p className="text-xs text-slate-500">Real-time analytical metrics feed</p>
            </div>
            <span className="px-2.5 py-1 text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
              2026 Live YTD
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_GRAPH_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.5rem',
                    color: '#fff',
                    fontSize: '11px',
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Theme Customizer Mini-Panel & Quick Tasks (1 col) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Theme Personalization</h4>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1.5">Brand Primary</label>
                <div className="flex gap-2">
                  {['#4f46e5', '#f43f5e', '#10b981', '#0f172a', '#f59e0b'].map((hex) => (
                    <button
                      key={hex}
                      onClick={() => store.updateTheme({ primaryColor: hex })}
                      className={`h-6 w-6 rounded transition ${
                        theme.primaryColor === hex ? 'ring-2 ring-indigo-400 ring-offset-2' : ''
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1.5">Radius Mode</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['none', 'md', 'full'].map((r) => (
                    <button
                      key={r}
                      onClick={() => store.updateTheme({ borderRadius: r })}
                      className={`text-[10px] border py-1 rounded capitalize font-medium ${
                        theme.borderRadius === r
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300 font-bold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setActiveTab('theme')}
                className="w-full py-2 bg-slate-900 text-white dark:bg-indigo-600 dark:hover:bg-indigo-500 rounded-md text-xs font-bold shadow-sm transition"
              >
                Full Customizer Engine
              </button>
            </div>
          </div>

          {/* Quick Tasks Card */}
          <div className="bg-indigo-600 p-4 rounded-xl shadow-md text-white">
            <h4 className="text-sm font-bold mb-1">Project Status</h4>
            <p className="text-xs text-indigo-100 mb-3 leading-relaxed">
              All API endpoints operational via Prisma Service Layer.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                <div className="h-5 w-5 rounded-full border-2 border-indigo-600 bg-slate-200"></div>
                <div className="h-5 w-5 rounded-full border-2 border-indigo-600 bg-slate-300"></div>
                <div className="h-5 w-5 rounded-full border-2 border-indigo-600 bg-slate-400"></div>
              </div>
              <span className="text-[10px] font-bold text-indigo-50">+8 Devs Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Content Pipeline Table Section */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h4 className="text-sm font-bold text-slate-800 dark:text-white">Recent Content Pipeline</h4>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-[10px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded flex items-center gap-1">
              <Download className="w-3 h-3" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => setActiveTab('pages')}
              className="px-3 py-1.5 text-[10px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded shadow-sm flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Create New Page</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Content Title</th>
                <th class="px-4 py-3">Author</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {pipelineItems.map((item, idx) => (
                <tr
                  key={idx}
                  className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition cursor-pointer"
                >
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{item.author}</td>
                  <td className="px-4 py-3 text-slate-500">{item.type}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        item.status === 'Published'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                          : item.status === 'Draft'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{item.time}</td>
                  <td className="px-4 py-3 text-right text-indigo-600 dark:text-indigo-400 font-bold">
                    Edit
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

