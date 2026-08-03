"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";

export default function FeaturedStory() {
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

        {/* Placeholder Image */}

        <div className="flex h-[420px] items-center justify-center bg-gradient-to-br from-blue-700 via-slate-900 to-orange-500">

          <span className="text-2xl font-bold text-white">
            AI Featured Image
          </span>

        </div>

        <div className="p-8">

          <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
            BREAKING
          </span>

          <h3 className="mt-6 text-4xl font-black text-white">
            Kenya is becoming Africa's fastest growing AI innovation hub.
          </h3>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-400">
            This story is placeholder content. In the final version,
            Kelu Digital will fetch verified stories from trusted sources,
            summarize them using AI, assign a confidence score, and
            generate supporting visuals automatically.
          </p>

          <div className="mt-8 flex items-center gap-3 text-slate-500">

            <Clock3 size={18} />

            <span>5 minutes ago</span>

          </div>

        </div>

      </div>

    </section>
  );
}