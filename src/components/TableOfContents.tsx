import { useEffect, useState } from 'react';

interface Heading {
  depth: number;
  slug: string;
  text: string;
}

interface Props {
  headings: Heading[];
}

export default function TableOfContents({ headings }: Props) {
  const toc = headings.filter((h) => h.depth >= 2 && h.depth <= 3);
  const [activeSlug, setActiveSlug] = useState<string>('');

  useEffect(() => {
    if (toc.length === 0) return;

    const elements = toc
      .map((h) => document.getElementById(h.slug))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -70% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (toc.length === 0) return null;

  return (
    <aside className="hidden lg:block w-60 shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pl-4 border-l border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          목차
        </p>
        <ul className="space-y-2 text-sm">
          {toc.map((heading) => {
            const isActive = activeSlug === heading.slug;
            return (
              <li key={heading.slug} className={heading.depth === 3 ? 'pl-3' : ''}>
                <a
                  href={`#${heading.slug}`}
                  className={`block transition-colors leading-snug ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400 font-medium'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
