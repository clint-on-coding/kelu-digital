export interface Article {
  title: string;
  url: string;
  slug: string;
  source: string;
  description: string | null;
  content: string | null;
  author: string | null;
  published_at: string | null;
  image_url: string | null;
  category: string | null;
}

export interface ArticlesResponse {
  count: number;
  articles: Article[];
}
