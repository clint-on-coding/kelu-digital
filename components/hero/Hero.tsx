"use client";

import { Sparkles, Globe2 } from "lucide-react";
import SearchBar from "./SearchBar";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <div className="mb-8 flex items-center gap-3 rounded-full border border-blue-500/30 bg-slate-900/70 px-6 py-3 backdrop-blur">

          <Sparkles
            className="text-orange-400"
            size={18}
          />

          <span className="text-sm text-slate-300">
            Patriotically Powered Journalism
          </span>

        </div>

        <h1 className="max-w-5xl text-5xl font-black leading-tight text-white md:text-7xl">

          The Future of

          <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
            {" "}
            Gen-Z News
          </span>

        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-400">

          Kelu Digital brings together ,
          trusted journalism,
          community discussions,
          and real-time reporting
          into one modern newsroom.

        </p>

        <div className="mt-12 w-full">

          <SearchBar />

        </div>

        <div className="mt-10">

          <HeroButtons />

        </div>

        <div className="mt-16 w-full">

          <HeroStats />

        </div>

        <div className="mt-16 flex items-center gap-3 text-slate-500">

          <Globe2 size={18} />

          <span>
            Covering Kenya • Africa • World
          </span>

        </div>

      </div>

    </section>
  );
}