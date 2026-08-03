import Navbar from "@/components/layout/Navbar";
import BreakingTicker from "@/components/hero/BreakingTicker";
import Hero from "@/components/hero/Hero";
import TrendingTopics from "@/components/hero/TrendingTopics";
import FeaturedStory from "@/components/hero/FeaturedStory";
import NewsGrid from "@/components/news/NewsGrid";
import LatestNews from "@/components/news/LatestNews";
import NewsTrendingTopics from "@/components/news/TrendingTopics";
import PopularNews from "@/components/news/PopularNews";
import EditorsPick from "@/components/news/EditorsPick";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <BreakingTicker />

      <Hero />

      <TrendingTopics />

      <FeaturedStory />

      <NewsGrid />

      <LatestNews />

      <NewsTrendingTopics />
    
      <PopularNews />

      <EditorsPick />

    </main>
  );
}