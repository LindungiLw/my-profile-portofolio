// app/projects/(dashboard)/page.tsx
"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { projects } from "@/data/projects";
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useLanguage } from "@/context/LanguageContext";

const emptySubscribe = () => () => {};

export default function OverviewPage() {
  const totalProjects = projects.length;
  const { t } = useLanguage();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [githubStats, setGithubStats] = useState<{
    repos: number;
    stars: number;
    totalCommits: number | null;
    limited: boolean;
  }>({
    repos: 0,
    stars: 0,
    totalCommits: 0,
    limited: false,
  });

  const [commitData, setCommitData] = useState<
    Array<{ name: string; val: number }>
  >([]);

  const [isLoadingGithub, setIsLoadingGithub] = useState(true);
  const [githubError, setGithubError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchMyInternalAPI() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = (await res.json()) as {
          repos?: number;
          stars?: number;
          totalCommits?: number | null;
          graphData?: Array<{ name: string; val: number }>;
          limited?: boolean;
        };

        if (!active) return;

        setGithubStats({
          repos: data.repos ?? 0,
          stars: data.stars ?? 0,
          totalCommits: data.totalCommits ?? null,
          limited: Boolean(data.limited),
        });

        setCommitData(data.graphData ?? []);
        setGithubError(false);
      } catch (error) {
        console.error("Failed to load /api/github:", error);
        if (active) setGithubError(true);
      } finally {
        if (active) setIsLoadingGithub(false);
      }
    }

    void fetchMyInternalAPI();
    return () => {
      active = false;
    };
  }, []);

  const chartData = [
    {
      name: "Web",
      value: projects.filter((p) => p.category === "Web").length,
      color: "#F0C896",
    },
    {
      name: "Mobile",
      value: projects.filter((p) => p.category === "Mobile").length,
      color: "#5EEAD4",
    },
    {
      name: "UI/UX",
      value: projects.filter((p) => p.category === "UI/UX").length,
      color: "#93C5FD",
    },
    {
      name: t("dashboard.licenses"),
      value: projects.filter((p) => p.category === "Licenses").length,
      color: "#FCA5A5",
    },
  ].filter((item) => item.value > 0);

  if (!isClient) {
    return <div className="min-h-[400px]" />;
  }

  return (
    <div className="space-y-10 pb-12">
      <div className="border-b border-surface-light pb-4">
        <h1 className="text-3xl md:text-4xl font-bold text-textMain mb-2">
          {t("overview.title")}
        </h1>
        <p className="text-textMuted text-sm font-mono">
          {t("overview.subtitle1")}
          <span className="text-primary font-semibold tabular-nums">
            {totalProjects}
          </span>
          {t("overview.subtitle2")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl glass-panel p-6 md:p-8 flex flex-col justify-between">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
            <div>
              <h2 className="text-textMain text-lg font-bold">
                {t("overview.githubStatus")}
              </h2>
              <p className="text-textMuted text-xs mt-1">
                {t("overview.githubCommitsSub")}
              </p>
            </div>

            <div className="flex gap-5 md:gap-6 rounded-xl glass-inset px-4 py-3">
              <div className="text-center">
                <span className="text-primary font-mono text-xl font-bold tabular-nums">
                  {isLoadingGithub
                    ? "..."
                    : githubStats.totalCommits !== null
                      ? githubStats.totalCommits
                      : "N/A"}
                </span>
                <p className="text-textMuted text-[10px] uppercase tracking-wider mt-1">
                  {t("overview.allTimeCommits")}
                </p>
              </div>
              <div className="text-center border-l border-surface-light pl-5 md:pl-6">
                <span className="text-textMain font-mono text-xl font-bold tabular-nums">
                  {isLoadingGithub ? "..." : githubStats.repos}
                </span>
                <p className="text-textMuted text-[10px] uppercase tracking-wider mt-1">
                  {t("overview.repos")}
                </p>
              </div>
              <div className="text-center border-l border-surface-light pl-5 md:pl-6">
                <span className="text-textMain font-mono text-xl font-bold tabular-nums">
                  {isLoadingGithub ? "..." : githubStats.stars}
                </span>
                <p className="text-textMuted text-[10px] uppercase tracking-wider mt-1">
                  {t("overview.stars")}
                </p>
              </div>
            </div>
          </div>

          {githubError ? (
            <div className="h-[224px] w-full flex items-center justify-center rounded-xl glass-inset text-xs font-mono text-textMuted px-4 text-center">
              {t("overview.githubError")}
            </div>
          ) : githubStats.limited || commitData.length === 0 ? (
            <div className="h-[224px] w-full flex items-center justify-center rounded-xl glass-inset text-xs font-mono text-textMuted px-6 text-center">
              {isLoadingGithub
                ? "..."
                : t("overview.githubFallbackNotice")}
            </div>
          ) : (
            <div className="h-[224px] w-full font-mono text-[10px]">
              <ResponsiveContainer width="100%" height={224} minWidth={1}>
                <AreaChart data={commitData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255, 245, 235, 0.12)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#D8CFC6"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(33, 28, 25, 0.94)",
                      border: "1px solid rgba(255, 245, 235, 0.18)",
                      borderRadius: "12px",
                      color: "#F5F1EC",
                    }}
                    itemStyle={{ color: "#F0C896" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="val"
                    stroke="#F0C896"
                    fill="url(#colorValWarm)"
                    fillOpacity={1}
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient
                      id="colorValWarm"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#F0C896" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#F0C896" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          <a
            href="https://github.com/LindungiLw"
            target="_blank"
            rel="noreferrer"
            className="mt-6 pt-4 border-t border-surface-light flex items-center justify-center gap-1.5 text-xs font-mono text-textMuted hover:text-primary transition-colors"
          >
            {t("overview.exploreGithub")} ↗
          </a>
        </div>

        <div className="rounded-2xl glass-panel p-8 flex flex-col items-center">
          <h2 className="text-textMain font-bold w-full mb-1">
            {t("overview.workspaceMix")}
          </h2>
          <p className="text-textMuted text-xs w-full mb-8">
            {t("overview.workspaceMixSub")}
          </p>

          <div className="relative">
            <PieChart width={160} height={160}>
              <Pie
                data={chartData}
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
                stroke="rgba(37, 32, 29, 0.85)"
                strokeWidth={2}
                paddingAngle={3}
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(33, 28, 25, 0.94)",
                  border: "1px solid rgba(255, 245, 235, 0.18)",
                  borderRadius: "12px",
                  color: "#F5F1EC",
                }}
                itemStyle={{ color: "#F5F1EC" }}
              />
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold font-mono tabular-nums text-textMain">
                {totalProjects}
              </span>
              <span className="text-[10px] text-textMuted tracking-widest uppercase mt-1">
                {t("overview.items")}
              </span>
            </div>
          </div>

          <div className="mt-8 w-full space-y-3">
            {chartData.map((item) => (
              <div
                key={item.name}
                className="flex justify-between items-center text-xs font-mono"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-textMuted">{item.name}</span>
                </div>
                <span className="text-textMain font-bold tabular-nums">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
