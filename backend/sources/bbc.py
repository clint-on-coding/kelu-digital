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

    def fetch_articles(self) -> list[dict[str, Any]]:
        """
        Fetch and normalize articles from the BBC RSS feed.
        """

        feed = feedparser.parse(self.feed_url)

        articles = []

        for entry in feed.entries:
            published_at = None

            if hasattr(entry, "published_parsed") and entry.published_parsed:
                published_at = datetime(*entry.published_parsed[:6])

            article = Article(
                title=entry.get("title", "").strip(),
                url=entry.get("link", "").strip(),
                source=self.name,
                description=entry.get("summary", "").strip(),
                published_at=published_at,
            )

            articles.append(article.to_dict())

        return articles
