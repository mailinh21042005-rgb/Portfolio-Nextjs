import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from 'next/navigation';
import { getProject } from '@/lib/projects';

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
    <main className="mx-auto max-w-3xl p-8">
      <Link
        href="/projects"
        className="text-sm text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
      >
        ← Quay lại dự án
      </Link>

      <article className="mt-6 rounded-xl border border-black/10 p-6 dark:border-white/15">
        <h1 className="text-3xl font-bold">{project.title}</h1>
        <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Công nghệ sử dụng">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-black/[0.06] px-3 py-1 text-sm dark:bg-white/[0.08]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}