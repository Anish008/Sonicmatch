# SonicMatch

AI-powered headphone recommendations based on your music taste and listening preferences.

<p align="center">
  <a href="docs/sonicmatch-demo.mp4">
    <img src="docs/sonicmatch-demo.gif" alt="SonicMatch demo showing the preference wizard, AI matching, and results page" width="100%">
  </a>
</p>

## Overview

SonicMatch analyzes your favorite genres, artists, and sound preferences to recommend headphones that match how you listen. The system uses LLM-based matching when a backend is available, with a client-side fallback that works without any API keys.

## Features

- **6-step preference wizard** collecting genres, artists, sound preferences, use cases, budget, and feature requirements
- **LLM-powered recommendations** with personalized explanations and pros/cons (requires backend)
- **Client-side matching** as fallback when backend is unavailable
- **Interactive 3D earbuds** scene on the landing page
- **Headphone browsing** with filters by type, price, use case, and sound profile
- **Side-by-side comparison** of selected headphones
- **Theme support** (dark, light, lime) with smooth transitions
- **Custom cursor** with color reveal effects on buttons and headings

## How Matching Works

```mermaid
flowchart LR
    subgraph Backend
        A[User Preferences] --> B[LLM Router]
        B --> C{Need reviews?}
        C -->|Yes| D[pgvector retrieval]
        D --> E[LLM ranking]
        C -->|No| E
        E --> F[Explanations]
    end

    subgraph Fallback
        G[User Preferences] --> H[Score calculation]
        H --> I[Ranked results]
    end

    A -.->|API unavailable| G
```

**Backend path:** Preferences are sent to a FastAPI server that routes them through Claude or OpenAI. When relevant, review chunks are retrieved via pgvector similarity search to ground the LLM's explanations.

**Fallback path:** When `NEXT_PUBLIC_API_URL` is not set or the backend fails, matching runs entirely in the browser using weighted scoring:

| Dimension | Weight |
|-----------|--------|
| Sound profile | 35% |
| Use case | 25% |
| Feature match | 25% |
| Budget fit | 15% |

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Frontend | Next.js | 14.1.0 |
| UI | React | 18.2.0 |
| Styling | Tailwind CSS | 3.4.1 |
| Animation | Framer Motion | 11.0.3 |
| Animation | GSAP | 3.15.0 |
| 3D | Three.js / React Three Fiber | 0.186.1 / 8.18.0 |
| Smooth scroll | Lenis | 1.3.26 |
| State | Zustand | 4.5.7 |
| Backend | FastAPI | 0.109.0 |
| Database | PostgreSQL + pgvector | 15+ / 0.2.5 |
| Cache | Redis | 5.0.1 |
| Background jobs | Celery | 5.3.6 |
| LLM | Anthropic / OpenAI | 0.116.0 / 2.15.0 |

## Getting Started

### Quick Start (Frontend Only)

No API keys required. Matching runs in the browser.

**Windows (PowerShell):**
```powershell
cd frontend
npm install
npm run dev
```

**Mac/Linux:**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

### Full Stack (Docker)

Requires Docker and an LLM API key (Anthropic or OpenAI).

```bash
# Configure environment
cd backend
cp .env.example .env
# Edit .env with your ANTHROPIC_API_KEY or OPENAI_API_KEY

# Start services
docker-compose up -d

# Initialize database and seed
docker-compose exec api python init_db.py
docker-compose exec api alembic upgrade head
docker-compose exec api python seeds/seed_db.py

# Start frontend
cd ../frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1" > .env.local
npm install
npm run dev
```

See [backend/README.md](backend/README.md) for detailed backend setup.

## Environment Variables

### Frontend (`frontend/.env.local`)

| Variable | Purpose | Required |
|----------|---------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | No (fallback matching used if unset) |
| `NEXT_PUBLIC_BASE_URL` | Site URL for Open Graph | No |

### Backend (`backend/.env`)

| Variable | Purpose | Required |
|----------|---------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `REDIS_URL` | Redis connection string | Yes |
| `SECRET_KEY` | Application secret | Yes |
| `ANTHROPIC_API_KEY` | Claude API key | One of these |
| `OPENAI_API_KEY` | OpenAI API key | required |
| `LLM_PROVIDER` | `anthropic` or `openai` | No (default: anthropic) |
| `LLM_MODEL` | Model ID | No |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/recommend` | Generate recommendations |
| GET | `/api/v1/recommendations/{session_id}` | Retrieve session results |
| POST | `/api/v1/explain` | Detailed match explanation |
| GET | `/api/v1/headphones` | Browse catalog with filters |
| GET | `/health` | Health check |

## Project Structure

```
sonicmatch/
├── frontend/           # Next.js application
│   ├── app/            # Pages and layouts
│   ├── components/     # React components
│   ├── lib/            # Utilities and data services
│   ├── stores/         # Zustand state management
│   └── public/data/    # CSV data (119 headphones)
├── backend/            # FastAPI application
│   ├── app/            # API, models, services
│   ├── migrations/     # Alembic migrations
│   ├── seeds/          # Seed data (28 headphones, sample reviews)
│   └── docker-compose.yml
└── README.md
```

## Tests

### Backend

```bash
cd backend
pip install -r requirements.txt
pytest
```

Tests cover:
- LLM client integration
- Preference sanitization
- Embedding service
- Retrieval engine
- Recommendation engine
- RAG fallback behavior

### Frontend

Type checking only:
```bash
cd frontend
npm run type-check
```

## Known Limitations

- **Wireless detection:** The browser fallback guesses wireless capability from price (>$150), since the CSV lacks this field.
- **Catalogue mismatch:** The backend seed has 28 headphones; the frontend CSV has 119. Only the intersection is fully supported when using the backend.
- **Sample review data:** Review chunks in `backend/seeds/review_chunks.json` include placeholder URLs and should not be treated as real citations.
- **No authentication:** User sessions are anonymous; preferences are stored in browser local storage.
- **Database setup order:** Run `init_db.py` before migrations to avoid missing table errors.

## Credits

- **3D model:** "AirPods Pro" by [Jed Falcone](https://sketchfab.com/jedlas012), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modified. [Source](https://sketchfab.com/3d-models/airpods-pro-3f84ddc3d87a4ec0a5e5f379abfecd9c)
- **Song data:** Spotify dataset for genre and artist matching
- **Headphone data:** Aggregated from public sources

---

Built with Next.js, FastAPI, Three.js, and Claude AI
