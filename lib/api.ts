const API_URL = "http://127.0.0.1:5000";

export async function fetchArticles() {
  const response = await fetch(`${API_URL}/api/articles`);

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  return response.json();
}
