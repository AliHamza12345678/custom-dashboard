import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Globe, 
  Edit3, 
  Check, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  Layers, 
  Search,
  Sparkles
} from 'lucide-react';
import { Page, PageBlock, BlockType, PageStatus } from '../../types';

export const PageBuilder: React.FC = () => {
  const { pages, store, hasPermission } = useCMS();
  const [selectedPage, setSelectedPage] = useState<Page | null>(pages[0] || null);

  // New Page Form State
  const [isCreatingPage, setIsCreatingPage] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');

  // Editing Block State
  const [isAddingBlock, setIsAddingBlock] = useState(false);
  const [blockType, setBlockType] = useState<BlockType>('hero');
  const [blockTitle, setBlockTitle] = useState('');
  const [blockSubtitle, setBlockSubtitle] = useState('');
  const [blockContent, setBlockContent] = useState('');

  const canEdit = hasPermission('pages', 'update');
  const canDelete = hasPermission('pages', 'delete');

  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const created = store.addPage({
      title: newTitle,
      slug: newSlug || newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      status: 'DRAFT',
      blocks: [
        {
          id: `b-${Date.now()}`,
          type: 'hero',
          title: `Welcome to ${newTitle}`,
          subtitle: 'Custom block section created with OmniCMS Page Engine.',
          order: 1,
        },
      ],
      seoTitle: newTitle,
      metaDescription: `Discover content on ${newTitle}`,
      authorId: 'u-1',
    });

    setSelectedPage(created);
    setIsCreatingPage(false);
    setNewTitle('');
    setNewSlug('');
  };

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPage || !blockTitle) return;

    const newBlock: PageBlock = {
      id: `block-${Date.now()}`,
      type: blockType,
      title: blockTitle,
      subtitle: blockSubtitle,
      content: blockContent,
      order: selectedPage.blocks.length + 1,
    };

    const updatedBlocks = [...selectedPage.blocks, newBlock];
    store.updatePage(selectedPage.id, { blocks: updatedBlocks });

    setSelectedPage({ ...selectedPage, blocks: updatedBlocks });
    setIsAddingBlock(false);
    setBlockTitle('');
    setBlockSubtitle('');
    setBlockContent('');
  };

  const handleDeleteBlock = (blockId: string) => {
    if (!selectedPage) return;
    const updatedBlocks = selectedPage.blocks.filter((b) => b.id !== blockId);
    store.updatePage(selectedPage.id, { blocks: updatedBlocks });
    setSelectedPage({ ...selectedPage, blocks: updatedBlocks });
  };

  const handleMoveBlock = (index: number, direction: 'up' | 'down') => {
    if (!selectedPage) return;
    const blocks = [...selectedPage.blocks];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;

    const temp = blocks[index];
    blocks[index] = blocks[targetIdx];
    blocks[targetIdx] = temp;

    const reordered = blocks.map((b, i) => ({ ...b, order: i + 1 }));
    store.updatePage(selectedPage.id, { blocks: reordered });
    setSelectedPage({ ...selectedPage, blocks: reordered });
  };

  const handleTogglePublish = () => {
    if (!selectedPage) return;
    const newStatus: PageStatus = selectedPage.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    store.updatePage(selectedPage.id, { status: newStatus });
    setSelectedPage({ ...selectedPage, status: newStatus });
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-600" />
            <span>Dynamic Website & Page Builder</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Build custom web pages using modular content blocks, manage SEO attributes, and schedule page releases.
          </p>
        </div>

        {canEdit && (
          <button
            onClick={() => setIsCreatingPage(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Page</span>
          </button>
        )}
      </div>

      {/* Main Builder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Page List Column */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">Pages Directory ({pages.length})</div>

          <div className="space-y-1.5">
            {pages.map((page) => {
              const isSelected = selectedPage?.id === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => setSelectedPage(page)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-200 font-bold'
                      : 'border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate">{page.title}</span>
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        page.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                      }`}
                    >
                      {page.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">/{page.slug}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center/Right Active Page Canvas */}
        <div className="lg:col-span-3 space-y-6">
          {selectedPage ? (
            <div className="space-y-6">
              {/* Page Control Bar */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">{selectedPage.title}</h3>
                    <span className="text-xs font-mono text-slate-400">/{selectedPage.slug}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedPage.blocks.length} Block(s) • Last modified {new Date(selectedPage.updatedAt).toLocaleTimeString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTogglePublish}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedPage.status === 'PUBLISHED'
                        ? 'bg-amber-500 hover:bg-amber-600 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    {selectedPage.status === 'PUBLISHED' ? 'Unpublish to Draft' : 'Publish Page Live'}
                  </button>

                  <button
                    onClick={() => setIsAddingBlock(true)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <Plus className="w-4 h-4" /> Add Block
                  </button>

                  {canDelete && (
                    <button
                      onClick={() => {
                        store.deletePage(selectedPage.id);
                        setSelectedPage(pages.find((p) => p.id !== selectedPage.id) || null);
                      }}
                      className="p-2 text-slate-400 hover:text-red-600 transition"
                      title="Delete Page"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Add Block Form */}
              {isAddingBlock && (
                <form onSubmit={handleAddBlock} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-2 border-indigo-500 shadow-lg space-y-4">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Add Block Section</h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Block Type</label>
                      <select
                        value={blockType}
                        onChange={(e) => setBlockType(e.target.value as BlockType)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                      >
                        <option value="hero">Hero Title Banner</option>
                        <option value="features">Feature Highlights</option>
                        <option value="text">Rich Content Text</option>
                        <option value="cta">Call to Action (CTA)</option>
                        <option value="testimonials">Customer Reviews</option>
                        <option value="faq">FAQ Accordion</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Block Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Why Choose Us"
                        value={blockTitle}
                        onChange={(e) => setBlockTitle(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Subtitle / Tagline</label>
                      <input
                        type="text"
                        placeholder="Optional subtitle..."
                        value={blockSubtitle}
                        onChange={(e) => setBlockSubtitle(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Detailed Content</label>
                    <textarea
                      rows={2}
                      placeholder="Enter body text or description..."
                      value={blockContent}
                      onChange={(e) => setBlockContent(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingBlock(false)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-500"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-sm"
                    >
                      Append Block
                    </button>
                  </div>
                </form>
              )}

              {/* Block List Canvas */}
              <div className="space-y-4">
                {selectedPage.blocks.map((block, index) => (
                  <div
                    key={block.id}
                    className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative group"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 uppercase">
                          {block.type} BLOCK
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{block.title || 'Untitled Block'}</h4>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleMoveBlock(index, 'up')}
                          disabled={index === 0}
                          className="p-1 rounded text-slate-400 hover:text-slate-600 disabled:opacity-30"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleMoveBlock(index, 'down')}
                          disabled={index === selectedPage.blocks.length - 1}
                          className="p-1 rounded text-slate-400 hover:text-slate-600 disabled:opacity-30"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBlock(block.id)}
                          className="p-1 rounded text-slate-400 hover:text-red-600 transition ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {block.subtitle && <p className="text-xs font-semibold text-slate-500 mb-1">{block.subtitle}</p>}
                    {block.content && <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{block.content}</p>}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 p-12 rounded-2xl border border-slate-200 dark:border-slate-800 text-center text-slate-400">
              Select or create a page to begin editing content blocks.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
