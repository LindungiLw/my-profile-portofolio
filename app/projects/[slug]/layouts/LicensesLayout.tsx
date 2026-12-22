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
    <div className="bg-main min-h-screen text-textMuted px-5 py-10 md:px-12 lg:px-20 lg:py-16 flex flex-col">
      <div className="max-w-4xl mx-auto w-full">
        <BackButton
          labelSuffix={t("caseStudy.certifications")}
          fallbackHref="/#awards"
        />
      </div>

      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
        <p className="font-mono text-xs text-primary font-semibold uppercase tracking-wider mb-3">
          {p.overline}
          {p.date ? ` · ${p.date}` : ""}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-textMain mb-4 leading-tight">
          {p.title}
        </h1>
        <p className="text-textMuted text-base md:text-lg max-w-2xl mb-10 leading-relaxed">
          {p.longDescription ?? p.shortDescription}
        </p>

        {p.image ? (
          <div className="w-full border border-surface-light bg-surface overflow-hidden">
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
        ) : (
          <div className="w-full border border-surface-light bg-surface/40 p-6 md:p-8 space-y-6">
            {p.badge && (
              <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                {p.badge}
              </p>
            )}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-surface-light">
              {p.issuer && (
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-textMuted mb-1">
                    {t("caseStudy.issuerLabel")}
                  </dt>
                  <dd className="text-textMain font-semibold">{p.issuer}</dd>
                </div>
              )}
              {p.date && (
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-textMuted mb-1">
                    {t("caseStudy.dateLabel")}
                  </dt>
                  <dd className="text-textMain font-mono">{p.date}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {p.external && p.external !== "#" && (
          <div className="mt-8">
            <a
              href={p.external}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] text-white bg-primary hover:bg-secondary px-6 py-2.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              {t("caseStudy.openFullDoc")} ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
