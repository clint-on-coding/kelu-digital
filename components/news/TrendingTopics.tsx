"use client";

import Link from "next/link";
import { TrendingUp, ArrowRight } from "lucide-react";

const trendingStories = [
  {
    title: "Kenya launches Africa's largest AI innovation hub",
    category: "Technology",
    slug: "kenya-ai-hub",
  },
  {
    title: "Manchester United agree record transfer",
    category: "Sports",
    slug: "man-united-transfer",
  },
  {
    title: "Bitcoin reaches a new all-time high",
    category: "Business",
    slug: "bitcoin-all-time-high",
  },
  {
    title: "African startups raise over $1 billion",
    category: "Business",
    slug: "african-startups-funding",
  },
  {
    title: "Scientists announce major climate breakthrough",
    category: "World",
    slug: "climate-breakthrough",
  },
];

export default function TrendingTopics() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">

      <div className="mb-8 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <TrendingUp className="text-orange-500" size={30} />

          <h2 className="text-4xl font-black text-white">
            Trending Stories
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

      <div className="space-y-5">

        {trendingStories.map((story, index) => (

          <Link
            key={story.slug}
            href={`/news/${story.slug}`}
            className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-orange-500 hover:bg-slate-800"
          >

            <div className="flex items-center gap-5">

              <span className="text-3xl font-black text-orange-500">
                {index + 1}
              </span>

              <div>

                <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                  {story.category}
                </span>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {story.title}
                </h3>

              </div>

            </div>

            <ArrowRight
              className="text-orange-400"
              size={22}
            />

          </Link>

        ))}

      </div>

    </section>
  );
}