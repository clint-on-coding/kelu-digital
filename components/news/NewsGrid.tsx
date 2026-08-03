"use client";

import NewsCard from "./NewsCard";

const news = [
  {
    title: "Kenya launches Africa's biggest AI innovation hub",
    category: "Technology",
    image: "https://picsum.photos/600/400?random=1",
    time: "5 min ago",
    slug: "kenya-ai-hub",
  },
  {
    title: "Arsenal complete record-breaking transfer",
    category: "Sports",
    image: "https://picsum.photos/600/400?random=2",
    time: "12 min ago",
    slug: "arsenal-transfer",
  },
  {
    title: "Bitcoin reaches another historic milestone",
    category: "Business",
    image: "https://picsum.photos/600/400?random=3",
    time: "18 min ago",
    slug: "bitcoin-rally",
  },
  {
    title: "New AI regulations announced worldwide",
    category: "World",
    image: "https://picsum.photos/600/400?random=4",
    time: "30 min ago",
    slug: "ai-regulations",
  },
  {
    title: "Afrobeats artists dominate global charts",
    category: "Entertainment",
    image: "https://picsum.photos/600/400?random=5",
    time: "45 min ago",
    slug: "afrobeats-global",
  },
  {
    title: "Kenyan startup secures $20M investment",
    category: "Business",
    image: "https://picsum.photos/600/400?random=6",
    time: "1 hour ago",
    slug: "startup-funding",
  },
];

export default function NewsGrid() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl font-black text-white">
          Latest News
        </h2>

        <p className="text-slate-400">
          Updated every minute
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {news.map((article) => (
          <NewsCard
            key={article.slug}
            title={article.title}
            category={article.category}
            image={article.image}
            time={article.time}
            slug={article.slug}
          />
        ))}
      </div>
    </section>
  );
}