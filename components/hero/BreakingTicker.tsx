"use client";

import { Radio } from "lucide-react";

const headlines = [
  "Kenya launches Africa's largest AI innovation hub",
  "Arsenal complete record signing ahead of new season",
  "OpenAI unveils next-generation newsroom tools",
  "Bitcoin surges as global markets rally",
  "Kelu Digital introduces AI Confidence Score",
];

export default function BreakingTicker() {
  return (
    <section className="border-y border-slate-800 bg-slate-900/70 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-7xl items-center overflow-hidden px-6">

        {/* Live Badge */}
        <div className="mr-6 flex shrink-0 items-center gap-2 rounded-full bg-red-500 px-4 py-1 text-sm font-bold text-white">
          <Radio size={16} />
          LIVE
        </div>

        {/* Headlines */}
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-[ticker_30s_linear_infinite] inline-flex gap-12">
            {headlines.map((headline, index) => (
              <span
                key={index}
                className="text-sm text-slate-300"
              >
                🔹 {headline}
              </span>
            ))}

            {/* Duplicate for smooth scrolling */}
            {headlines.map((headline, index) => (
              <span
                key={`duplicate-${index}`}
                className="text-sm text-slate-300"
              >
                🔹 {headline}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}