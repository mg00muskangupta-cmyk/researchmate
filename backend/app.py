
import os
from pathlib import Path

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Load API key from backend/.env
load_dotenv(Path(__file__).resolve().parent / ".env")

API_KEY = os.getenv("YDC_API_KEY")

app = FastAPI(
    title="ResearchMate API",
    description="An AI-powered research assistant",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


class ResearchRequest(BaseModel):
    query: str


@app.get("/")
def home():
    return {
        "message": "Welcome to ResearchMate!",
        "status": "Backend is running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/api/research")
def conduct_research(request: ResearchRequest):

    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="You.com API key is not configured."
        )

    url = "https://api.you.com/v1/research"

    headers = {
        "X-API-Key": API_KEY,
        "Content-Type": "application/json"
    }

    data = {
        "input": request.query,
        "research_effort": "lite"
    }

    try:
        response = requests.post(
            url,
            headers=headers,
            json=data,
            timeout=60
        )

        response.raise_for_status()
        result = response.json()

    except requests.HTTPError:
        raise HTTPException(
            status_code=502,
            detail=f"You.com API returned status {response.status_code}"
        )

    except requests.RequestException:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to You.com API."
        )

    except ValueError:
        raise HTTPException(
            status_code=502,
            detail="You.com returned an invalid response."
        )

    output = result.get("output", {})

    return {
        "query": request.query,
        "answer": output.get("content", ""),
        "sources": output.get("sources", [])
    }


class SearchRequest(BaseModel):
    query: str
    count: int = 10


@app.post("/api/search")
def web_search(request: SearchRequest):

    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="You.com API key is not configured."
        )

    url = "https://ydc-index.io/v1/search"

    headers = {
        "X-API-Key": API_KEY,
        "Content-Type": "application/json"
    }

    data = {
        "query": request.query,
        "count": request.count
    }

    try:
        response = requests.post(
            url,
            headers=headers,
            json=data,
            timeout=60
        )

        response.raise_for_status()
        result = response.json()

    except requests.HTTPError:
        raise HTTPException(
            status_code=502,
            detail=f"You.com Search API returned status {response.status_code}"
        )

    except requests.RequestException:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to You.com Search API."
        )

    except ValueError:
        raise HTTPException(
            status_code=502,
            detail="You.com returned an invalid response."
        )

    results = result.get("results", {})

    return {
        "query": request.query,
        "web_results": results.get("web", []),
        "news_results": results.get("news", []),
        "metadata": result.get("metadata", {})
    }
@app.post("/api/analyze")
def analyze_research(request: ResearchRequest):

    # Get research results
    research_response = conduct_research(request)

    # Get web search results
    search_request = SearchRequest(query=request.query, count=10)
    search_response = web_search(search_request)

    # Combine both responses
    return {
        "query": request.query,
        "answer": research_response["answer"],
        "research_sources": research_response["sources"],
        "web_results": search_response["web_results"],
        "news_results": search_response["news_results"]
    }
@app.post("/api/analyze")
def analyze_research(request: ResearchRequest):

    # Get research results
    research_response = conduct_research(request)

    # Get web search results
    search_request = SearchRequest(query=request.query, count=10)
    search_response = web_search(search_request)

    # Combine both responses
    return {
        "query": request.query,
        "answer": research_response["answer"],
        "research_sources": research_response["sources"],
        "web_results": search_response["web_results"],
        "news_results": search_response["news_results"]
    }