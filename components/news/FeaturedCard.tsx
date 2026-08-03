"use client";

import Link from "next/link";
import { Clock3, ArrowRight } from "lucide-react";

interface FeaturedCardProps {
  title: string;
  category: string;
  image: string;
  description: string;
  time: string;
  slug: string;
}

export default function FeaturedCard({
  title,
  category,
  image,
  description,
  time,
  slug,
}: FeaturedCardProps) {
  return (
    <Link
      href={`/news/${slug}`}
      className="group block overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition hover:border-orange-500"
    >
      <div
        className="h-96 bg-cover bg-center transition duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      <div className="p-8">

        <span className="rounded-full bg-orange-500 px-4 py-1 text-sm font-bold text-white">
          {category}
        </span>

        <h2 className="mt-6 text-4xl font-black text-white group-hover:text-orange-400">
          {title}
        </h2>

        <p className="mt-5 text-lg leading-8 text-slate-400">
          {description}
        </p>

        <div className="mt-8 flex items-center justify-between">

          <div className="flex items-center gap-2 text-slate-400">

            <Clock3 size={18} />

            {time}

          </div>

          <div className="flex items-center gap-2 font-semibold text-orange-400">

            Read Story

            <ArrowRight size={18} />

          </div>

        </div>

      </div>
    </Link>
  );
}