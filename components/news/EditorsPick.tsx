"use client";

import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

const editorsPicks = [
  {
    title: "How AI is reshaping journalism across Africa",
    category: "Technology",
    description:
      "An in-depth look at how artificial intelligence is transforming the future of news reporting.",
    slug: "ai-journalism-africa",
  },
  {
    title: "The rise of Kenya's startup ecosystem",
    category: "Business",
    description:
      "From Nairobi to the world—how Kenyan startups are attracting global investors.",
    slug: "kenya-startups",
  },
  {
    title: "The future of football analytics",
    category: "Sports",
    description:
      "AI, data and performance analysis are changing the beautiful game forever.",
    slug: "football-analytics",
  },
];

export default function EditorsPick() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">

      <div className="mb-8 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Star
            className="text-orange-500"
            size={30}
          />

          <h2 className="text-4xl font-black text-white">
            Editor's Picks
          </h2>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {editorsPicks.map((article) => (

          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:border-orange-500 hover:bg-slate-800"
          >

            <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
              {article.category}
            </span>

            <h3 className="mt-6 text-2xl font-bold text-white">
              {article.title}
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              {article.description}
            </p>

            <div className="mt-8 flex items-center gap-2 text-orange-400">

              Read Article

              <ArrowRight size={18} />

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}