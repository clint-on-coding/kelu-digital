"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <Link
        href="/news"
        className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-400"
      >
        Explore News
      </Link>

      <Link
        href="/live"
        className="flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 font-semibold text-white transition hover:border-blue-500"
      >
        <Play size={18} />
        Watch Live
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}