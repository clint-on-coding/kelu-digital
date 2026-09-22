"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useSearch } from "@/hooks/useSearch";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const { articles, loading, error } = useSearch(query);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black md:text-5xl">
          Search
        </h1>

        {query ? (
          <p className="mt-4 text-slate-400">
            Search results for{" "}
            <span className="font-semibold text-white">
              "{query}"
            </span>
          </p>
        ) : (
          <p className="mt-4 text-slate-400">
            Search articles, topics, journalists and breaking news.
          </p>
        )}

        <div className="mt-10">
          {loading && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
              Searching news...
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-900 bg-slate-900 p-8 text-center text-red-400">
              {error}
            </div>
          )}

          {!loading && !error && query && articles.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
              <p className="text-xl font-bold">
                No articles found
              </p>

              <p className="mt-2 text-slate-400">
                Try searching for another topic or keyword.
              </p>
            </div>
          )}

          {!loading && !error && articles.length > 0 && (
            <div className="space-y-4">
              <p className="mb-6 text-sm text-slate-500">
                {articles.length} result
                {articles.length !== 1 ? "s" : ""} found
              </p>

              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-orange-500 hover:bg-slate-800"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {article.category && (
                      <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold">
                        {article.category}
                      </span>
                    )}

                    {article.source && (
                      <span className="text-sm text-slate-500">
                        {article.source}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 text-xl font-bold hover:text-orange-400 md:text-2xl">
                    {article.title}
                  </h2>

                  {article.description && (
                    <p className="mt-3 line-clamp-2 text-slate-400">
                      {article.description}
                    </p>
                  )}

                  {article.published_at && (
                    <p className="mt-4 text-sm text-slate-500">
                      {new Date(article.published_at).toLocaleString()}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-4xl font-black md:text-5xl">
              Search
            </h1>
            <p className="mt-4 text-slate-400">
              Loading search...
            </p>
          </div>
        </main>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
