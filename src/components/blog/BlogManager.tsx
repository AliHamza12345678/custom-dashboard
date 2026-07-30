import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  Newspaper, 
  Plus, 
  Trash2, 
  Eye, 
  Tag, 
  User, 
  Clock, 
  X, 
  CheckCircle,
  Search
} from 'lucide-react';
import { BlogPost } from '../../types';

export const BlogManager: React.FC = () => {
  const { blogPosts, store, currentUser, hasPermission } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');

  // New Post Form State
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Engineering');
  const [coverImage, setCoverImage] = useState('');
  const [tagsInput, setTagsInput] = useState('Next.js, Tailwind, Web');

  const canManage = hasPermission('blog', 'create');
  const canDelete = hasPermission('blog', 'delete');

  const filteredPosts = blogPosts.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    store.addBlogPost({
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: excerpt || 'Latest article published from OmniCMS Engine.',
      content: content || 'Detailed blog article content goes here...',
      category,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
      status: 'PUBLISHED',
      publishedAt: new Date().toISOString(),
    });

    setIsCreatingPost(false);
    setTitle('');
    setExcerpt('');
    setContent('');
    setCoverImage('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-indigo-600" />
            <span>Blog System & Content Publication</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Write, organize, category-tag, and publish editorial articles for your audience.
          </p>
        </div>

        {canManage && (
          <button
            onClick={() => setIsCreatingPost(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search articles by title or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent border-none outline-none w-full text-xs text-slate-800 dark:text-slate-200"
        />
      </div>

      {/* Create Article Form Modal */}
      {isCreatingPost && (
        <form onSubmit={handleCreatePost} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-indigo-500 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Publish Editorial Article</h3>
            <button type="button" onClick={() => setIsCreatingPost(false)} className="text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Article Title</label>
              <input
                type="text"
                required
                placeholder="Title of article..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Design Systems, Technology"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Cover Image URL</label>
            <input
              type="text"
              placeholder="https://images.unsplash.com/..."
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Short Excerpt</label>
            <textarea
              rows={2}
              placeholder="Brief summary..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Body Content</label>
            <textarea
              rows={4}
              placeholder="Full article text..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setIsCreatingPost(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">
              Publish Post
            </button>
          </div>
        </form>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 bg-slate-100 dark:bg-slate-800">
                <img src={post.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800'} alt={post.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white shadow-md">
                  {post.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">{post.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{post.excerpt}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((t) => (
                    <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/60 mt-2 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <img src={post.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} alt={post.authorName} className="w-6 h-6 rounded-full object-cover" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">{post.authorName}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> {post.views} views
                </span>

                {canDelete && (
                  <button onClick={() => store.deleteBlogPost(post.id)} className="text-slate-400 hover:text-red-600 transition">
                    <Trash2 className="w-4 h-4" />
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
