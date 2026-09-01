from .base import NewsSource
from .config import SOURCES


class SourceRegistry:
    """
    Registry for all Kelu news source adapters.
    """

    def __init__(self):
        self._sources: dict[str, NewsSource] = {}

    def register(self, source: NewsSource) -> None:
        """
        Register a news source adapter.
        """
        self._sources[source.name] = source

    def get(self, name: str) -> NewsSource | None:
        """
        Get a registered source by name.
        """
        return self._sources.get(name)

    def get_enabled_configs(self):
        """
        Return configurations for enabled news sources.
        """
        return [
            source
            for source in SOURCES
            if source.enabled
        ]

    def all(self) -> list[NewsSource]:
        """
        Return all registered source adapters.
        """
        return list(self._sources.values())