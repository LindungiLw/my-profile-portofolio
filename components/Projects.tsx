// components/Projects.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects, type ProjectCategory } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

type FilterValue = "ALL" | Exclude<ProjectCategory, "Licenses">;

export const Projects = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("ALL");

  const workItems = projects.filter((p) => p.category !== "Licenses");
  const filteredItems =
    activeFilter === "ALL"
      ? workItems
      : workItems.filter((p) => p.category === activeFilter);

  const filters: { value: FilterValue; label: string; count: number }[] = [
    { value: "ALL", label: t("projects.filterAll"), count: workItems.length },
    {
      value: "Web",
      label: t("projects.filterWeb"),
      count: workItems.filter((p) => p.category === "Web").length,
    },
    {
      value: "UI/UX",
      label: t("projects.filterUiUx"),
      count: workItems.filter((p) => p.category === "UI/UX").length,
    },
    {
      value: "Mobile",
      label: t("projects.filterMobile"),
      count: workItems.filter((p) => p.category === "Mobile").length,
    },
  ];

  return (
    <section
      id="projects"
      className="w-full scroll-mt-16 border-b border-surface-light bg-main"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
        <div className="border-b border-surface-light pb-4 mb-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-textMain uppercase">
            <span className="font-mono text-primary mr-2">
              {t("projects.sectionNum")}
            </span>
            {t("projects.title")}
          </h2>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <p className="text-sm md:text-base text-textMuted max-w-xl leading-relaxed">
            {t("projects.subtitle")}
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const isSelected = activeFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(f.value)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-mono uppercase tracking-wider border rounded-md transition-colors ${
                    isSelected
                      ? "bg-primary text-white border-primary"
                      : "bg-main text-textMain border-[#D4D4D8] hover:bg-surface"
                  }`}
                >
                  {f.label} ({f.count})
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border border-surface-light bg-surface/40 p-10 text-center">
            <p className="font-mono text-sm text-textMuted">
              {t("projects.emptyCategory")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-light border border-surface-light">
            {filteredItems.map((project) => {
              const isFeatured =
                activeFilter === "ALL" && Boolean(project.featured);
              const hasGithub =
                Boolean(project.github) && project.github !== "#";
              const hasExternal =
                Boolean(project.external) && project.external !== "#";
              const hasFigma = Boolean(project.figma) && project.figma !== "#";

              return (
                <article
                  key={project.slug}
                  className={`bg-main p-6 flex flex-col justify-between gap-5 hover:bg-surface/40 transition-colors group ${
                    isFeatured ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                        {project.category} · {project.overline}
                      </span>
                      {project.date && (
                        <span className="font-mono text-[11px] text-textMuted tabular-nums">
                          {project.date}
                        </span>
                      )}
                    </div>

                    {project.image && (
                      <div className="relative w-full aspect-[16/9] overflow-hidden border border-surface-light bg-surface">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-semibold text-textMain leading-snug">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-textMuted leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-surface-light">
                    {project.techStack && project.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[11px] font-mono text-textMuted border border-[#D4D4D8] bg-main"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                      <div className="flex flex-wrap items-center gap-4">
                        {hasExternal && (
                          <a
                            href={project.external}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-semibold hover:underline underline-offset-4 py-1"
                          >
                            {t("projects.liveSite")} ↗
                          </a>
                        )}
                        {hasGithub && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-textMain hover:text-primary hover:underline underline-offset-4 py-1"
                          >
                            {t("projects.sourceCode")} ↗
                          </a>
                        )}
                        {hasFigma && (
                          <a
                            href={project.figma}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-textMain hover:text-primary hover:underline underline-offset-4 py-1"
                          >
                            {t("projects.viewFigma")} ↗
                          </a>
                        )}
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-textMain hover:text-primary font-semibold inline-flex items-center gap-1 py-1"
                      >
                        {t("projects.viewCaseStudy")}
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-wider text-textMuted hover:text-primary underline underline-offset-4 py-2"
          >
            {t("projects.analyticsLink")} ↗
          </Link>
        </div>
      </div>
    </section>
  );
};
