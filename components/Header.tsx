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
    <header className="relative z-10 border-b border-sky-200/60 bg-white/70 backdrop-blur-md dark:border-slate-700 dark:bg-slate-950/70">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3"
      >
        <Link
          href="/"
          className="text-lg font-extrabold text-slate-800 dark:text-white"
        >
          Mai Linh
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-700 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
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
