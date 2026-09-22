import ArticleViewTracker from "@/components/news/ArticleViewTracker";
import { notFound } from "next/navigation";

interface Article {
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

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getArticle(slug: string): Promise<Article | null> {
  const response = await fetch(
    "https://kelu-digital.onrender.com/api/articles",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    return null;
  }

  const data: { articles: Article[] } = await response.json();

  return (
    data.articles.find((article) => article.slug === slug) ?? null
  );
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;

  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <article className="mx-auto max-w-5xl">
        <ArticleViewTracker slug={article.slug} />

        <div className="mb-6 flex flex-wrap items-center gap-3">
          {article.category && (
            <span className="rounded-full bg-orange-500 px-3 py-1 text-sm font-semibold">
              {article.category}
            </span>
          )}

          {article.source && (
            <span className="text-sm text-slate-400">
              {article.source}
            </span>
          )}
        </div>

        <h1 className="text-4xl font-black leading-tight md:text-6xl">
          {article.title}
        </h1>

        <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
          {article.author && <span>By {article.author}</span>}

          {article.published_at && (
            <span>
              {new Date(article.published_at).toLocaleString()}
            </span>
          )}
        </div>

        {article.image_url && (
          <div className="mt-10 overflow-hidden rounded-3xl">
            <img
              src={article.image_url}
              alt={article.title}
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        {article.description && (
          <p className="mt-10 text-xl leading-relaxed text-slate-300">
            {article.description}
          </p>
        )}

        {article.content && (
          <div className="mt-8 whitespace-pre-line text-lg leading-8 text-slate-200">
            {article.content}
          </div>
        )}

        <div className="mt-12 border-t border-slate-800 pt-8">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-400"
          >
            Read original article
          </a>
        </div>
      </article>
    </main>
  );
}

