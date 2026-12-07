'use client';

import { useEffect, useRef } from 'react';
import type { Project } from '@/lib/projects';

type ProjectDetails = Project & {
  highlights?: string[];
  url?: string;
};

type Props = {
  project: ProjectDetails | null;
  onClose: () => void;
};

export default function ProjectDialog({
  project, onClose,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;

    if (project) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      if (!dlg.open) dlg.showModal();

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (dlg.open) dlg.close();
  }, [project]);

  function closeDialog() {
    ref.current?.close();
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) closeDialog();
      }}
      aria-labelledby="dlg-title"
      aria-describedby="dlg-description"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-3xl border border-sky-200/70 bg-white p-0 text-slate-700 shadow-2xl shadow-slate-950/30 backdrop:bg-slate-950/60 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:backdrop:bg-slate-950/75"
    >
      {project && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-700">
            <div>
              <span className="mb-2 inline-flex rounded-full border border-sky-300/70 bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                {project.tags?.[0] ?? 'Project'}
              </span>
              <h2 id="dlg-title" className="text-xl font-extrabold leading-snug text-slate-800 dark:text-white sm:text-2xl">
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Đóng"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-2xl text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 focus-visible:outline-sky-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
            >
              &times;
            </button>
          </div>

          <div className="px-6 py-5">
            <p id="dlg-description" className="leading-7 text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">
                  Điểm chính &amp; Công nghệ
                </p>
                <ul className="list-disc space-y-2 pl-5 leading-6 text-slate-700 dark:text-slate-300">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-700">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-600"
              >
                Xem chi tiết / GitHub
              </a>
            )}
            <button
              type="button"
              onClick={closeDialog}
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold transition hover:border-sky-400 hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
            >
              Đóng
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}