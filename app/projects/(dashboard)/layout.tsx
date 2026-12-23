"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();

  const menuItems = [
    { name: t("dashboard.overview"), path: "/projects" },
    { name: t("dashboard.uiux"), path: "/projects/category/ui-ux" },
    { name: t("dashboard.web"), path: "/projects/category/web" },
    { name: t("dashboard.mobile"), path: "/projects/category/mobile" },
    { name: t("dashboard.licenses"), path: "/projects/category/licenses" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen text-textMain font-sans">
      <aside className="w-64 border-r glass-nav hidden md:flex flex-col p-6">
        <div className="flex items-center justify-between mb-10 mt-1">
          <Link
            href="/#projects"
            className="text-primary font-mono text-xs hover:underline underline-offset-4"
          >
            ← {t("dashboard.backHome")}
          </Link>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="min-h-[36px] px-2.5 py-1 rounded-xl glass-button text-[11px] font-mono font-semibold uppercase"
          >
            {lang}
          </button>
        </div>

        <h2 className="font-mono text-xs uppercase tracking-wider text-textMuted mb-4">
          {t("dashboard.workspace")}
        </h2>
        <nav aria-label="Workspace navigation" className="flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const isActive =
              item.path === "/projects"
                ? pathname === "/projects"
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3.5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors min-h-[40px] flex items-center ${
                  isActive
                    ? "glass-button-primary font-semibold"
                    : "text-textMuted hover:bg-white/[0.08] hover:text-textMain"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="md:hidden flex flex-col glass-nav border-b pt-4">
        <div className="flex items-center justify-between px-5 mb-3">
          <Link
            href="/#projects"
            className="text-primary font-mono text-xs hover:underline"
          >
            ← {t("dashboard.backHome")}
          </Link>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="min-h-[36px] px-2.5 py-1 rounded-xl glass-button text-xs font-mono font-semibold uppercase"
          >
            {lang}
          </button>
        </div>

        <nav
          aria-label="Mobile workspace navigation"
          className="flex overflow-x-auto no-scrollbar gap-2 px-5 pb-3"
        >
          {menuItems.map((item) => {
            const isActive =
              item.path === "/projects"
                ? pathname === "/projects"
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-2 rounded-xl font-mono text-xs whitespace-nowrap min-h-[40px] flex items-center ${
                  isActive
                    ? "glass-button-primary font-semibold"
                    : "glass-button text-textMuted"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <main className="flex-1 p-6 md:p-12 max-w-5xl w-full">{children}</main>
    </div>
  );
}
