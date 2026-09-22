"use client";

import { useEffect, useState } from "react";
import { fetchArticles } from "@/lib/api";
import type { Article } from "@/types/news";

export function useSearch(query: string) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function searchArticles() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchArticles();

        const searchTerm = query.trim().toLowerCase();

        const results = data.articles.filter((article: Article) => {
          return (
            article.title?.toLowerCase().includes(searchTerm) ||
            article.description?.toLowerCase().includes(searchTerm) ||
            article.content?.toLowerCase().includes(searchTerm) ||
            article.author?.toLowerCase().includes(searchTerm) ||
            article.source?.toLowerCase().includes(searchTerm) ||
            article.category?.toLowerCase().includes(searchTerm)
          );
        });

        setArticles(results);
      } catch (err) {
        console.error("Search failed:", err);
        setError("Failed to search news");
      } finally {
        setLoading(false);
      }
    }

    if (query.trim()) {
      searchArticles();
    } else {
      setArticles([]);
      setLoading(false);
    }
  }, [query]);

  return {
    articles,
    loading,
    error,
  };
}
