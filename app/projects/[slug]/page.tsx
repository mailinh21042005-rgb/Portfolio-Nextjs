import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 shadow-xl shadow-sky-950/5 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">

        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />

        {/* Project heading */}
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

          {/* Back link */}
          <Link
            href="/projects"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <ArrowLeft size={16} />
            Quay lại dự án
          </Link>

          {/* Section label */}
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
            <span className="h-px w-8 bg-sky-500" />
            Một dự án mình đã thực hiện
            <span className="font-mono tracking-normal text-slate-400 dark:text-slate-500">
              / 03
            </span>
          </p>

          {/* Project title */}
          <h1 className="mt-7 break-words font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
            {project.title}.
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {project.description}
          </p>
        </div>

        {/* Project information */}
        <div className="relative z-10 border-t border-sky-100/80 px-6 py-8 sm:px-10 sm:py-10 lg:px-16 dark:border-slate-700">

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">
              Project Information
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
              Công nghệ sử dụng
            </h2>
          </div>

          <ul
            className="flex flex-wrap gap-3"
            aria-label="Công nghệ sử dụng"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-sky-200/80 bg-sky-50/80 px-4 py-2 text-sm font-medium text-sky-700 transition-colors hover:border-sky-400 hover:bg-sky-100 dark:border-slate-600 dark:bg-slate-800/80 dark:text-sky-300 dark:hover:border-sky-500 dark:hover:bg-slate-700"
              >
                {tag}
              </li>
            ))}
          </ul>

        </div>
      </section>
    </main>
  );
}
