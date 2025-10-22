import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

interface TipTapEditorProps {
  apiUrl: string;
  initialContent?: string;
  articleId?: string | null;
  onSaved?: (article: any) => void;
}

export default function TipTapEditor({
  apiUrl,
  initialContent = '',
  articleId = null,
  onSaved,
}: TipTapEditorProps) {
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    immediatelyRender: false,
  });

  // generate slug automatically when title changes
  useEffect(() => {
    const newSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
    setSlug(newSlug);
  }, [title]);

  const handleSave = async () => {
    if (!editor) return;
    const html = editor.getHTML();
    if (!html || html === '<p></p>') {
      alert('Content cannot be empty.');
      return;
    }

    const token = localStorage.getItem('accessToken');
    if (!token) {
      alert('You must be logged in to save.');
      return;
    }

    const body = {
      title,
      content: html,
      slug,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    setStatus('saving');

    try {
      const res = await fetch(`${apiUrl}/api/content${articleId ? '/' + articleId : ''}`, {
        method: articleId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus('saved');
        onSaved?.(data);
        alert('Article saved successfully!');
      } else {
        console.error('Error:', data);
        setStatus('error');
        alert(data.error || 'Failed to save article.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      alert('Save failed. Check console for details.');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-md space-y-4">
      <h2 className="text-xl font-semibold text-indigo-600">Create / Edit Article</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full border px-3 py-2 rounded"
      />

      <input
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Tags (comma-separated)"
        className="w-full border px-3 py-2 rounded"
      />

      <input
        value={slug}
        readOnly
        placeholder="Slug will be auto-generated"
        className="w-full border px-3 py-2 rounded bg-gray-50"
      />

      <div className="border p-3 rounded min-h-[200px] prose">
        {editor ? <EditorContent editor={editor} /> : <p>Loading editor...</p>}
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          {articleId ? 'Update Article' : 'Save Article'}
        </button>
        <span
          className={`text-sm ${
            status === 'saved'
              ? 'text-green-600'
              : status === 'error'
              ? 'text-red-600'
              : 'text-gray-500'
          }`}
        >
          {status === 'saving'
            ? 'Saving...'
            : status === 'saved'
            ? 'Saved!'
            : status === 'error'
            ? 'Error saving'
            : 'Idle'}
        </span>
      </div>
    </div>
  );
}
