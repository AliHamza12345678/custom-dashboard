import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  FolderOpen, 
  Upload, 
  Search, 
  Trash2, 
  Folder, 
  FileText, 
  Image as ImageIcon, 
  Copy, 
  Check,
  Plus
} from 'lucide-react';

export const MediaManager: React.FC = () => {
  const { mediaItems, store, hasPermission } = useCMS();
  const [selectedFolder, setSelectedFolder] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [folder, setFolder] = useState('Products');

  const folders = Array.from(new Set(mediaItems.map((m) => m.folder)));

  const filteredMedia = mediaItems.filter((m) => {
    const matchesFolder = selectedFolder === 'ALL' || m.folder === selectedFolder;
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const canDelete = hasPermission('media', 'delete');

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !url) return;

    store.addMediaItem({
      name,
      url,
      type: 'image',
      size: '1.2 MB',
      folder,
    });

    setIsUploading(false);
    setName('');
    setUrl('');
  };

  const copyLink = (id: string, fileUrl: string) => {
    navigator.clipboard.writeText(fileUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-indigo-600" />
            <span>Digital Media Assets Library</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Upload, compress, search, and organize media files for CMS pages, blogs, and product galleries.
          </p>
        </div>

        <button
          onClick={() => setIsUploading(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Media Asset</span>
        </button>
      </div>

      {/* Upload Modal Form */}
      {isUploading && (
        <form onSubmit={handleUpload} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-indigo-500 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Upload Asset to Cloud</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Name</label>
              <input
                type="text"
                required
                placeholder="banner-summer-2026.png"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Image URL</label>
              <input
                type="text"
                required
                placeholder="https://images.unsplash.com/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Target Folder</label>
              <input
                type="text"
                required
                placeholder="Folder Name"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsUploading(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">
              Upload Now
            </button>
          </div>
        </form>
      )}

      {/* Filter and Folder Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2 text-xs w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search media items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none w-full text-slate-800 dark:text-slate-200"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <button
            onClick={() => setSelectedFolder('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              selectedFolder === 'ALL'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Folder className="w-3.5 h-3.5" /> All Assets
          </button>
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFolder(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                selectedFolder === f
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Folder className="w-3.5 h-3.5" /> {f}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredMedia.map((m) => (
          <div
            key={m.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between group"
          >
            <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              {m.type === 'image' ? (
                <img src={m.url} alt={m.name} className="w-full h-full object-cover" />
              ) : (
                <FileText className="w-10 h-10 text-slate-400" />
              )}
              <span className="absolute top-2 left-2 text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900/80 text-white">
                {m.size}
              </span>
            </div>

            <div className="p-3 space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={m.name}>
                {m.name}
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => copyLink(m.id, m.url)}
                  className="text-[10px] font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-500"
                >
                  {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === m.id ? 'Copied' : 'Copy URL'}</span>
                </button>

                {canDelete && (
                  <button
                    onClick={() => store.deleteMediaItem(m.id)}
                    className="text-slate-400 hover:text-red-600 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
