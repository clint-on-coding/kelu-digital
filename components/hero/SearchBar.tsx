"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 shadow-lg">

        <Search
          className="text-slate-400"
          size={22}
        />

        <input
          type="text"
          placeholder="Search news, journalists, topics..."
          className="ml-4 w-full bg-transparent text-white placeholder:text-slate-500 outline-none"
        />

        <button className="ml-4 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-400">
          Search
        </button>

      </div>
    </div>
  );
}