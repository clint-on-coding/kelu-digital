"use client";

import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { useNews } from "@/hooks/useNews";

export default function EditorsPick() {
  const { articles, loading, error } = useNews();

  const editorsPicks = articles?.slice(0, 3) || [];

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Star className="text-orange-500" size={30} />

          <h2 className="text-4xl font-black text-white">
            Editor's Picks
          </h2>
        </div>
      </div>

      {loading && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          Loading editor's picks...
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-red-400">
          Failed to load editor's picks.
        </div>
      )}

      {!loading && !error && editorsPicks.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          No editor's picks available.
        </div>
      )}

      {!loading && !error && editorsPicks.length > 0 && (
        <div className="grid gap-8 lg:grid-cols-3">
          {editorsPicks.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:border-orange-500 hover:bg-slate-800"
            >
              <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                {article.category || "News"}
              </span>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {article.title}
              </h3>

              {article.description && (
                <p className="mt-4 leading-7 text-slate-400">
                  {article.description}
                </p>
              )}

              <div className="mt-8 flex items-center gap-2 text-orange-400">
                Read Article
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
