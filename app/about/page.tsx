import Link from "next/link";
import { ArrowUpRight, Atom, Code2 } from "lucide-react";
import ProfilePhoto from "@/components/ProfilePhoto";
import LifeTimeline from "@/components/LifeTimeline";

const details = [
  {
    icon: Atom,
    label: "Chuyên ngành",
    value: "Vật lý Tin học",
  },
  {
    icon: Code2,
    label: "Đang khám phá",
    value: "Điện não đồ EEG",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      {/* About section */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 shadow-xl shadow-sky-950/5 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />

        <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4 lg:px-16 lg:py-16">
          <div className="relative z-10">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
              <span className="h-px w-8 bg-sky-500" />
              Một chút về mình
              <span className="font-mono tracking-normal text-slate-400 dark:text-slate-500">
                / 01
              </span>
            </p>

            <h1 className="mt-7 font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
              Xin chào,
              <span className="mt-2 block text-sky-600 dark:text-sky-400">
                mình là Linh.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
              Mình là sinh viên năm 4 ngành Vật lý Tin học tại Trường Đại học
              Khoa học Tự nhiên, yêu thích phát triển web và biến những ý tưởng
              thành trải nghiệm dễ dùng.
            </p>

            <Link
              href="/projects"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:-translate-y-0.5 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400"
            >
              Xem những gì mình làm
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="relative flex min-h-80 items-center justify-center py-4 sm:min-h-96 lg:min-h-[30rem]">
            <div
              aria-hidden="true"
              className="absolute h-64 w-64 rounded-full border border-dashed border-sky-400/40 sm:h-80 sm:w-80"
            />

            <div className="relative z-10">
              <ProfilePhoto />
            </div>

            <p className="absolute bottom-1 right-0 max-w-36 text-right font-mono text-[10px] uppercase leading-5 tracking-[0.2em] text-slate-400 sm:bottom-4 sm:right-6 dark:text-slate-500">
              Từ tò mò
              <br />
              rồi dần khám phá
            </p>

            <span
              aria-hidden="true"
              className="absolute left-2 top-10 size-2 rounded-full bg-amber-400 shadow-[0_0_18px_4px_rgba(251,191,36,0.3)] sm:left-10 sm:top-16"
            />
          </div>
        </div>

        <div className="grid border-t border-sky-100/80 bg-sky-50/60 sm:grid-cols-2 dark:border-slate-700 dark:bg-slate-950/30">
          {details.map(({ icon: Icon, label, value }, index) => (
            <div
              key={label}
              className={`flex items-center gap-4 px-6 py-5 sm:px-10 lg:px-16 ${index === 0
                  ? "border-b border-sky-100/80 sm:border-b-0 sm:border-r dark:border-slate-700"
                  : ""
                }`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm dark:bg-slate-800 dark:text-sky-300">
                <Icon aria-hidden="true" className="size-5" />
              </span>

              <span>
                <span className="block text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {label}
                </span>
                <span className="mt-1 block font-semibold text-slate-800 dark:text-slate-100">
                  {value}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Life timeline */}
      <LifeTimeline />
    </main>
  );
}
