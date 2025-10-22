import React from 'react';
// This file keeps the simple textarea-based editor for users who don't install Tiptap
// For a richer editor, use TipTapEditor.tsx (requires @tiptap/react and @tiptap/starter-kit)
export default function Editor({ apiUrl }: { apiUrl: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500">If you want a full rich-text editor, install <code>@tiptap/react</code> and <code>@tiptap/starter-kit</code>, then use <code>TipTapEditor</code> island instead.</p>
      {/* fallback simple editor component could be here */}
    </div>
  );
}
