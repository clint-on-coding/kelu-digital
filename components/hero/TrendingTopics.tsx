"use client";

import Link from "next/link";
import { TrendingUp, Hash } from "lucide-react";

const topics = [
  "AI",
  "Kenya",
  "Football",
  "Climate",
  "Politics",
  "Startups",
  "Music",
  "Business",
];

export default function TrendingTopics() {
  return (
    <section className="mx-auto mt-16 max-w-7xl px-6">

      <div className="mb-8 flex items-center gap-3">

        <TrendingUp
          className="text-orange-500"
          size={28}
        />

        <h2 className="text-3xl font-black text-white">
          Trending Now
        </h2>

      </div>

      <div className="flex flex-wrap gap-4">

        {topics.map((topic) => (

          <Link
            key={topic}
            href={`/search?q=${topic}`}
            className="group flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-6 py-3 transition duration-300 hover:border-orange-500 hover:bg-orange-500"
          >

            <Hash
              size={18}
              className="text-orange-400 group-hover:text-white"
            />

            <span className="font-medium text-slate-300 group-hover:text-white">
              {topic}
            </span>

          </Link>

        ))}

      </div>

    </section>
  );
}