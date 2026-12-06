'use client';

import { useState } from "react";
import { TagFilter } from "@/components/TagFilter";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  const tags = Array.from(
    new Set(projects.flatMap((project) => project.tags)),
  );
  const [activeTag, setActiveTag] = useState("Tất cả");
  const visibleProjects =
    activeTag === "Tất cả"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">Dự án</h1>
      <TagFilter tags={tags} active={activeTag} onChange={setActiveTag} />
      <ul className="mt-6 grid gap-4">
        {visibleProjects.map((project) => (
          <li
            key={project.slug}
            className="rounded-xl border border-black/10 p-5 dark:border-white/15"
          >
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-black/[0.06] px-3 py-1 text-sm dark:bg-white/[0.08]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}