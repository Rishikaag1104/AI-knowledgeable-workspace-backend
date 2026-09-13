# AI Knowledge Workspace — Backend

Backend API for the **AI Knowledge Workspace**, a document-based knowledge platform being developed toward an AI-powered RAG application.

## Overview

The backend currently provides REST APIs for:

- Document creation and listing
- Document file uploads
- Workspace insights
- Chat interactions backed by stored documents
- MongoDB persistence

The codebase currently uses **Node.js, Express, MongoDB and Mongoose**. AI/RAG capabilities are planned as the project evolves.

## Architecture

```text
React Frontend
      ↓
REST API (Express.js)
      ↓
MongoDB / Mongoose
      ↓
Documents + Chat History
      ↓
Future: Text Processing → Embeddings → Vector Search → LLM / RAG
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend status |
| GET | `/api/documents` | List stored documents |
| POST | `/api/documents` | Create a document record |
| POST | `/api/documents/upload` | Upload a document file |
| GET | `/api/insights` | Return workspace document insights |
| POST | `/api/chat` | Send a question and receive a response |

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **File Uploads:** Multer
- **Environment Variables:** dotenv
- **API Integration:** REST / JSON
- **AI Integration:** OpenAI SDK foundation

## Project Structure

```text
.
├── models/
│   ├── Document.js
│   └── Chat.js
├── routes/
│   ├── docRoutes.js
│   ├── chat.js
│   └── insights.js
├── server.js
├── package.json
└── .env.example
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- MongoDB connection string

### Installation

```bash
git clone https://github.com/Rishikaag1104/AI-knowledgeable-workspace-backend.git
cd AI-knowledgeable-workspace-backend
npm install
```

Create a `.env` file using `.env.example` as a reference:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
OPENAI_API_KEY=your_openai_api_key
```

Never commit real credentials or API keys.

### Run Locally

```bash
npm run dev
```

The API runs on the configured port, using port `5000` by default.

### Production Start

```bash
npm start
```

## Current Status

🚧 **In active development**

The current implementation establishes the backend foundation. The next development stages are focused on turning uploaded documents into searchable knowledge through:

1. Document text extraction
2. Chunking and preprocessing
3. Embedding generation
4. Vector search
5. Retrieval-Augmented Generation (RAG)
6. Source-aware AI responses

These capabilities are **planned and are not yet represented as fully implemented features**.

## Author

**Rishika Agarwal**  
B.Tech CSE (Cyber Security & Forensics), MIT-WPU
