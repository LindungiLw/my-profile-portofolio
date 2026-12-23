// components/About.tsx
"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export const About = () => {
  const { t } = useLanguage();

  const skillRows = [
    {
      label: t("about.skillGroups.languages"),
      items: "PHP, JavaScript, TypeScript, SQL, Java, Dart, HTML/CSS",
    },
    {
      label: t("about.skillGroups.frameworks"),
      items: "Laravel, React, Next.js, Inertia.js, Flutter",
    },
    {
      label: t("about.skillGroups.backend"),
      items: "REST API, JWT Authentication, SSO, Docker",
    },
    {
      label: t("about.skillGroups.databases"),
      items: "PostgreSQL (pgvector), Firebase, Supabase, AWS, Google Cloud",
    },
    {
      label: t("about.skillGroups.ai"),
      items:
        "Retrieval-Augmented Generation (RAG), LLM APIs (OpenAI, Claude, Gemini), AI-assisted development",
    },
    {
      label: t("about.skillGroups.design"),
      items: "Figma, Miro, Draw.io, Visual Paradigm, Notion, Google Workspace",
    },
    {
      label: t("about.skillGroups.spoken"),
      items: t("about.spokenValue"),
    },
    {
      label: t("about.skillGroups.interests"),
      items: t("about.interestsValue"),
    },
  ];

  return (
    <section
      id="about"
      className="w-full scroll-mt-16 border-b border-surface-light"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
        <div className="border-b border-surface-light pb-4 mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-textMain uppercase">
            <span className="font-mono text-primary mr-2">
              {t("about.sectionNum")}
            </span>
            {t("about.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Bio & Education */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6 md:p-7 space-y-4 text-base text-textMuted leading-relaxed">
              <p>{t("about.bio1")}</p>
              <p>{t("about.bio2")}</p>
            </div>

            <div className="glass-panel rounded-2xl p-6 md:p-7 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                {t("about.educationHeading")}
              </h3>
              <div>
                <p className="text-base font-semibold text-textMain">
                  {t("about.university")}
                </p>
                <p className="text-sm text-textMuted">{t("about.degree")}</p>
                <p className="text-xs font-mono text-textMuted mt-1">
                  {t("about.grad")}
                </p>
              </div>
              <div className="pt-3 border-t border-surface-light">
                <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted mb-1">
                  {t("about.courseworkLabel")}
                </p>
                <p className="text-xs text-textMuted leading-relaxed">
                  {t("about.coursework")}
                </p>
              </div>
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-4">
              {t("about.skillsHeading")}
            </h3>
            <dl className="border-t border-surface-light divide-y divide-surface-light">
              {skillRows.map((row) => (
                <div
                  key={row.label}
                  className="py-4 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-xs font-semibold text-textMain uppercase tracking-wide">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-textMuted leading-relaxed">
                    {row.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
