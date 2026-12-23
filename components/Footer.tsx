// components/Footer.tsx
"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "glassMotionPaused";
const MOTION_EVENT = "glass-motion-change";

function subscribeMotion(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(MOTION_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(MOTION_EVENT, handler);
  };
}

function getMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(STORAGE_KEY) === "1";
}

function getServerSnapshot() {
  return false;
}

export const Footer = () => {
  const { t } = useLanguage();
  const isGlintPaused = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.motion = isGlintPaused
      ? "paused"
      : "active";
  }, [isGlintPaused]);

  const toggleGlint = () => {
    const next = !isGlintPaused;
    window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  return (
    <footer className="w-full glass-nav border-t">
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-textMuted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-textMain font-semibold">
            {t("footer.rights")}
          </span>
          <span>{t("footer.location")}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={toggleGlint}
            aria-pressed={!isGlintPaused}
            className="min-h-[44px] px-3.5 py-2 rounded-xl glass-button text-[11px]"
          >
            {isGlintPaused ? t("footer.glintPaused") : t("footer.glintActive")}
          </button>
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
