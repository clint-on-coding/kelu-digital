from dataclasses import dataclass


@dataclass(frozen=True)
class SourceConfig:
    """
    Configuration for a Kelu news source.
    """

    name: str
    enabled: bool = True
    feed_url: str | None = None
    api_url: str | None = None


SOURCES = [
    SourceConfig(
        name="Reuters",
        enabled=True,
    ),
    SourceConfig(
        name="Citizen Digital",
        enabled=True,
    ),
    SourceConfig(
        name="Daily Nation",
        enabled=True,
    ),
    SourceConfig(
        name="BBC News",
        enabled=True,
        feed_url="https://feeds.bbci.co.uk/news/rss.xml",
    ),
    SourceConfig(
        name="Al Jazeera",
        enabled=True,
    ),
]
