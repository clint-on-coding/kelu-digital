"use client";

import Link from "next/link";
import { Clock3, ArrowRight } from "lucide-react";
import { useNews } from "@/hooks/useNews";

export default function LatestNews() {
  const { articles, loading, error } = useNews();

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl font-black text-white">
          Latest News
        </h2>

        <Link
          href="/news"
          className="flex items-center gap-2 text-orange-400 hover:text-orange-300"
        >
          View All
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900">
        {loading && (
          <div className="p-8 text-center text-slate-400">
            Loading latest news...
          </div>
        )}

        {error && (
          <div className="p-8 text-center text-red-400">
            {error}
          </div>
        )}

        {!loading && !error && articles.length === 0 && (
          <div className="p-8 text-center text-slate-400">
            No news available.
          </div>
        )}

        {!loading &&
          !error &&
          articles.slice(0, 5).map((article, index) => (
            <a
              key={article.url}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block p-6 transition hover:bg-slate-800 ${
                index !== Math.min(articles.length, 5) - 1
                  ? "border-b border-slate-800"
                  : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {article.category || "News"}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-white hover:text-orange-400">
                    {article.title}
                  </h3>

                  {article.source && (
                    <p className="mt-2 text-sm text-slate-500">
                      {article.source}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2 text-slate-400 md:mt-0">
                  <Clock3 size={16} />

                  {article.published_at
                    ? new Date(article.published_at).toLocaleString()
                    : "Recently"}
                </div>
              </div>
            </a>
          ))}
      </div>
    </section>
  );
}