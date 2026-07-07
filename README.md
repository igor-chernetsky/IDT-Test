# USA States App

Full-stack app with an Express API, PostgreSQL database, and React frontend for browsing US states and county population data.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) (for PostgreSQL)

## Project structure

```
Back/   — Express API + PostgreSQL
Front/  — React app (Vite)
```

## 1. Start PostgreSQL

From the `Back` folder:

```bash
cd Back
docker compose up -d
```

This starts PostgreSQL on port `5432` with database `usa_states` (user/password: `postgres`/`postgres`).

## 2. Start the API

```bash
cd Back
cp .env.example .env   # skip if .env already exists
npm install
npm start
```

The API runs at **http://localhost:3000**.

On startup it creates the database tables and seeds data from `Back/data/`.

### API endpoints

| Method | Endpoint        | Description                    |
|--------|-----------------|--------------------------------|
| GET    | `/states`       | List of all states             |
| GET    | `/state/:name`  | State details with counties    |
| GET    | `/health`       | Health check                   |

State names with spaces use `+` in the URL (e.g. `/state/New+York`).

## 3. Start the frontend

In a separate terminal:

```bash
cd Front
npm install
npm run dev
```

Open **http://localhost:5173**.

The Vite dev server proxies `/states` and `/state` requests to the API on port 3000.

## Useful commands

```bash
# Re-seed the database (Back/)
npm run seed

# Run API with auto-reload (Back/)
npm run dev

# Build frontend for production (Front/)
npm run build
```

## Environment variables

`Back/.env`:

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/usa_states
```
