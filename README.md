# AI Knowledge Workspace — Backend

Backend API for the **AI Knowledge Workspace**, an AI-powered document knowledge platform.

The backend is being developed to handle document ingestion, text extraction, knowledge retrieval, and AI-powered question answering with source-aware responses.

## Planned Architecture

```text
React Frontend
      ↓
REST API
      ↓
FastAPI Backend
      ↓
Document Processing → Chunking → Embeddings → Vector Search
                                      ↓
                                  LLM / RAG
                                      ↓
                              Answer + Citations
```

## Current Development

The backend currently contains the initial API foundation and is being expanded incrementally as the AI engineering project progresses.

Planned capabilities include:

- Document upload and validation
- PDF/text extraction
- Text chunking and preprocessing
- Embedding generation
- Vector database integration
- Retrieval-Augmented Generation (RAG)
- AI question answering with source citations
- Conversation and document history
- Dockerized deployment

## Local Development

Create and activate a virtual environment:

```bash
python -m venv .venv
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the API:

```bash
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

Interactive API documentation is available at `/docs` when the FastAPI application is running.

## Project Direction

This repository is part of an ongoing **Enterprise AI Knowledge Platform** project focused on practical AI engineering: API development, document processing, RAG pipelines, vector search, LLM integration, and production-oriented deployment.

## Author

**Rishika Agarwal**  
B.Tech CSE (Cyber Security & Forensics), MIT-WPU
