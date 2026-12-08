
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-provider";

const links = [
  { href: "/about", label: "Giới thiệu" },
  { href: "/skills", label: "Kỹ năng" },
  { href: "/projects", label: "Dự án" },
  { href: "/github", label: "GitHub" },
  { href: "/contact", label: "Liên hệ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-200/40 bg-white/50 shadow-sm backdrop-blur-2xl transition-all duration-300 dark:border-slate-700/40 dark:bg-slate-950/50">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3"
      >
        <Link
          href="/"
          className="font-allura text-5xl font-normal tracking-wide text-sky-800 transition-all duration-300 hover:scale-105 hover:text-violet-600 dark:text-sky-300 dark:hover:text-violet-300"
        >
          Mai Linh<span className="text-violet-500">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-slate-700 transition-colors duration-200 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
