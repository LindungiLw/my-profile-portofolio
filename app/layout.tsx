// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lindungi-profile-portofolio.vercel.app"),
  title: {
    default: "Rahma Lindungi Laowo | Full-Stack, AI & UI/UX Developer",
    template: "%s | Rahma Lindungi Laowo",
  },
  description:
    "Portfolio of Rahma Lindungi Laowo, Information Systems undergraduate at Jakarta International University (Expected 2027) specializing in full-stack web development (PHP, Laravel, JavaScript, TypeScript, React, PostgreSQL), REST APIs, authentication systems, and AI/RAG applications.",
  keywords: [
    "Rahma Lindungi Laowo",
    "Full-Stack Web Developer",
    "Project Lead",
    "Backend & REST API",
    "AI & RAG Developer",
    "UI/UX Designer",
    "PHP",
    "Laravel",
    "React",
    "Next.js",
    "PostgreSQL",
    "Docker",
    "JWT Authentication",
    "Jakarta International University",
    "Bekasi",
  ],
  openGraph: {
    title: "Rahma Lindungi Laowo | Full-Stack, AI & UI/UX Developer",
    description:
      "Full-stack web applications, REST APIs, AI/RAG platforms, UI/UX case studies, and competition awards by Rahma Lindungi Laowo.",
    url: "https://lindungi-profile-portofolio.vercel.app/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-main text-textMuted font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
