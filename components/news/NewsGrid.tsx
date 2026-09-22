"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

type Article = {
  title: string;
  category?: string | null;
  image_url?: string | null;
  published_at?: string | null;
  slug: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function NewsGrid() {
  const [news, setNews] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      try {
        const response = await fetch(`${API_URL}/api/articles`);

        if (!response.ok) {
          throw new Error("Failed to fetch articles");
        }

        const data = await response.json();

        setNews(data.articles || data);
      } catch (error) {
        console.error("Failed to load latest news:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  function formatTime(date?: string | null) {
    if (!date) return "Recently";

    const published = new Date(date);

    if (Number.isNaN(published.getTime())) {
      return "Recently";
    }

    const diff = Date.now() - published.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

    const days = Math.floor(hours / 24);

    return `${days} day${days === 1 ? "" : "s"} ago`;
  }

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl font-black text-white">
          Latest News
        </h2>

        <p className="text-slate-400">
          Updated every minute
        </p>
      </div>

      {loading ? (
        <div className="py-10 text-center text-slate-400">
          Loading latest news...
        </div>
      ) : news.length === 0 ? (
        <div className="py-10 text-center text-slate-400">
          No news available right now.
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {news.slice(0, 6).map((article) => (
            <NewsCard
              key={article.slug}
              title={article.title}
              category={article.category || "News"}
              image={
                article.image_url ||
                "https://picsum.photos/600/400?random=20"
              }
              time={formatTime(article.published_at)}
              slug={article.slug}
            />
          ))}
        </div>
      )}
    </section>
  );
}
