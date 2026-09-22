const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function fetchArticles() {
  const response = await fetch(`${API_URL}/api/articles`);

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  return response.json();
}
