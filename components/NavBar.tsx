"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Giới thiệu", href: "/about" },
  { label: "Kỹ năng", href: "/skills" },
  { label: "Dự án", href: "/projects" },
  { label: "GitHub", href: "/github" },
  { label: "Liên hệ", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Tự đóng menu sổ xuống khi đổi sang trang mới
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Tự đóng menu nếu người dùng kéo cửa sổ mở rộng lên desktop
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
    <header className="sticky top-0 z-30 border-b border-sky-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="font-allura text-3xl text-sky-700 dark:text-sky-300"
        >
          Mai Linh.
        </Link>

        {/* Menu ngang trên desktop */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-600 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Nút 3 gạch trên màn hình nhỏ */}
        <button
          type="button"
          aria-label={isOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-sky-200/80 bg-white/70 text-slate-700 transition hover:border-sky-400 hover:text-sky-600 md:hidden dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-sky-400"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Danh sách sổ xuống khi bấm nút 3 gạch */}
      {isOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Điều hướng di động"
          className="border-t border-sky-100 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/95"
        >
          <ul className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                        : "text-slate-700 hover:bg-sky-50/60 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-sky-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}