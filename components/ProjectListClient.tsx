'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import ProjectCard from '@/components/ProjectCard';
import { TagFilter } from '@/components/TagFilter';
import type { Project } from '@/lib/projects';

type Props = {
  projects: Project[];
};

export default function ProjectListClient({ projects }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');

  const tags = useMemo(
    () =>
      Array.from(
        new Set(projects.flatMap((project) => project.tags))
      ),
    [projects]
  );

  // Đọc ?tag=... từ URL; nếu không có hoặc tag không hợp lệ thì về 'Tất cả'
  const activeTag = useMemo(() => {
    const tagParam = searchParams.get('tag');
    if (!tagParam) return 'Tất cả';

    const matchedTag = tags.find(
      (tag) => tag.toLowerCase() === tagParam.toLowerCase()
    );
    return matchedTag ?? 'Tất cả';
  }, [searchParams, tags]);

  // Cập nhật URL mỗi khi bấm chọn tag ở TagFilter
  const handleTagChange = (nextTag: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextTag === 'Tất cả') {
      params.delete('tag');
    } else {
      params.set('tag', nextTag);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const visibleProjects = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesTag =
        activeTag === 'Tất cả' ||
        project.tags.includes(activeTag);

      const matchesSearch =
        project.title.toLowerCase().includes(keyword);

      return matchesTag && matchesSearch;
    });
  }, [projects, activeTag, searchQuery]);

  return (
    <section id="projects" className="scroll-mt-24 py-12">
      <div className="relative mt-6">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Nhập tên dự án cần tìm..."
          aria-label="Tìm kiếm dự án"
          className="w-full rounded-xl border border-slate-200 bg-white/60 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
        />
      </div>

      <TagFilter
        tags={tags}
        active={activeTag}
        onChange={handleTagChange}
      />

      {visibleProjects.length > 0 ? (
        <ul className="mt-6 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-center text-slate-500 dark:text-slate-400">
          Không tìm thấy dự án phù hợp.
        </p>
      )}
    </section>
  );
}