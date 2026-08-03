"use client";

import Link from "next/link";
import { Clock3, ArrowRight } from "lucide-react";

const latestNews = [
  {
    title: "Kenya unveils AI-powered education initiative",
    category: "Technology",
    time: "2 min ago",
    slug: "kenya-ai-education",
  },
  {
    title: "CAF announces new Champions League format",
    category: "Sports",
    time: "10 min ago",
    slug: "caf-new-format",
  },
  {
    title: "African startups attract record investment",
    category: "Business",
    time: "18 min ago",
    slug: "african-startups",
  },
  {
    title: "Scientists discover promising malaria vaccine breakthrough",
    category: "Health",
    time: "27 min ago",
    slug: "malaria-breakthrough",
  },
  {
    title: "Global climate summit reaches new agreement",
    category: "World",
    time: "40 min ago",
    slug: "climate-summit",
  },
];

export default function LatestNews() {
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

        {latestNews.map((news, index) => (
          <Link
            key={news.slug}
            href={`/news/${news.slug}`}
            className={`block p-6 transition hover:bg-slate-800 ${
              index !== latestNews.length - 1
                ? "border-b border-slate-800"
                : ""
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">

              <div>

                <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                  {news.category}
                </span>

                <h3 className="mt-4 text-xl font-bold text-white hover:text-orange-400">
                  {news.title}
                </h3>

              </div>

              <div className="mt-4 flex items-center gap-2 text-slate-400 md:mt-0">

                <Clock3 size={16} />

                {news.time}

              </div>

            </div>
          </Link>
        ))}

      </div>

    </section>
  );
}