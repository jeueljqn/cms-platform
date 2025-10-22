import React, { useEffect, useState } from 'react';

interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
  replies?: Comment[];
}

export default function Comments({ articleId, apiUrl }: { articleId: string; apiUrl?: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!articleId) return;
    fetch(`${apiUrl}/api/comments?articleId=${articleId}`).then(r => r.json()).then(setComments).catch(()=>{});
  }, [articleId, apiUrl]);

  const submit = async () => {
    if (!text.trim()) return;
    const temp = { id: `temp-${Date.now()}`, text, author: 'You', createdAt: new Date().toISOString() };
    setComments(prev => [temp, ...prev]);
    setText('');
    setLoading(true);
    try {
      const res = await fetch(`${apiUrl}/api/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleId, text })
      });
      const saved = await res.json();
      // replace temp with saved
      setComments(prev => prev.map(c => c.id === temp.id ? saved : c));
    } catch (e) {
      // roll back
      setComments(prev => prev.filter(c => c.id !== temp.id));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2">Comments</h3>
      <div className="space-y-2">
        <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Write a comment..." />
        <div className="flex gap-2">
          <button onClick={submit} className="bg-indigo-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Posting...' : 'Post'}</button>
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {comments.map(c => (
          <li key={c.id} className="border rounded p-3 bg-white">
            <div className="text-sm text-gray-600">{c.author} • {new Date(c.createdAt).toLocaleString()}</div>
            <div className="mt-1">{c.text}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
