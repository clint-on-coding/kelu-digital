"use client";

import Link from "next/link";
import {
  Home,
  Newspaper,
  TrendingUp,
  Trophy,
  Cpu,
  Briefcase,
  Globe2,
  Clapperboard,
  Heart,
  Radio,
  Bookmark,
  User,
} from "lucide-react";

const navigation = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "Latest News",
    href: "/news",
    icon: Newspaper,
  },
  {
    name: "Trending",
    href: "/trending",
    icon: TrendingUp,
  },
  {
    name: "Sports",
    href: "/sports",
    icon: Trophy,
  },
  {
    name: "Technology",
    href: "/technology",
    icon: Cpu,
  },
  {
    name: "Business",
    href: "/business",
    icon: Briefcase,
  },
  {
    name: "World",
    href: "/world",
    icon: Globe2,
  },
  {
    name: "Entertainment",
    href: "/entertainment",
    icon: Clapperboard,
  },
  {
    name: "Lifestyle",
    href: "/lifestyle",
    icon: Heart,
  },
  {
    name: "Live News",
    href: "/live",
    icon: Radio,
  },
];

const personal = [
  {
    name: "Saved Stories",
    href: "/saved",
    icon: Bookmark,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-950 lg:block">
      <div className="sticky top-0 flex h-screen flex-col overflow-y-auto px-4 py-6">

        {/* Navigation */}
        <div>
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
            Explore
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-400 transition hover:bg-slate-900 hover:text-white"
                >
                  <Icon
                    size={19}
                    className="transition group-hover:text-orange-500"
                  />

                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Personal */}
        <div className="mt-8">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
            Your Space
          </p>

          <nav className="space-y-1">
            {personal.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-400 transition hover:bg-slate-900 hover:text-white"
                >
                  <Icon
                    size={19}
                    className="transition group-hover:text-orange-500"
                  />

                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* AI Section */}
        <div className="mt-auto pt-8">
          <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-blue-500/10 p-5">

            <p className="text-sm font-bold text-white">
              Kelu AI
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Ask questions, summarize stories, and discover what's happening
              around the world.
            </p>

            <Link
              href="/search"
              className="mt-4 block rounded-lg bg-orange-500 px-4 py-2 text-center text-xs font-bold text-white transition hover:bg-orange-600"
            >
              Explore AI
            </Link>

          </div>
        </div>

      </div>
    </aside>
  );
}