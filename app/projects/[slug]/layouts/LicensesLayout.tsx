// app/projects/[slug]/layouts/LicensesLayout.tsx
"use client";

import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { BackButton } from "../components/BackButton";

export default function LicensesLayout({ p }: { p: Project }) {
  const { t } = useLanguage();
  const isPDF = p.image?.toLowerCase().endsWith(".pdf") ?? false;

  return (
    <div className="bg-main min-h-screen text-textMuted p-6 md:p-24 selection:bg-[#FACC15]/30 flex flex-col transition-colors duration-500">
      <div className="max-w-5xl mx-auto w-full">
        <BackButton
          labelSuffix={t("caseStudy.certifications")}
          fallbackHref="/projects/category/licenses"
          className="text-[#FACC15]"
        />
      </div>

      <div className="max-w-5xl mx-auto w-full text-center animate-fade-in flex-1 flex flex-col items-center justify-center">
        <p className="font-mono text-xs text-[#FACC15] uppercase tracking-widest mb-3">
          {p.overline}
        </p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-textMain mb-4 leading-tight">
          {p.title}
        </h1>
        <p className="text-textMuted text-sm md:text-base max-w-2xl mb-10 leading-relaxed">
          {p.longDescription ?? p.shortDescription}
        </p>

        {p.image ? (
          <div className="relative group mx-auto w-full max-w-4xl inline-block">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#FACC15] to-[#A259FF] rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />

            <div className="relative w-full rounded-xl border border-surface-light shadow-2xl overflow-hidden bg-surface">
              {isPDF ? (
                <iframe
                  src={`${p.image}#toolbar=0&navpanes=0&scrollbar=0`}
                  className="w-full h-[500px] md:h-[700px] border-none"
                  title={p.title}
                />
              ) : (
                <Image
                  src={p.image}
                  alt={p.title}
                  width={1200}
                  height={850}
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="w-full h-auto object-contain"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-xl rounded-2xl border border-[#FACC15]/30 bg-surface p-8 md:p-10 shadow-2xl text-left space-y-6">
            {p.badge && (
              <span className="inline-block px-3.5 py-1 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15] font-mono text-xs uppercase tracking-widest">
                {p.badge}
              </span>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-surface-light">
              {p.issuer && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-textMuted mb-1">
                    {t("caseStudy.issuerLabel")}
                  </p>
                  <p className="text-textMain font-semibold">{p.issuer}</p>
                </div>
              )}
              {p.date && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-textMuted mb-1">
                    {t("caseStudy.dateLabel")}
                  </p>
                  <p className="text-textMain font-mono">{p.date}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {p.external && p.external !== "#" && (
          <div className="mt-12">
            <a
              href={p.external}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#FACC15] border border-[#FACC15]/30 hover:bg-[#FACC15]/10 px-8 py-3 rounded-full font-mono text-sm transition-all shadow-lg"
            >
              {t("caseStudy.openFullDoc")} ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
