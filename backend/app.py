from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import re

from backend import db
from backend.models.engagement import ArticleEngagement
from backend.sources.bbc import BBCSource
from backend.services.ingestion import NewsIngestionService


app = Flask(__name__)

CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///kelu.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)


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


@app.get("/api/trending")
def get_trending():
    engagements = ArticleEngagement.query.all()

    engagements.sort(
        key=lambda engagement: engagement.trending_score(),
        reverse=True
    )

    engagements = engagements[:20]

    return jsonify({
        "count": len(engagements),
        "trending": [
            engagement.to_dict()
            for engagement in engagements
        ]
    })


@app.post("/api/articles/<slug>/view")
def record_view(slug):
    engagement = ArticleEngagement.query.filter_by(
        article_slug=slug
    ).first()

    if engagement is None:
        engagement = ArticleEngagement(
            article_slug=slug,
            views=1
        )
        db.session.add(engagement)
    else:
        engagement.views += 1

    db.session.commit()

    return jsonify({
        "message": "View recorded",
        "engagement": engagement.to_dict()
    })



@app.get("/api/health")
def health_check():
    return jsonify({
        "status": "ok",
        "service": "Kelu News API"
    })


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
