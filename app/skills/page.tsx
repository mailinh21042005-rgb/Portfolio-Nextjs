import Skills from "@/components/Skills";

export default function SkillsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 px-6 py-10 shadow-xl shadow-sky-950/5 backdrop-blur-md sm:px-10 sm:py-14 lg:px-16 lg:py-16 dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />

        {/* Section heading */}
        <div className="relative z-10 mb-10">
          <p className="text-sm font-medium tracking-widest text-sky-600 dark:text-sky-400">
            Những điều mình có thể làm / 02
          </p>

          <h1 className="mt-7 font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
            My Skills.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Hành trang kiến thức và kỹ năng mình tích lũy trên hành trình
            học tập từ lập trình đến xử lý dữ liệu và nghiên cứu.
          </p>
        </div>

        {/* Skills content */}
        <div className="relative z-10 border-t border-sky-100/80 pt-8 dark:border-slate-700">
          <Skills />
        </div>
      </section>
    </main>
  );
}
