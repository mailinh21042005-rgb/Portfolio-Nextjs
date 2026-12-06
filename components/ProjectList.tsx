'use client';

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { TagFilter } from "@/components/TagFilter";
import { projects } from "@/lib/projects";

export default function ProjectList() {
  const tags = Array.from(new Set(projects.flatMap((project) => project.tags)));
  const [activeTag, setActiveTag] = useState("Tất cả");
  const visibleProjects =
    activeTag === "Tất cả"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

  return (
    <section id="projects" className="scroll-mt-24 py-12">
      <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">
        Dự án
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Một số dự án mình đã thực hiện.
      </p>

      <TagFilter tags={tags} active={activeTag} onChange={setActiveTag} />

      <ul className="mt-6 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}