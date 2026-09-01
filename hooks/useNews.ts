"use client";

import { useEffect, useState } from "react";
import { fetchArticles } from "@/lib/api";
import type { Article } from "@/types/news";

export function useNews() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadNews() {
      try {
        setLoading(true);

        const data = await fetchArticles();

        setArticles(data.articles);
        setError(null);
      } catch (err) {
        console.error("Failed to load news:", err);
        setError("Failed to load news");
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  return {
    articles,
    loading,
    error,
  };
}
