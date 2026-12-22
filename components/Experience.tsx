// components/Experience.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface ExperienceItem {
  id: number;
  date: string;
  company: string;
  role: string;
  tags: string[];
  descriptions: string[];
  relatedLinks?: { title: string; meta: string; href: string }[];
}

export const Experience = () => {
  const { t } = useLanguage();

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      date: t("experience.job1_date"),
      company: "KeyTech Learning",
      role: t("experience.job1_role"),
      tags: ["Project Management", "Web Migration", "Mobile Deployment"],
      descriptions: [t("experience.job1_desc1"), t("experience.job1_desc2")],
    },
    {
      id: 2,
      date: t("experience.job2_date"),
      company: "JIU AI Research Club",
      role: t("experience.job2_role"),
      tags: ["AI Research", "Team Leadership", "SNU Liaison"],
      descriptions: [t("experience.job2_desc1"), t("experience.job2_desc2")],
    },
    {
      id: 3,
      date: t("experience.job3_date"),
      company: "LODEXI",
      role: t("experience.job3_role"),
      tags: ["Laravel", "PostgreSQL (pgvector)", "Multi-Tenant RAG"],
      descriptions: [t("experience.job3_desc1"), t("experience.job3_desc2")],
      relatedLinks: [
        {
          title: "lodexi.site (Live Platform)",
          meta: "MULTI-TENANT RAG CONTROL PLANE",
          href: "https://lodexi.site",
        },
        {
          title: "LODEXI Case Overview",
          meta: "ARCHITECTURE & DETAILS",
          href: "/projects/lodexi-ai-knowledge-platform",
        },
      ],
    },
    {
      id: 4,
      date: t("experience.job4_date"),
      company: "JIU Staff Portal",
      role: t("experience.job4_role"),
      tags: ["Full-Stack Web", "Role Management", "Superadmin RBAC"],
      descriptions: [t("experience.job4_desc1"), t("experience.job4_desc2")],
      relatedLinks: [
        {
          title: "JIU Staff Portal Case Overview",
          meta: "UNIVERSITY SYSTEM",
          href: "/projects/jiu-staff-portal",
        },
      ],
    },
    {
      id: 5,
      date: t("experience.job5_date"),
      company: "JIU Library",
      role: t("experience.job5_role"),
      tags: ["Web Development", "Attendance System", "Operations"],
      descriptions: [t("experience.job5_desc1"), t("experience.job5_desc2")],
      relatedLinks: [
        {
          title: "library.jiu.ac (Live Site)",
          meta: "DIGITAL LIBRARY PORTAL",
          href: "https://library.jiu.ac/",
        },
        {
          title: "JIU Library Case Overview",
          meta: "ARCHITECTURE & DETAILS",
          href: "/projects/jiu-library-website",
        },
      ],
    },
    {
      id: 6,
      date: t("experience.job6_date"),
      company: "UNESCO UNITWIN Design Sprint Camp",
      role: t("experience.job6_role"),
      tags: ["Figma", "UI/UX Design", "Design Sprint"],
      descriptions: [t("experience.job6_desc1"), t("experience.job6_desc2")],
      relatedLinks: [
        {
          title: "Smart Home Mobile Application Prototype",
          meta: "FIGMA PROTOTYPE",
          href: "/projects/smart-home",
        },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="w-full scroll-mt-16 border-b border-surface-light bg-main"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
        <div className="border-b border-surface-light pb-4 mb-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-textMain uppercase">
            <span className="font-mono text-primary mr-2">
              {t("experience.sectionNum")}
            </span>
            {t("experience.title")}
          </h2>
        </div>

        <div className="divide-y divide-surface-light">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-2 font-mono text-xs text-textMuted tabular-nums pt-1">
                {exp.date}
              </div>

              <div className="md:col-span-4 space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-textMain leading-snug">
                    {exp.company}
                  </h3>
                  <p className="text-sm text-primary font-medium mt-0.5">
                    {exp.role}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] font-mono text-textMuted border border-[#D4D4D8] rounded-full bg-main"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-6 space-y-4">
                <ul className="space-y-2 text-sm md:text-[15px] text-textMuted leading-relaxed">
                  {exp.descriptions.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>

                {exp.relatedLinks && exp.relatedLinks.length > 0 && (
                  <div className="border border-surface-light bg-surface/40 divide-y divide-surface-light">
                    {exp.relatedLinks.map((item) => {
                      const isExternal = item.href.startsWith("http");
                      const itemClassName =
                        "flex items-center justify-between gap-4 px-4 py-3 hover:bg-surface transition-colors group";
                      const content = (
                        <>
                          <div>
                            <p className="text-sm font-medium text-textMain group-hover:text-primary transition-colors">
                              {item.title}
                            </p>
                            <p className="font-mono text-[10px] tracking-wider text-textMuted uppercase mt-0.5">
                              {item.meta}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-primary"
                          >
                            ↗
                          </span>
                        </>
                      );

                      return isExternal ? (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={itemClassName}
                        >
                          {content}
                        </a>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={itemClassName}
                        >
                          {content}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
