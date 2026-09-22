from datetime import datetime
from typing import Any

import feedparser

from .base import NewsSource
from ..models.article import Article


class BBCSource(NewsSource):
    """
    BBC News RSS source adapter.
    """

    name = "BBC News"

    def __init__(self, feed_url: str):
        self.feed_url = feed_url

    def categorize_article(self, title: str, description: str) -> str:
        """
        Assign an article to one of Kelu Digital's categories.
        """

        text = f"{title} {description}".lower()

        categories = {
            "Sports": [
                "football",
                "soccer",
                "premier league",
                "champions league",
                "fifa",
                "goal",
                "match",
                "player",
                "coach",
                "cricket",
                "rugby",
                "tennis",
                "olympics",
                "athlete",
                "sport",
            ],

            "Technology": [
                "ai",
                "artificial intelligence",
                "technology",
                "tech",
                "software",
                "computer",
                "cyber",
                "robot",
                "robotics",
                "iphone",
                "android",
                "google",
                "microsoft",
                "apple",
                "internet",
                "startup",
            ],

            "Business": [
                "business",
                "economy",
                "economic",
                "market",
                "markets",
                "stocks",
                "shares",
                "bank",
                "banking",
                "investment",
                "investor",
                "company",
                "companies",
                "trade",
                "finance",
                "inflation",
            ],

            "Entertainment": [
                "film",
                "movie",
                "actor",
                "actress",
                "music",
                "singer",
                "celebrity",
                "hollywood",
                "netflix",
                "album",
                "concert",
                "tv",
                "television",
                "entertainment",
            ],

            "Politics": [
                "president",
                "presidential",
                "government",
                "minister",
                "parliament",
                "politician",
                "political",
                "election",
                "elections",
                "vote",
                "voting",
                "senate",
                "mp",
                "prime minister",
                "party",
                "democrat",
                "republican",
            ],

            "Lifestyle": [
                "health",
                "wellbeing",
                "well-being",
                "mental health",
                "education",
                "food",
                "travel",
                "fashion",
                "relationship",
                "relationships",
                "family",
                "young people",
                "lifestyle",
            ],

            "Africa": [
                "africa",
                "african",
                "kenya",
                "nigeria",
                "ghana",
                "uganda",
                "tanzania",
                "ethiopia",
                "south africa",
                "rwanda",
                "somalia",
                "sudan",
                "zimbabwe",
                "zambia",
                "malawi",
                "mozambique",
            ],
        }

        for category, keywords in categories.items():
            if any(keyword in text for keyword in keywords):
                return category

        return "World"

    def fetch_articles(self) -> list[dict[str, Any]]:
        """
        Fetch and normalize articles from the BBC RSS feed.
        """

        feed = feedparser.parse(self.feed_url)

        articles = []

        for entry in feed.entries:
            published_at = None

            if (
                hasattr(entry, "published_parsed")
                and entry.published_parsed
            ):
                published_at = datetime(*entry.published_parsed[:6])

            title = entry.get("title", "").strip()
            description = entry.get("summary", "").strip()

            image_url = None

            thumbnails = entry.get("media_thumbnail")

            if thumbnails:
                image_url = thumbnails[0].get("url")
                if image_url:
                    image_url = image_url.replace("/240/", "/1280/")

            category = self.categorize_article(
                title,
                description,
            )

            article = Article(
                title=title,
                url=entry.get("link", "").strip(),
                source=self.name,
                description=description,
                published_at=published_at,
                image_url=image_url,
                category=category,
            )

            articles.append(article.to_dict())

        return articles
