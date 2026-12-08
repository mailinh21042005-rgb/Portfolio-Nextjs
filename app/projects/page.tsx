"use client";
import { Suspense } from "react";
import ProjectList from "@/components/ProjectList";
import { ProjectsHero3D } from "@/components/ProjectHero3D";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 shadow-xl shadow-sky-950/5 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />
        <ProjectsHero3D />
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
            <span className="h-px w-8 bg-sky-500" />
            Những dự án mình đã thực hiện
            <span className="font-mono tracking-normal text-slate-400 dark:text-slate-500">
              / 03
            </span>
          </p>

          <h1 className="mt-7 font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
            My Projects.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Những sản phẩm và công trình mình đã thực hiện trong quá trình
            học tập, nghiên cứu và khám phá công nghệ.
          </p>
        </div>

        <div className="relative z-10 px-6 py-8 sm:px-10 lg:px-16">
          <Suspense
            fallback={
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Đang tải danh sách dự án...
              </div>
            }
          >
            <ProjectList />
          </Suspense>
        </div>
      </section>
    </main>
  );
}