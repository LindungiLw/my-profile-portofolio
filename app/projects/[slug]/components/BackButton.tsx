// app/projects/[slug]/components/BackButton.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

interface BackButtonProps {
  labelSuffix?: string;
  fallbackHref?: string;
  className?: string;
}

export function BackButton({
  labelSuffix,
  fallbackHref = "/#projects",
  className = "text-primary",
}: BackButtonProps) {
  const router = useRouter();
  const { t } = useLanguage();

  const handleBack = () => {
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`mb-10 inline-flex items-center gap-1.5 hover:underline underline-offset-4 font-mono text-xs uppercase tracking-wider bg-transparent border-none p-0 min-h-[40px] ${className}`}
    >
      <span aria-hidden="true">←</span>
      <span>{t("caseStudy.back")}</span>
      {labelSuffix ? <span>({labelSuffix})</span> : null}
    </button>
  );
}
