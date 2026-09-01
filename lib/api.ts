const API_URL = "https://kelu-digital.onrender.com";

export async function fetchArticles() {
  const response = await fetch(`${API_URL}/api/articles`);

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  return response.json();
}
