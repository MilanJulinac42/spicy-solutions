"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Phone, Sparkles, Layers, Globe, LayoutDashboard } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { formatDateSr } from "@/lib/formatDate";

/**
 * Blog index grouped by service. Categories are told apart by icon and label,
 * not colour — one accent across the whole site. Posts are a plain reading
 * list; the newest one is set larger, so it's clear where to start.
 */

type Category = {
  id: string;
  label: string;
  icon: typeof MessageSquare;
};

const CATEGORIES: Category[] = [
  { id: "websites", label: "Sajtovi", icon: Globe },
  { id: "enterprise", label: "Poslovni sistemi", icon: LayoutDashboard },
  { id: "chatbot", label: "AI na sajtu", icon: MessageSquare },
  { id: "voice", label: "AI na telefonu", icon: Phone },
  { id: "aiIntegrations", label: "AI automatizacija", icon: Sparkles },
];

const FALLBACK: Category = { id: "ostalo", label: "Ostalo", icon: Layers };

const chipBase = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer";

function categoryOf(post: PostMeta): Category {
  return CATEGORIES.find((c) => c.id === post.service) ?? FALLBACK;
}

export function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [active, setActive] = useState<string>("sve");

  // Only offer filters that actually have posts behind them.
  const available = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => {
      const id = categoryOf(p).id;
      counts.set(id, (counts.get(id) ?? 0) + 1);
    });
    return [...CATEGORIES, FALLBACK]
      .filter((c) => counts.has(c.id))
      .map((c) => ({ ...c, count: counts.get(c.id)! }));
  }, [posts]);

  const visible = useMemo(
    () => (active === "sve" ? posts : posts.filter((p) => categoryOf(p).id === active)),
    [posts, active]
  );

  return (
    <>
      {/* Filters */}
      {available.length > 1 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActive("sve")}
            className={`${chipBase} ${active === "sve" ? "btn-metal" : "btn-matte text-foreground-secondary"}`}
          >
            Sve teme
            <span className="opacity-90">{posts.length}</span>
          </button>

          {available.map((c) => {
            const Icon = c.icon;
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`${chipBase} ${isActive ? "btn-metal" : "btn-matte text-foreground-secondary"}`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "" : "text-spicy-300"}`} />
                {c.label}
                <span className="opacity-90">{c.count}</span>
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="border-b border-dashed border-[#4A443E]"
        >
          {visible.map((post, i) => (
            <PostRow key={post.slug} post={post} first={i === 0} />
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function PostRow({ post, first }: { post: PostMeta; first: boolean }) {
  const c = categoryOf(post);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-x-10 gap-y-3 border-t border-dashed border-[#4A443E] py-8 md:grid-cols-[13rem_1fr] md:py-10"
    >
      <p className="font-mono text-[13px] leading-relaxed text-foreground-muted">
        <time dateTime={post.date}>{formatDateSr(post.date)}</time>
        <span className="md:hidden"> · </span>
        <span className="text-spicy-300 md:block">{c.label}</span>
        <span className="md:hidden"> · </span>
        <span className="md:block">{post.readingMinutes} min čitanja</span>
      </p>
      <div>
        <h2
          className={`max-w-3xl text-balance font-semibold leading-tight text-foreground transition-colors group-hover:text-spicy-300 ${
            first ? "text-3xl md:text-[2.6rem]" : "text-xl md:text-2xl"
          }`}
        >
          {post.title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground-muted">{post.description}</p>
      </div>
    </Link>
  );
}
