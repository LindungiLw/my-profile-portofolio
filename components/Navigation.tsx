// components/Navigation.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const navRoutes = [
  { key: "about", num: "01", href: "#about" },
  { key: "experience", num: "02", href: "#experience" },
  { key: "projects", num: "03", href: "#projects" },
  { key: "awards", num: "04", href: "#awards" },
  { key: "contact", num: "05", href: "#contact" },
] as const;

export const Navigation = () => {
  const [activeItem, setActiveItem] = useState<string>("about");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const sections = navRoutes
      .map((r) => document.getElementById(r.key))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveItem(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-main/95 backdrop-blur-sm border-b border-surface-light">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-10 h-16">
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-tight text-textMain hover:text-primary transition-colors"
          >
            rahma.lindungi
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {navRoutes.map((route) => {
              const isActive = activeItem === route.key;
              return (
                <Link
                  key={route.key}
                  href={route.href}
                  onClick={() => setActiveItem(route.key)}
                  className={`text-xs font-mono uppercase tracking-wider transition-colors py-2 ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-textMuted hover:text-textMain"
                  }`}
                >
                  <span className="mr-1 text-textMuted/70">{route.num}.</span>
                  {t(`nav.${route.key}`)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Indonesian"
              className="min-h-[40px] min-w-[54px] px-3 py-1.5 rounded-md border border-[#D4D4D8] bg-main hover:bg-surface text-xs font-mono font-semibold text-textMain uppercase tracking-wider transition-colors"
            >
              {lang === "en" ? "EN" : "ID"}
            </button>

            <button
              type="button"
              aria-label={
                isMobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")
              }
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-h-[44px] min-w-[44px] px-3 rounded-md border border-[#D4D4D8] bg-main text-xs font-mono font-semibold text-textMain uppercase tracking-wider hover:bg-surface transition-colors"
            >
              {isMobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 top-16 z-40 bg-main md:hidden flex flex-col justify-between p-6 border-t border-surface-light overflow-y-auto"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-surface-light border-y border-surface-light"
          >
            {navRoutes.map((route) => {
              const isActive = activeItem === route.key;
              return (
                <Link
                  key={route.key}
                  href={route.href}
                  onClick={() => {
                    setActiveItem(route.key);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between py-4 min-h-[52px]"
                >
                  <span
                    className={`text-lg font-semibold ${isActive ? "text-primary" : "text-textMain"}`}
                  >
                    {t(`nav.${route.key}`)}
                  </span>
                  <span className="font-mono text-xs text-textMuted">
                    {route.num}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 text-xs font-mono text-textMuted space-y-1">
            <p>rahmalindungilaowo380@gmail.com</p>
            <p>Bekasi, Indonesia</p>
          </div>
        </div>
      )}
    </>
  );
};
