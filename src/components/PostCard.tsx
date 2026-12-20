interface Props {
  id: string;
  title: string;
  description?: string;
  subtitle?: string;
  pubDate: Date;
  tags: string[];
}

export default function PostCard({ id, title, description, subtitle, pubDate, tags }: Props) {
  const formattedDate = pubDate.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="group py-6 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0">
      <a href={`/posts/${id}/`} className="block">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
          <time dateTime={pubDate.toISOString()}>{formattedDate}</time>
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
          {title}
        </h2>
        {(description || subtitle) && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {description || subtitle}
          </p>
        )}
      </a>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <a
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}/`}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-sky-100 hover:text-sky-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-sky-900/50 dark:hover:text-sky-300 transition-colors"
            >
              #{tag}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
