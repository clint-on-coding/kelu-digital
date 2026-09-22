from datetime import datetime, timezone

from backend import db


class ArticleEngagement(db.Model):
    __tablename__ = "article_engagement"

    id = db.Column(db.Integer, primary_key=True)

    article_slug = db.Column(
        db.String(500),
        unique=True,
        nullable=False,
        index=True,
    )

    views = db.Column(db.Integer, default=0, nullable=False)
    reactions = db.Column(db.Integer, default=0, nullable=False)
    comments = db.Column(db.Integer, default=0, nullable=False)
    saves = db.Column(db.Integer, default=0, nullable=False)
    shares = db.Column(db.Integer, default=0, nullable=False)

    created_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    def trending_score(self):
        return (
            self.views
            + (self.reactions * 3)
            + (self.comments * 4)
            + (self.saves * 3)
            + (self.shares * 5)
        )

    def to_dict(self):
        return {
            "article_slug": self.article_slug,
            "views": self.views,
            "reactions": self.reactions,
            "comments": self.comments,
            "saves": self.saves,
            "shares": self.shares,
            "trending_score": self.trending_score(),
        }
