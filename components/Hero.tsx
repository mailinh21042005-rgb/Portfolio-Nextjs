'use client';
import { useState } from 'react';
import Link from "next/link";
import ProfilePhoto from "@/components/ProfilePhoto";
import { Hand } from 'pulsoicon-react';
import { Clock } from '@/components/Clock';

export default function Hero() {
  const [isClockVisible, setIsClockVisible] = useState(true);

  return (
    <>
      <section
        id="about"
        className="flex flex-col-reverse items-center justify-between gap-10 pt-12 pb-4 md:flex-row md:pt-16 md:pb-4"
      >
        <div className="max-w-xl text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/60 px-4 py-2 text-sm font-semibold text-sky-800 shadow-sm dark:border-slate-700 dark:bg-slate-800/70 dark:text-sky-300">
            <Hand size={16} className="text-sky-500 dark:text-sky-400" />
            Welcome to my portfolio
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-800 sm:text-5xl lg:text-6xl dark:text-white">
            Xin chào mọi người
            <span className="mt-2 block text-sky-600 dark:text-sky-400">
              Mình là Nguyễn Thị Mai Linh
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Hiện đang là sinh viên năm 4 - Vật lý Tin học - Trường Đại học Khoa
            học Tự nhiên.
            <br />
            Mình cũng đang là Associate tại Bosch Global Software Technologies
            Vietnam với vai trò là một Software Engineer.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-sky-500 px-6 py-3 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-600"
            >
              Khám phá dự án
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-slate-300 bg-white/60 px-6 py-3 font-bold transition hover:border-sky-400 hover:bg-white dark:border-slate-600 dark:bg-slate-800/60 dark:hover:bg-slate-700"
            >
              Liên hệ mình
            </Link>
          </div>

          <div className="mt-2 flex justify-start">
            <button
              type="button"
              onClick={() => setIsClockVisible((visible) => !visible)}
              aria-expanded={isClockVisible}
              aria-controls="clock-display"
              className="rounded-full border border-sky-200 bg-white/60 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-sky-300 dark:hover:bg-slate-700"
            >
              {isClockVisible ? 'Ẩn đồng hồ' : 'Hiện đồng hồ'}
            </button>
          </div>
        </div>

        <ProfilePhoto />
      </section>
      <Clock isVisible={isClockVisible} />
    </>
  );
}
