from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Comment(BaseModel):
    author: str
    content: str


class Article(BaseModel):
    id: int
    title: str
    content: str
    tags: List[str] = []
    comments: List[Comment] = []


articles: List[Article] = []

# Create article


@app.post("/articles")
def create_article(article: Article):
    articles.append(article)
    return article

# Read all articles


@app.get("/articles")
def get_articles(tag: str = None, search: str = None):
    result = articles
    if tag:
        result = [a for a in result if tag in a.tags]
    if search:
        result = [a for a in result if search.lower() in a.title.lower()]
    return result

# Read single article


@app.get("/articles/{article_id}")
def get_article(article_id: int):
    for a in articles:
        if a.id == article_id:
            return a
    raise HTTPException(status_code=404, detail="Article not found")

# Update article


@app.put("/articles/{article_id}")
def update_article(article_id: int, updated: Article):
    for idx, a in enumerate(articles):
        if a.id == article_id:
            articles[idx] = updated
            return updated
    raise HTTPException(status_code=404, detail="Article not found")

# Delete article


@app.delete("/articles/{article_id}")
def delete_article(article_id: int):
    global articles
    articles = [a for a in articles if a.id != article_id]
    return {"status": "deleted"}

# Add comment


@app.post("/articles/{article_id}/comments")
def add_comment(article_id: int, comment: Comment):
    for a in articles:
        if a.id == article_id:
            a.comments.append(comment)
            return comment
    raise HTTPException(status_code=404, detail="Article not found")
