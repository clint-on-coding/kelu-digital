"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white text-xl font-bold">
            K
          </div>

          <div>
            <h1 className="text-2xl font-black text-white">
              Kelu Digital
            </h1>

            <p className="text-xs text-slate-400">
              Generation Next News
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">

          <Link href="/">Home</Link>

          <Link href="/news">News</Link>

          <Link href="/sports">Sports</Link>

          <Link href="/technology">Tech</Link>

          <Link href="/entertainment">Entertainment</Link>

          <Link href="/business">Business</Link>

          <Link href="/live">Live</Link>

        </nav>

        <button className="rounded-xl bg-orange-500 px-5 py-3 font-semibold hover:bg-orange-400 transition">

          Download App

        </button>

        <button className="lg:hidden">
          <Menu className="text-white"/>
        </button>

      </div>
    </header>
  );
}