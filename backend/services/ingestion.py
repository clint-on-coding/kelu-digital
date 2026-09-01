from typing import Any

from ..sources.base import NewsSource


class NewsIngestionService:
    """
    Coordinates article collection from registered news sources.
    """

    def __init__(self, sources: list[NewsSource]):
        self.sources = sources

    def fetch_all(self) -> list[dict[str, Any]]:
        """
        Fetch articles from every registered source.
        """

        articles = []

        for source in self.sources:
            try:
                source_articles = source.fetch_articles()
                articles.extend(source_articles)

            except Exception as error:
                print(
                    f"Error fetching from {source.name}: {error}"
                )

        return articles
