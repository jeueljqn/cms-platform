import React, { useEffect, useState } from 'react';

export default function ArticleViewer({ apiUrl, slug }: { apiUrl: string; slug: string }) {
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`${apiUrl}/api/content?slug=${slug}`);
      const data = await res.json();
      setArticle(data[0]);
    })();
  }, [slug]);

  if (!article) return <div>Loading article...</div>;

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
      <p className="text-sm text-gray-600 mb-6">
        By {article.author?.name || article.author?.email || "Anonymous"}
      </p>
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </article>
  );
}
