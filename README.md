# USA States App

Full-stack app with an Express API, PostgreSQL database, and React frontend for browsing US states and county population data.

## Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose

For local development without Docker you also need [Node.js](https://nodejs.org/) v18+.

## Quick start (Docker)

From the project root:

```bash
docker compose up --build
```

| Service    | URL                        |
|------------|----------------------------|
| Frontend   | http://localhost:8080      |
| API        | http://localhost:3000      |
| PostgreSQL | localhost:5432             |

On first start the API creates tables and seeds data from `Back/data/`.

Stop everything:

```bash
docker compose down
```

## Project structure

```
Back/    — Express API + PostgreSQL seed
Front/   — React app (Vite)
```

## API endpoints

| Method | Endpoint        | Description                 |
|--------|-----------------|-----------------------------|
| GET    | `/states`       | List of all states          |
| GET    | `/state/:name`  | State details with counties |
| GET    | `/health`       | Health check                |

State names with spaces use `+` in the URL (e.g. `/state/New+York`).

The frontend fetches state details using the `detail` link from each state object in `/states`.

## Local development (without Docker)

### 1. PostgreSQL

```bash
docker compose up -d postgres
```

### 2. API

```bash
cd Back
cp .env.example .env
npm install
npm start
```

### 3. Frontend

```bash
cd Front
npm install
npm run dev
```

Open **http://localhost:5173** — Vite proxies `/states` and `/state` to the API.

## Useful commands

```bash
# Re-seed the database (Back/, requires PostgreSQL)
cd Back && npm run seed

# Run API with auto-reload (Back/)
cd Back && npm run dev

# Run API integration tests (Back/, requires PostgreSQL)
cd Back && npm test

# Build frontend for production (Front/)
cd Front && npm run build
```

## Environment variables

`Back/.env`:

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/usa_states
```
