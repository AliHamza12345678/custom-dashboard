/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useCMS } from './hooks/useCMS';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { AnalyticsDashboard } from './components/dashboard/AnalyticsDashboard';
import { RoleManager } from './components/rbac/RoleManager';
import { ThemeCustomizer } from './components/theme/ThemeCustomizer';
import { PageBuilder } from './components/pages/PageBuilder';
import { ProductManager } from './components/products/ProductManager';
import { OrderManager } from './components/orders/OrderManager';
import { MediaManager } from './components/media/MediaManager';
import { BlogManager } from './components/blog/BlogManager';
import { SettingsManager } from './components/settings/SettingsManager';
import { PublicWebsitePreview } from './components/preview/PublicWebsitePreview';

export default function App() {
  const { theme } = useCMS();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isPublicPreview, setIsPublicPreview] = useState<boolean>(false);

  if (isPublicPreview) {
    return <PublicWebsitePreview setIsPublicPreview={setIsPublicPreview} />;
  }

  return (
    <div className={`flex min-h-screen ${theme.darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans antialiased overflow-hidden`}>
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isPublicPreview={isPublicPreview}
        setIsPublicPreview={setIsPublicPreview}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header Bar */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isPublicPreview={isPublicPreview}
          setIsPublicPreview={setIsPublicPreview}
        />

        {/* Dynamic Tab Body */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeTab === 'dashboard' && <AnalyticsDashboard setActiveTab={setActiveTab} />}
            {activeTab === 'pages' && <PageBuilder />}
            {activeTab === 'products' && <ProductManager />}
            {activeTab === 'orders' && <OrderManager />}
            {activeTab === 'blog' && <BlogManager />}
            {activeTab === 'media' && <MediaManager />}
            {activeTab === 'rbac' && <RoleManager />}
            {activeTab === 'theme' && <ThemeCustomizer />}
            {activeTab === 'settings' && <SettingsManager />}
          </div>
        </main>

        {/* System Footer Bar */}
        <footer className="h-10 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between text-[10px] font-medium text-slate-500 uppercase tracking-wide flex-shrink-0">
          <div>
            Environment: <span className="text-emerald-600 dark:text-emerald-400 font-bold">Production</span>
          </div>
          <div className="flex gap-6">
            <span>v1.0.4-build-2026</span>
            <span>System Load: 12%</span>
            <span className="text-slate-400 dark:text-slate-500">Neon Region: us-east-1</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

