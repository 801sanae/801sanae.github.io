import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface SearchItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  pubDate: string;
}

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [posts, setPosts] = useState<SearchItem[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    setTimeout(() => inputRef.current?.focus(), 0);
    if (!posts) {
      fetch('/search-index.json')
        .then((res) => res.json())
        .then((data: SearchItem[]) => setPosts(data))
        .catch(() => setPosts([]));
    }
  }, [open, posts]);

  const trimmed = query.trim().toLowerCase();
  const matched =
    trimmed && posts
      ? posts
          .filter(
            (p) =>
              p.title.toLowerCase().includes(trimmed) ||
              p.description.toLowerCase().includes(trimmed) ||
              p.tags.some((t) => t.toLowerCase().includes(trimmed))
          )
          .slice(0, 12)
      : [];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="검색"
        title="검색 (⌘K)"
        className="ml-1 p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
          />
        </svg>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-slate-900/50 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="포스트 검색"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                  />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="제목, 태그, 내용으로 검색..."
                  autoComplete="off"
                  className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-base"
                />
                <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 rounded">
                  ESC
                </kbd>
              </div>
              <ul className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
                {!trimmed ? (
                  <li className="px-3 py-6 text-center text-sm text-slate-400">검색어를 입력하세요.</li>
                ) : matched.length === 0 ? (
                  <li className="px-3 py-6 text-center text-sm text-slate-400">검색 결과가 없습니다.</li>
                ) : (
                  matched.map((p) => (
                    <li key={p.id}>
                      <a
                        href={`/posts/${p.id}/`}
                        onClick={() => setOpen(false)}
                        className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="font-medium text-slate-900 dark:text-white text-sm">{p.title}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                          <span>{p.pubDate}</span>
                          {p.tags.length > 0 && (
                            <span>· {p.tags.map((t) => `#${t}`).join(' ')}</span>
                          )}
                        </div>
                      </a>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
