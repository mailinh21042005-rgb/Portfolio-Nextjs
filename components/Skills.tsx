
"use client";

import {
  Code2,
  Brain,
  Database,
  Monitor,
  Wrench,
  Users,
  MessageCircle,
  Lightbulb,
  Clock,
  BookOpen,
  Languages,
  Sparkles,
} from "pulsoicon-react";

const TECHNICAL_SKILLS = [
  {
    label: "Lập trình",
    icon: Code2,
    items: ["C/C++", "Python", "MATLAB"],
  },
  {
    label: "Machine Learning",
    icon: Brain,
    items: ["Scikit-learn", "PyTorch"],
  },
  {
    label: "Xử lý dữ liệu",
    icon: Database,
    items: ["Pandas", "NumPy", "Matplotlib"],
  },
  {
    label: "Phần mềm",
    icon: Monitor,
    items: ["Microsoft Office"],
  },
  {
    label: "Công cụ & Nền tảng",
    icon: Wrench,
    items: ["GitHub", "Google Colab", "Arduino"],
  },
];

const SOFT_SKILLS = [
  { label: "Làm việc nhóm", icon: Users },
  { label: "Giao tiếp", icon: MessageCircle },
  { label: "Giải quyết vấn đề", icon: Lightbulb },
  { label: "Quản lý thời gian", icon: Clock },
  { label: "Tự học", icon: BookOpen },
];

const LANGUAGES = [
  { name: "Tiếng Anh", level: "IELTS 6.0 (4 kỹ năng)" },
  { name: "Tiếng Nhật", level: "Giao tiếp cơ bản (N5)" },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28">
      {/* Technical skills */}
      <div className="mb-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300">
            <Code2 size={21} />
          </span>

          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              Kỹ năng chuyên môn
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Technical Skills
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TECHNICAL_SKILLS.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.label}
                className="group rounded-2xl border border-sky-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-lg hover:shadow-sky-950/5 dark:border-slate-700/70 dark:bg-slate-900/60 dark:hover:border-sky-500/50"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white dark:bg-sky-950/70 dark:text-sky-300">
                    <Icon size={19} />
                  </span>

                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                    {group.label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-700 transition hover:border-sky-500/50 hover:bg-sky-500/20 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Soft skills and languages */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Soft skills */}
        <article className="rounded-2xl border border-sky-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300">
              <Sparkles size={21} />
            </span>

            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Kỹ năng mềm
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Soft Skills
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {SOFT_SKILLS.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/50 px-4 py-3 transition hover:border-violet-300 hover:bg-violet-50/60 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-violet-950/20"
                >
                  <Icon
                    size={18}
                    className="shrink-0 text-violet-500 dark:text-violet-400"
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {skill.label}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        {/* Languages */}
        <article className="rounded-2xl border border-sky-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
              <Languages size={21} />
            </span>

            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                Ngoại ngữ
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Languages
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="rounded-xl border border-slate-200/70 bg-white/50 p-4 transition hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800/50"
              >
                <p className="font-semibold text-slate-800 dark:text-slate-100">
                  {lang.name}
                </p>

                <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-400">
                  {lang.level}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
