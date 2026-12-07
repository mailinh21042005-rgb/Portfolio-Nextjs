import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import SkyBackground from "@/components/SkyBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Portfolio cá nhân",
    template: "%s | Portfolio cá nhân",
  },
  description: "https://github.com/mailinh21042005-rgb",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative isolate flex min-h-screen flex-col overflow-x-clip">
            <SkyBackground />
            <Header />
            <div className="relative z-10 flex-1">{children}</div>
            <footer className="relative z-10 border-t border-border p-4 text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Portfolio cá nhân
            </footer>
          </div>
          <Toaster position="top-right" richColors duration={3000} />
        </ThemeProvider>
      </body>
    </html>
  );
}