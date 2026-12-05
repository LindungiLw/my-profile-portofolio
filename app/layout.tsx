// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  weight: "700",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lindungi-profile-portofolio.vercel.app"),
  title: {
    default: "Rahma Lindungi Laowo — Full-Stack, AI & UI/UX Developer",
    template: "%s | Rahma Lindungi Laowo",
  },
  description:
    "Portfolio of Rahma Lindungi Laowo — Information Systems student at Jakarta International University (Expected 2027), Full-Stack Web Developer, Project Lead, and AI/RAG & UI/UX Builder.",
  keywords: [
    "Rahma Lindungi Laowo",
    "Full-Stack Developer",
    "Project Lead",
    "AI & RAG Developer",
    "UI/UX Designer",
    "Next.js",
    "Laravel",
    "PostgreSQL",
    "Jakarta International University",
    "Bekasi",
  ],
  openGraph: {
    title: "Rahma Lindungi Laowo — Full-Stack, AI & UI/UX Developer",
    description:
      "Explore web platforms, AI/RAG projects, UI/UX prototypes, mobile apps, and competition awards by Rahma Lindungi Laowo.",
    url: "https://lindungi-profile-portofolio.vercel.app/",
    type: "website",
  },
};

const themeInitScript = `
  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "cyberpunk" || saved === "matrix") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-main text-textMuted font-sans">
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <LanguageToggle />
            <ThemeToggle />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
