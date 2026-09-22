"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Article {
  title: string;
  slug: string;
  source: string;
  description: string | null;
  published_at: string | null;
  image_url: string | null;
  category: string | null;
}

export default function FeaturedStory() {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeaturedStory() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/articles"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch articles");
        }

        const data = await response.json();

        if (data.articles?.length > 0) {
          setArticle(data.articles[0]);
        }
      } catch (error) {
        console.error("Failed to load featured story:", error);
      } finally {
        setLoading(false);
      }
    }

    loadFeaturedStory();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
          Loading featured story...
        </div>
      </section>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-black text-white">
          Featured Story
        </h2>

        <Link
          href="/news"
          className="flex items-center gap-2 text-orange-400 hover:text-orange-300"
        >
          View All
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">

        {article.image_url ? (
          <div className="h-[420px] overflow-hidden">
            <img
              src={article.image_url}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-[420px] items-center justify-center bg-gradient-to-br from-blue-700 via-slate-900 to-orange-500">
            <span className="text-2xl font-bold text-white">
              Kelu Digital
            </span>
          </div>
        )}

        <div className="p-8">
          <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
            {article.category || "NEWS"}
          </span>

          <h3 className="mt-6 text-4xl font-black text-white">
            {article.title}
          </h3>

          {article.description && (
            <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-400">
              {article.description}
            </p>
          )}

          <div className="mt-8 flex items-center gap-3 text-slate-500">
            <Clock3 size={18} />

            <span>
              {article.published_at
                ? new Date(article.published_at).toLocaleString()
                : "Recently"}
            </span>

            <span>•</span>

            <span>{article.source}</span>
          </div>

          <Link
            href={`/news/${article.slug}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-400"
          >
            Read Full Story
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}