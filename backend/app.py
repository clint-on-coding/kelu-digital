from flask import Flask, jsonify
from flask_cors import CORS
import re

from backend.sources.bbc import BBCSource
from backend.services.ingestion import NewsIngestionService


app = Flask(__name__)

CORS(app)


BBC_FEED_URL = "https://feeds.bbci.co.uk/news/rss.xml"

bbc_source = BBCSource(BBC_FEED_URL)

ingestion_service = NewsIngestionService(
    sources=[bbc_source]
)


def create_slug(title: str) -> str:
    """Create a URL-friendly slug from an article title."""
    slug = title.lower()
    slug = re.sub(r"[^a-z0-9\s-]", "", slug)
    slug = re.sub(r"\s+", "-", slug).strip("-")

    return slug


@app.get("/api/articles")
def get_articles():
    articles = ingestion_service.fetch_all()

    for article in articles:
        article["slug"] = create_slug(article["title"])

    return jsonify({
        "count": len(articles),
        "articles": articles
    })


@app.get("/api/health")
def health_check():
    return jsonify({
        "status": "ok",
        "service": "Kelu News API"
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
