
'use client';

type Props = {
  tags: string[];
  active: string;
  onChange: (tag: string) => void;
};

export function TagFilter({ tags, active, onChange }: Props) {
  const allTags = ['Tất cả', ...tags];

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {allTags.map((tag) => {
        const isActive = tag === active;

        return (
          <button
            key={tag}
            type="button"
            onClick={() => onChange(tag)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-black/15 bg-white text-black hover:border-blue-400 hover:text-blue-600 dark:border-white/20 dark:bg-black dark:text-white'
            }`}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
