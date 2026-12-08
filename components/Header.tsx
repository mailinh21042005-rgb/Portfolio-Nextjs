"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-provider";

const links = [
  { href: "/about", label: "Giới thiệu" },
  { href: "/skills", label: "Kỹ năng" },
  { href: "/projects", label: "Dự án" },
  { href: "/github", label: "GitHub" },
  { href: "/contact", label: "Liên hệ" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Tự động đóng menu khi chuyển sang trang khác
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Tự động đóng menu khi kéo rộng cửa sổ lên màn hình lớn
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-200/40 bg-white/50 shadow-sm backdrop-blur-2xl transition-all duration-300 dark:border-slate-700/40 dark:bg-slate-950/50">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3"
      >
        <Link
          href="/"
          className="font-allura text-5xl font-normal tracking-wide text-sky-800 transition-all duration-300 hover:scale-105 hover:text-violet-600 dark:text-sky-300 dark:hover:text-violet-300"
        >
          Mai Linh<span className="text-violet-500">.</span>
        </Link>

        <div className="hidden items-center gap-x-5 text-sm font-medium md:flex">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-sky-600 dark:text-sky-300"
                    : "text-slate-700 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-sky-200/70 bg-white/70 text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-sky-200/40 bg-white/90 px-4 py-3 backdrop-blur-2xl md:hidden dark:border-slate-700/40 dark:bg-slate-950/90"
        >
          <ul className="flex flex-col space-y-1 text-sm font-medium">
            {links.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 transition-colors duration-200 ${
                      isActive
                        ? "bg-sky-500/10 font-semibold text-sky-700 dark:bg-sky-400/10 dark:text-sky-300"
                        : "text-slate-700 hover:bg-sky-500/5 hover:text-sky-600 dark:text-slate-200 dark:hover:bg-slate-800/60 dark:hover:text-sky-300"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}