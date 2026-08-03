"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const relatedArticles = [
  {
    title: "How AI is changing classrooms in Africa",
    slug: "ai-classrooms-africa",
    category: "Technology",
  },
  {
    title: "Kenya's digital economy continues to grow",
    slug: "kenya-digital-economy",
    category: "Business",
  },
  {
    title: "New innovations shaping the future of media",
    slug: "future-media-innovation",
    category: "Technology",
  },
];

export default function RelatedNews() {
  return (
    <section className="mt-16">

      <h2 className="mb-8 text-3xl font-black text-white">
        Related Articles
      </h2>

      <div className="grid gap-6 md:grid-cols-3">

        {relatedArticles.map((article) => (

          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-orange-500 hover:bg-slate-800"
          >

            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
              {article.category}
            </span>

            <h3 className="mt-5 text-xl font-bold text-white">
              {article.title}
            </h3>

            <div className="mt-6 flex items-center gap-2 text-orange-400">

              Read More

              <ArrowRight size={18} />

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}