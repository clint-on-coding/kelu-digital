from datetime import datetime
from typing import Any


class Article:
    """
    Normalized article structure used throughout Kelu.
    """

    def __init__(
        self,
        title: str,
        url: str,
        source: str,
        description: str | None = None,
        content: str | None = None,
        author: str | None = None,
        published_at: datetime | None = None,
        image_url: str | None = None,
        category: str | None = None,
    ):
        self.title = title
        self.url = url
        self.source = source
        self.description = description
        self.content = content
        self.author = author
        self.published_at = published_at
        self.image_url = image_url
        self.category = category

    def to_dict(self) -> dict[str, Any]:
        """
        Convert the article into a dictionary.
        """

        return {
            "title": self.title,
            "url": self.url,
            "source": self.source,
            "description": self.description,
            "content": self.content,
            "author": self.author,
            "published_at": (
                self.published_at.isoformat()
                if self.published_at
                else None
            ),
            "image_url": self.image_url,
            "category": self.category,
        }