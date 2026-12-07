const TECHNICAL_SKILLS = [
  { label: 'Lập trình', items: ['C/C++', 'Python', 'MATLAB'] },
  { label: 'Machine Learning', items: ['Scikit-learn', 'PyTorch'] },
  { label: 'Xử lý dữ liệu', items: ['Pandas', 'NumPy', 'Matplotlib'] },
  { label: 'Phần mềm', items: ['Microsoft Office'] },
  { label: 'Công cụ & Nền tảng', items: ['GitHub', 'Google Colab', 'Arduino'] },
];

const SOFT_SKILLS = [
  'Làm việc nhóm',
  'Giao tiếp',
  'Giải quyết vấn đề',
  'Quản lý thời gian',
  'Tự học',
];

const LANGUAGES = [
  { name: 'Tiếng Anh', level: 'IELTS 6.0 (4 kỹ năng)' },
  { name: 'Tiếng Nhật', level: 'Giao tiếp cơ bản (N5)' },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 py-10 sm:py-14">
      <div className="mb-6">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
          My skills
        </p>
        <h1 className="text-3xl font-extrabold text-slate-800 sm:text-4xl dark:text-white">
          Kỹ năng
        </h1>
      </div>

      <div className="grid gap-6">
        <div className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-md backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
          <h3 className="mb-5 text-xl font-bold text-slate-800 dark:text-slate-100">
            Kỹ năng chuyên môn
          </h3>

          <ul className="space-y-4">
            {TECHNICAL_SKILLS.map((group) => (
              <li key={group.label}>
                <p className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      tabIndex={0}
                      className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-sm font-medium text-sky-700 outline-none transition focus-visible:border-sky-500 focus-visible:ring-4 focus-visible:ring-sky-500/20 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-md backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
            <h3 className="mb-4 text-xl font-bold text-slate-800 dark:text-slate-100">
              Kỹ năng mềm
            </h3>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  tabIndex={0}
                  className="rounded-full border border-slate-300/80 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-slate-700 outline-none transition focus-visible:border-sky-500 focus-visible:ring-4 focus-visible:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-md backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60">
            <h3 className="mb-4 text-xl font-bold text-slate-800 dark:text-slate-100">
              Ngoại ngữ
            </h3>
            <ul className="space-y-3">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.name}
                  tabIndex={0}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/50 px-4 py-3 outline-none transition focus-visible:ring-4 focus-visible:ring-sky-500/20 dark:bg-slate-800/60"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {lang.name}
                  </span>
                  <span className="text-sm font-medium text-sky-600 dark:text-sky-400">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}