import ProfilePhoto from "@/components/ProfilePhoto";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4">
      <section className="flex flex-col-reverse items-center justify-between gap-10 py-12 md:flex-row md:py-16">
        <div className="max-w-xl text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/60 px-4 py-2 text-sm font-semibold text-sky-800 shadow-sm dark:border-slate-700 dark:bg-slate-800/70 dark:text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Về mình
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-800 sm:text-5xl lg:text-6xl dark:text-white">
            Xin chào, mình là
            <span className="mt-2 block text-sky-600 dark:text-sky-400">
              Mai Linh.
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Mình là sinh viên năm 4 ngành Vật lý Tin học tại Trường Đại học
            Khoa học Tự nhiên, yêu thích phát triển web.
          </p>
        </div>
        <ProfilePhoto />
      </section>
    </main>
  );
}