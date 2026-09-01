from abc import ABC, abstractmethod
from typing import Any


class NewsSource(ABC):
    """
    Base interface that every Kelu news source must follow.
    """

    name: str

    @abstractmethod
    def fetch_articles(self) -> list[dict[str, Any]]:
        """
        Fetch articles from the external news source.

        Every source adapter must implement this method.
        """
        pass