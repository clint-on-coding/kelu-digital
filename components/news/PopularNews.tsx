"use client";

import Link from "next/link";
import { Eye, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

interface Article {
  title: string;
  slug: string;
}

interface TrendingItem {
  article_slug: string;
  views: number;
  reactions: number;
  comments: number;
  saves: number;
  shares: number;
  trending_score: number;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function PopularNews() {
  const [popularNews, setPopularNews] = useState<
    Array<{
      title: string;
      slug: string;
      views: number;
      score: number;
    }>
  >([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPopularNews() {
      try {
        const [articlesResponse, trendingResponse] = await Promise.all([
          fetch(`${API_URL}/api/articles`),
          fetch(`${API_URL}/api/trending`),
        ]);

        if (!articlesResponse.ok || !trendingResponse.ok) {
          throw new Error("Failed to load popular news");
        }

        const articlesData: { articles: Article[] } =
          await articlesResponse.json();

        const trendingData: { trending: TrendingItem[] } =
          await trendingResponse.json();

        const articleMap = new Map(
          articlesData.articles.map((article) => [
            article.slug,
            article,
          ])
        );

        const combined = trendingData.trending
          .map((item) => {
            const article = articleMap.get(item.article_slug);

            if (!article) {
              return null;
            }

            return {
              title: article.title,
              slug: article.slug,
              views: item.views,
              score: item.trending_score,
            };
          })
          .filter(
            (
              item
            ): item is {
              title: string;
              slug: string;
              views: number;
              score: number;
            } => item !== null
          )
          .sort((a, b) => b.score - a.score)
          .slice(0, 5);

        setPopularNews(combined);
      } catch (error) {
        console.error("Failed to load popular news:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPopularNews();
  }, []);

  function formatViews(views: number) {
    if (views >= 1_000_000) {
      return `${(views / 1_000_000).toFixed(1)}M`;
    }

    if (views >= 1_000) {
      return `${(views / 1_000).toFixed(1)}K`;
    }

    return views.toString();
  }

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Eye className="text-orange-500" size={30} />

          <h2 className="text-4xl font-black text-white">
            Most Read
          </h2>
        </div>

        <Link
          href="/trending"
          className="flex items-center gap-2 text-orange-400 hover:text-orange-300"
        >
          View All
          <ArrowRight size={18} />
        </Link>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          Loading reader activity...
        </div>
      ) : popularNews.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          Most Read will appear here as readers interact with stories.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {popularNews.map((story, index) => (
            <Link
              key={story.slug}
              href={`/news/${story.slug}`}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-orange-500 hover:bg-slate-800"
            >
              <div className="flex items-center justify-between">
                <span className="text-5xl font-black text-slate-700">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2 text-orange-400">
                  <Eye size={18} />
                  <span>{formatViews(story.views)}</span>
                </div>
              </div>

              <h3 className="mt-6 text-xl font-bold text-white">
                {story.title}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
