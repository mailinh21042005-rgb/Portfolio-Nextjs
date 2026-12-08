"use client";

import {
  ArrowUpRight,
  BrandGithub,
  Linkedin,
} from "pulsoicon-react";

const socialLinks = [
  {
    name: "GitHub",
    handle: "@mailinh21042005-rgb",
    description: "Xem repository, dự án mà mình đã thực hiện",
    href: "https://github.com/mailinh21042005-rgb",
    icon: BrandGithub,
  },
  {
    name: "LinkedIn",
    handle: "in/linhnguyen2104",
    description: "Kết nối công việc, thực tập.",
    href: "https://www.linkedin.com/in/linhnguyen2104",
    icon: Linkedin,
  },
];

export function ContactSocialCards() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Kênh kết nối
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Theo dõi hoạt động và nhắn tin trực tiếp qua mạng xã hội.
        </p>
      </div>

      <div className="space-y-3 pt-1">
        {socialLinks.map(({ name, handle, description, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-2xl border border-sky-100 bg-sky-50/50 p-4 transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-md hover:shadow-sky-950/5 dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-sky-500/50 dark:hover:bg-slate-800/80"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm transition group-hover:bg-sky-600 group-hover:text-white dark:bg-slate-800 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950">
              <Icon size={20} className="size-5" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {name}
                </span>
                <ArrowUpRight
                  size={16}
                  className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-400"
                />
              </div>
              <p className="truncate font-mono text-xs text-sky-700 dark:text-sky-300">
                {handle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}