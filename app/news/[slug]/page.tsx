interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <span className="rounded-full bg-orange-500 px-3 py-1 text-sm font-semibold">
          Demo Article
        </span>

        <h1 className="mt-6 text-5xl font-black">
          {slug.replace(/-/g, " ")}
        </h1>

        <p className="mt-8 text-lg text-slate-400">
          This article page is ready for backend integration.
        </p>
      </div>
    </main>
  );
}