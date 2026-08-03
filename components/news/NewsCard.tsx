"use client";

import Link from "next/link";
import { Clock3 } from "lucide-react";

interface NewsCardProps {
  title: string;
  category: string;
  image: string;
  time: string;
  slug: string;
}

export default function NewsCard({
  title,
  category,
  image,
  time,
  slug,
}: NewsCardProps) {
  return (
    <Link
      href={`/news/${slug}`}
      className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:border-orange-500"
    >
      <div
        className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />

      <div className="p-6">

        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
          {category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-white transition group-hover:text-orange-400">
          {title}
        </h3>

        <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">

          <Clock3 size={16} />

          {time}

        </div>

      </div>

    </Link>
  );
}