"use client";

import Link from "next/link";

interface CategoryCardProps {
  title: string;
  description: string;
  color: string;
  href: string;
}

export default function CategoryCard({
  title,
  description,
  color,
  href,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:scale-[1.02] hover:border-orange-500"
    >
      <div
        className={`mb-6 h-3 w-20 rounded-full ${color}`}
      />

      <h3 className="text-3xl font-black text-white group-hover:text-orange-400">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-400">
        {description}
      </p>
    </Link>
  );
}