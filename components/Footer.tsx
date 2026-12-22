// components/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-main">
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-textMuted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-textMain font-semibold">
            {t("footer.rights")}
          </span>
          <span>{t("footer.location")}</span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/projects"
            className="hover:text-primary transition-colors py-1"
          >
            {t("footer.analytics")}
          </Link>
          <a
            href="#top"
            className="text-textMain hover:text-primary transition-colors py-1"
          >
            {t("footer.backToTop")} ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
