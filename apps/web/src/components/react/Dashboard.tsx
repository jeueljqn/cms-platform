import React, { useEffect, useState } from 'react';
import { can } from '../../types/permissions';
import { AuthProvider, useAuth } from '../../context/AuthContext';

export default function Dashboard({ apiUrl }: { apiUrl: string }) {
  const [user, setUser] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    if (!user) {
      const cachedUser = localStorage.getItem('user');
      setUser(JSON.parse(cachedUser!));
    };
    console.log(`user: ${user}`)
    fetch(`${apiUrl}/api/content`)
      .then(res => res.json())
      .then(setArticles)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return <p className="text-red-600">You must log in to view the dashboard.</p>;
  }

  if (!can(user.role.toLowerCase(), 'content:read')) {
    return <p className="text-gray-500">You don’t have permission to view this content.</p>;
  }

  return (
    <AuthProvider>
      <div className="space-y-4">
      <h2 className="text-2xl font-bold">Welcome, {user.id}</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-3">
          {articles.map(a => (
            <li key={a.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-indigo-600">{a.title}</h3>
                <p className="text-gray-600 text-sm">{a.author?.email}</p>
              </div>
              <div className="flex gap-2">
                {can(user.role.toLowerCase(), 'content:edit', user.id === a.authorId) && (
                  <button onClick={()=> window.location.href=`/dashboard?edit=${a.id}`} className="text-green-600 text-sm">Edit</button>
                )}
                {can(user.role.toLowerCase(), 'content:delete') && (
                  <button className="text-red-600 text-sm">Delete</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
    </AuthProvider>
  );
}
