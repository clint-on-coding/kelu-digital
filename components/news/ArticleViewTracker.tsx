"use client";

import { useEffect } from "react";

interface ArticleViewTrackerProps {
  slug: string;
}

export default function ArticleViewTracker({
  slug,
}: ArticleViewTrackerProps) {
  useEffect(() => {
    fetch(
      `https://kelu-digital.onrender.com/api/articles/${encodeURIComponent(slug)}/view`,
      {
        method: "POST",
      }
    ).catch((error) => {
      console.error("Failed to record article view:", error);
    });
  }, [slug]);

  return null;
}
