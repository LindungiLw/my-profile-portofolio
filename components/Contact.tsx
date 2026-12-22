// components/Contact.tsx
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";
import { useLanguage } from "@/context/LanguageContext";
import { supabase } from "@/utils/supabase";

interface CommentRow {
  id: number | string;
  name: string;
  message: string;
  rating: number | null;
  likes?: number;
  created_at?: string;
}

async function queryLatestComments(): Promise<{
  rows: CommentRow[];
  failed: boolean;
}> {
  if (!supabase) return { rows: [], failed: false };
  const { data, error } = await supabase
    .from("comments")
    .select("id, name, message, rating, created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  if (error || !data) return { rows: [], failed: true };
  return { rows: data as CommentRow[], failed: false };
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? "var(--accent-primary)" : "none"}
    stroke={filled ? "var(--accent-primary)" : "var(--border-strong)"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="w-5 h-5 transition-colors"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const Contact = () => {
  const [user, setUser] = useState<User | null>(null);
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(Boolean(supabase));
  const [commentsError, setCommentsError] = useState(false);
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active) setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setUser(session?.user ?? null);
    });

    queryLatestComments().then(({ rows, failed }) => {
      if (!active) return;
      setComments(rows);
      setCommentsError(failed);
      setIsLoadingComments(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleGoogleLogin = async () => {
    if (!supabase) {
      setFeedback({ type: "error", text: t("contact.unavailable") });
      return;
    }
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/#contact` },
    });
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!supabase) {
      setFeedback({ type: "error", text: t("contact.unavailable") });
      return;
    }
    if (!user) {
      setFeedback({ type: "error", text: t("contact.alertLogin") });
      return;
    }

    const trimmed = message.trim();
    if (!trimmed) {
      setFeedback({ type: "error", text: t("contact.alertEmpty") });
      return;
    }

    setIsSending(true);
    const googleName =
      (typeof user.user_metadata?.full_name === "string" &&
        user.user_metadata.full_name) ||
      t("contact.anonymous");

    const { error } = await supabase
      .from("comments")
      .insert([{ name: googleName, message: trimmed, rating, likes: 0 }]);

    if (!error) {
      setFeedback({
        type: "success",
        text: `${t("contact.alertSuccess1")}${rating}${t("contact.alertSuccess2")}`,
      });
      setMessage("");
      setRating(5);
      const { rows, failed } = await queryLatestComments();
      if (!failed) {
        setComments(rows);
        setCommentsError(false);
      }
    } else {
      setFeedback({ type: "error", text: t("contact.alertFail") });
    }
    setIsSending(false);
  };

  const avatarUrl =
    typeof user?.user_metadata?.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : null;
  const fullName =
    (typeof user?.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name) ||
    t("contact.anonymous");

  const channels = [
    {
      label: t("contact.emailLabel"),
      value: "rahmalindungilaowo380@gmail.com",
      href: "mailto:rahmalindungilaowo380@gmail.com",
      external: false,
    },
    {
      label: t("contact.phoneLabel"),
      value: "+62 822-1637-5651",
      href: "tel:+6282216375651",
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/rahma-lindungi-laowo-4aa49a349",
      href: "https://www.linkedin.com/in/rahma-lindungi-laowo-4aa49a349/",
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/LindungiLw",
      href: "https://github.com/LindungiLw",
      external: true,
    },
    {
      label: "Instagram",
      value: "@lindungi05",
      href: "https://www.instagram.com/lindungi05?igsh=ZWdzYXNmbzBjM2Zq",
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="w-full scroll-mt-16 border-b border-surface-light bg-main"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
        <div className="border-b border-surface-light pb-4 mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-textMain uppercase">
            <span className="font-mono text-primary mr-2">
              {t("contact.sectionNum")}
            </span>
            {t("contact.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-base text-textMuted leading-relaxed">
              {t("contact.description")}
            </p>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-textMuted mb-3">
                {t("contact.channelsHeading")}
              </h3>
              <div className="border-t border-surface-light divide-y divide-surface-light">
                {channels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="py-4 flex items-center justify-between gap-4 hover:bg-surface/50 px-2 -mx-2 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted">
                        {ch.label}
                      </p>
                      <p className="text-sm font-medium text-textMain group-hover:text-primary truncate transition-colors mt-0.5">
                        {ch.value}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-textMuted group-hover:text-primary flex-shrink-0"
                    >
                      ↗
                    </span>
                  </a>
                ))}
                <div className="py-4 px-2 -mx-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-textMuted">
                    {t("contact.locationLabel")}
                  </p>
                  <p className="text-sm font-medium text-textMain mt-0.5">
                    Bekasi, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visitor Reviews */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-surface-light bg-main p-6 md:p-8">
              {!supabase ? (
                <p className="text-textMuted text-xs font-mono">
                  {t("contact.unavailable")}
                </p>
              ) : !user ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-textMain">
                    {t("contact.leaveReview")}
                  </h3>
                  <p className="text-sm text-textMuted">
                    {t("contact.loginPrompt")}
                  </p>
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="min-h-[44px] px-5 py-2.5 border border-[#71717A] bg-main hover:bg-surface text-textMain text-xs font-mono font-semibold uppercase tracking-wider rounded-md transition-colors"
                  >
                    {t("contact.btnComment")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-surface-light">
                    <div className="flex items-center gap-3">
                      {avatarUrl ? (
                        <Image
                          src={avatarUrl}
                          alt={fullName}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full border border-surface-light object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full border border-surface-light bg-surface flex items-center justify-center text-primary font-mono text-sm font-bold">
                          {fullName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-textMain">
                          {fullName}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                          {t("contact.verified")}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="min-h-[40px] px-3 text-xs font-mono text-textMuted hover:text-textMain transition-colors"
                    >
                      {t("contact.logout")}
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-textMuted">
                      {t("contact.rating")}
                    </span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          aria-label={`${t("contact.rateStarPrefix")} ${num} ${t("contact.rateStarSuffix")}`}
                          aria-pressed={num <= rating}
                          onClick={() => setRating(num)}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded hover:bg-surface transition-colors"
                        >
                          <StarIcon filled={num <= rating} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-review-message"
                      className="block font-mono text-xs uppercase tracking-wider text-textMuted mb-2"
                    >
                      {t("contact.messageLabel")}
                    </label>
                    <textarea
                      id="visitor-review-message"
                      rows={3}
                      maxLength={500}
                      placeholder={t("contact.placeholder")}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-main border border-[#A1A1AA] rounded-md p-3 text-sm text-textMain placeholder:text-textMuted/70 focus:border-primary resize-none"
                    />
                  </div>

                  {feedback && (
                    <p
                      role="status"
                      className={`text-xs font-mono px-3 py-2 border rounded ${
                        feedback.type === "success"
                          ? "text-primary bg-surface border-primary/40"
                          : "text-[#991B1B] bg-[#FEF2F2] border-[#FCA5A5]"
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full min-h-[44px] bg-primary hover:bg-secondary text-white font-mono text-xs font-semibold uppercase tracking-wider rounded-md transition-colors disabled:opacity-50"
                  >
                    {isSending
                      ? t("contact.btnSending")
                      : t("contact.btnSubmit")}
                  </button>
                </form>
              )}
            </div>

            <div className="border border-surface-light bg-surface/30 p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-textMuted">
                {t("contact.recentReviewsHeading")}
              </h3>

              {isLoadingComments ? (
                <p className="text-xs font-mono text-textMuted">
                  {t("contact.loadingReviews")}
                </p>
              ) : commentsError ? (
                <p className="text-xs font-mono text-[#991B1B]">
                  {t("contact.errorReviews")}
                </p>
              ) : comments.length > 0 ? (
                <div className="divide-y divide-surface-light">
                  {comments.slice(0, 3).map((comment) => (
                    <div key={comment.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm text-textMain leading-relaxed">
                        &ldquo;{comment.message}&rdquo;
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-2 font-mono text-[11px] text-textMuted">
                        <span className="font-semibold text-primary truncate">
                          {comment.name}
                        </span>
                        <span className="tabular-nums">
                          {comment.rating || 5} / 5
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-textMuted">
                  {t("contact.waiting")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
