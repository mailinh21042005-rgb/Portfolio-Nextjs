'use client';

import { useState } from "react";

type Props = {
  tags: string[];
  active?: string;
  onChange?: (tag: string) => void;
};

export function TagFilter({ tags, active, onChange }: Props) {
  const [selectedTag, setSelectedTag] = useState("");
  const activeTag = active ?? selectedTag;

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {["Tất cả", ...tags].map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => {
            setSelectedTag(tag);
            onChange?.(tag);
          }}
          aria-pressed={tag === activeTag}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            tag === activeTag
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-black/15 bg-white text-black hover:border-blue-400 hover:text-blue-600 dark:border-white/20 dark:bg-black dark:text-white"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}