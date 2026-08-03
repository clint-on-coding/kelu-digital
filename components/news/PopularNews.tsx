"use client";

import Link from "next/link";
import { Eye, ArrowRight } from "lucide-react";

const popularNews = [
  {
    title: "Kenya's AI revolution transforms education",
    views: "1.8M",
    slug: "kenya-ai-education",
  },
  {
    title: "Premier League transfer shocks fans",
    views: "1.5M",
    slug: "premier-league-transfer",
  },
  {
    title: "Bitcoin crosses another major milestone",
    views: "1.2M",
    slug: "bitcoin-milestone",
  },
  {
    title: "Africa becomes the fastest-growing tech hub",
    views: "950K",
    slug: "africa-tech-hub",
  },
  {
    title: "Scientists discover promising medical breakthrough",
    views: "870K",
    slug: "medical-breakthrough",
  },
];

export default function PopularNews() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">

      <div className="mb-8 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Eye
            className="text-orange-500"
            size={30}
          />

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

      <div className="grid gap-6 md:grid-cols-2">

        {popularNews.map((story, index) => (

          <Link
            key={story.slug}
            href={`/news/${story.slug}`}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-orange-500 hover:bg-slate-800"
          >

            <div className="flex items-center justify-between">

              <span className="text-5xl font-black text-slate-700">
                0{index + 1}
              </span>

              <div className="flex items-center gap-2 text-orange-400">

                <Eye size={18} />

                <span>{story.views}</span>

              </div>

            </div>

            <h3 className="mt-6 text-xl font-bold text-white">
              {story.title}
            </h3>

          </Link>

        ))}

      </div>

    </section>
  );
}