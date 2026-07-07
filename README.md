# Instagram Analytics Frontend

React frontend for the Instagram Analytics POC.

## Prerequisites

- Node.js 18+
- Backend running at `http://localhost:8080`

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Backend

This app expects the Spring Boot API in the sibling folder:

```
instgram-poc/
├── instagram-analytics-poc/      ← backend
└── instagram-analytics-frontend/ ← this project
```

Vite proxies `/api` requests to `http://localhost:8080` during development.
