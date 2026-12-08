import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import SkyBackground from "@/components/SkyBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import "./globals.css";
import { Allura } from "next/font/google";

const allura = Allura({
  variable: "--font-allura-variable",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio cá nhân",
    template: "%s | Portfolio cá nhân",
  },
  description: "Portfolio cá nhân - Giới thiệu bản thân và các dự án.",
};

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${allura.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <div className="relative isolate flex min-h-screen flex-col overflow-x-clip">
            {/* Animated background */}
            <SkyBackground />

            {/* Header */}
            <div className="relative z-10">
              <Header />
            </div>

            {/* Main content */}
            <main className="relative z-10 flex-1">
              {children}
            </main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-border p-4 text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Portfolio cá nhân
            </footer>
          </div>

          <Toaster
            position="top-right"
            richColors
            duration={3000}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
