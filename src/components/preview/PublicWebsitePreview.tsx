import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  Sparkles, 
  ShoppingBag, 
  Newspaper, 
  ArrowRight, 
  Star, 
  Check, 
  ChevronRight, 
  Layers, 
  Globe,
  LayoutDashboard
} from 'lucide-react';

interface PublicWebsitePreviewProps {
  setIsPublicPreview: (val: boolean) => void;
}

export const PublicWebsitePreview: React.FC<PublicWebsitePreviewProps> = ({ setIsPublicPreview }) => {
  const { pages, products, blogPosts, theme, settings } = useCMS();
  const [activeSlug, setActiveSlug] = useState<string>('home');
  const [cartCount, setCartCount] = useState(0);

  const publishedPages = pages.filter((p) => p.status === 'PUBLISHED');
  const activePage = publishedPages.find((p) => p.slug === activeSlug) || publishedPages[0] || pages[0];

  return (
    <div
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors"
      style={{ fontFamily: theme.fontFamily }}
    >
      {/* Admin Floating Banner Bar */}
      <div className="bg-slate-900 text-slate-300 px-4 py-2 text-xs flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-white">Live Customer Storefront Mode</span>
          <span className="text-slate-500">| Theme: {theme.primaryColor}</span>
        </div>

        <button
          onClick={() => setIsPublicPreview(false)}
          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Return to Admin Dashboard</span>
        </button>
      </div>

      {/* Website Dynamic Header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-xl text-white shadow-md"
              style={{ backgroundColor: theme.primaryColor }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight">{settings.siteName}</span>
              <div className="text-[10px] text-slate-400">Powered by OmniCMS</div>
            </div>
          </div>

          {/* Dynamic Navigation Links from CMS Pages */}
          <nav className="hidden md:flex items-center gap-6">
            {publishedPages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActiveSlug(page.slug)}
                className={`text-xs font-bold transition ${
                  activeSlug === page.slug
                    ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 pb-1'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {page.title}
              </button>
            ))}
          </nav>

          {/* Cart Icon */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Dynamic Page Render */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-12">
        {/* Render Page Builder Blocks */}
        {activePage && activePage.blocks ? (
          activePage.blocks.map((block) => (
            <div key={block.id} className="space-y-4">
              {block.type === 'hero' && (
                <div
                  className="rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%)`,
                  }}
                >
                  <div className="max-w-2xl space-y-4">
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                      {block.title}
                    </h1>
                    <p className="text-sm sm:text-base opacity-90 leading-relaxed">{block.subtitle}</p>
                    <div className="pt-2">
                      <button
                        onClick={() => setCartCount(cartCount + 1)}
                        className="px-6 py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-xs shadow-lg hover:shadow-xl transition"
                      >
                        Explore Catalog Store
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {block.type === 'features' && (
                <div className="py-6 space-y-6">
                  <div className="text-center max-w-xl mx-auto space-y-2">
                    <h2 className="text-2xl font-extrabold">{block.title}</h2>
                    <p className="text-xs text-slate-500">{block.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-sm hover:shadow-md transition"
                      >
                        <img src={p.images[0]} alt={p.name} className="w-full h-40 object-cover rounded-xl" />
                        <h3 className="text-sm font-bold truncate">{p.name}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2">{p.description}</p>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                          <span className="text-sm font-extrabold">${p.price.toFixed(2)}</span>
                          <button
                            onClick={() => setCartCount(cartCount + 1)}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {block.type === 'cta' && (
                <div className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
                  <h2 className="text-2xl font-bold">{block.title}</h2>
                  <p className="text-xs text-slate-300 max-w-lg mx-auto">{block.subtitle}</p>
                  <button className="px-6 py-2.5 rounded-xl bg-indigo-600 font-bold text-xs shadow-md">
                    Subscribe to Newsletter
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs">No active page blocks configured.</div>
        )}

        {/* Featured Editorial Section */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Editorial Insights</h2>
              <p className="text-xs text-slate-500">Latest articles published from the Blog Module</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-sm"
              >
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{post.category}</div>
                <h3 className="text-base font-extrabold leading-snug">{post.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{post.excerpt}</p>
                <div className="text-[11px] text-slate-400 font-medium">By {post.authorName} • {post.views} Views</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Website Dynamic Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-white text-sm mb-1">{settings.siteName}</div>
            <p className="text-[11px] text-slate-500">{settings.siteDescription}</p>
          </div>

          <div className="text-right text-[11px] text-slate-500">
            © 2026 {settings.siteName}. All rights reserved. Configured with OmniCMS.
          </div>
        </div>
      </footer>
    </div>
  );
};
