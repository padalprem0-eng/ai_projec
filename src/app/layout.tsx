/* ═══════════════════════════════════════════════════════════════════
   ROOT LAYOUT — Next.js 15 App Router
   Defines the HTML shell, meta tags, fonts, and global providers.
   ═══════════════════════════════════════════════════════════════════ */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ─── Font Configuration ──────────────────────────────────────── */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ─── SEO Metadata ────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: "Prem Padal | 3D Motion Portfolio — AI, Data Science & Full-Stack",
  description:
    "Premium 3D portfolio of Prem Padal — 3rd Year BTech CSE (Data Science) student at BPUT, Odisha. Passionate about AI, Data Analysis, Machine Learning, and Problem Solving. Built with Next.js 15, Three.js & Framer Motion.",
  keywords: [
    "Prem Padal",
    "Portfolio",
    "Data Science",
    "AI",
    "Machine Learning",
    "BTech CSE",
    "BPUT",
    "Next.js",
    "Three.js",
    "Framer Motion",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Prem Padal" }],
  openGraph: {
    title: "Prem Padal | 3D Motion Portfolio",
    description:
      "3rd Year B.Tech CSE (Data Science) — AI, Data & Problem Solving",
    type: "website",
  },
};

/* ─── Root Layout Component ───────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Theme color for mobile browser chrome */}
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#f0f0f0]">
        {children}
      </body>
    </html>
  );
}
