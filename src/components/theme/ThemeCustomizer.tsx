import React from 'react';
import { useCMS } from '../../hooks/useCMS';
import { Palette, Layout, Sparkles, Check, RefreshCw } from 'lucide-react';

export const ThemeCustomizer: React.FC = () => {
  const { theme, store } = useCMS();

  const colorPresets = [
    { name: 'Indigo Spark', primary: '#4f46e5', secondary: '#0ea5e9' },
    { name: 'Emerald Forest', primary: '#059669', secondary: '#10b981' },
    { name: 'Royal Violet', primary: '#7c3aed', secondary: '#ec4899' },
    { name: 'Crimson Power', primary: '#dc2626', secondary: '#f97316' },
    { name: 'Midnight Dark', primary: '#2563eb', secondary: '#64748b' },
  ];

  const fonts = [
    { label: 'Inter (Modern Sans)', value: 'Inter, system-ui, sans-serif' },
    { label: 'Plus Jakarta Sans (Clean tech)', value: "'Plus Jakarta Sans', sans-serif" },
    { label: 'Playfair Display (Editorial)', value: "'Playfair Display', serif" },
    { label: 'Space Grotesk (Futuristic)', value: "'Space Grotesk', sans-serif" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="w-6 h-6 text-indigo-600" />
            <span>Dynamic Theme Customizer</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Customize primary brand palette, headers, footers, typography, and site aesthetic in real time.
          </p>
        </div>

        <button
          onClick={() => store.resetToDefaults()}
          className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Theme Defaults</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Options Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Color Palettes Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Brand Color Palette</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() =>
                    store.updateTheme({
                      primaryColor: preset.primary,
                      secondaryColor: preset.secondary,
                    })
                  }
                  className={`p-3 rounded-xl border text-left transition ${
                    theme.primaryColor === preset.primary
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: preset.primary }} />
                    <span className="w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: preset.secondary }} />
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{preset.name}</div>
                </button>
              ))}
            </div>

            {/* Custom Color Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Primary Brand Hex Code
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={theme.primaryColor}
                    onChange={(e) => store.updateTheme({ primaryColor: e.target.value })}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 dark:border-slate-700"
                  />
                  <input
                    type="text"
                    value={theme.primaryColor}
                    onChange={(e) => store.updateTheme({ primaryColor: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Secondary Accent Hex Code
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={theme.secondaryColor}
                    onChange={(e) => store.updateTheme({ secondaryColor: e.target.value })}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 dark:border-slate-700"
                  />
                  <input
                    type="text"
                    value={theme.secondaryColor}
                    onChange={(e) => store.updateTheme({ secondaryColor: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Typography & Layout Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Typography & Header / Footer Layouts</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Primary Font Family</label>
                <select
                  value={theme.fontFamily}
                  onChange={(e) => store.updateTheme({ fontFamily: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                >
                  {fonts.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Header Style</label>
                <select
                  value={theme.headerLayout}
                  onChange={(e) => store.updateTheme({ headerLayout: e.target.value as any })}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                >
                  <option value="standard">Standard Navigation Bar</option>
                  <option value="centered">Centered Brand Logo</option>
                  <option value="minimal">Minimalist Floating Header</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Visual Card Preview */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Live Preview Card</h3>

            {/* Sample Component Rendering */}
            <div className="rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-4 bg-slate-50 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Header Preview</span>
                <span className="text-[10px] px-2 py-0.5 rounded text-white" style={{ backgroundColor: theme.primaryColor }}>
                  {theme.headerLayout}
                </span>
              </div>

              <div className="p-4 rounded-xl text-white shadow-md space-y-2" style={{ backgroundColor: theme.primaryColor }}>
                <div className="text-base font-extrabold">Brand Banner Title</div>
                <div className="text-xs opacity-90">Sample hero block using custom primary palette.</div>
                <button
                  className="mt-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-900 shadow-sm"
                  style={{ color: theme.primaryColor }}
                >
                  Primary CTA Button
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Accent Tag</span>
                <span className="font-bold px-2.5 py-1 rounded-full text-white text-[10px]" style={{ backgroundColor: theme.secondaryColor }}>
                  Secondary Accent
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-slate-400">
            Changes apply to public store front instantly.
          </div>
        </div>
      </div>
    </div>
  );
};
