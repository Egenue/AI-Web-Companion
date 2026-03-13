# AI Crop Disease Detection System (AgriDetect)

## Overview

Full-stack AI-powered web application for early detection of crop diseases. Users can upload crop images for instant AI analysis, view treatment recommendations, browse disease information, and monitor disease outbreak alerts.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS (shadcn/ui components)
- **Backend**: Express 5 API server
- **Database**: PostgreSQL + Drizzle ORM
- **AI/ML**: OpenAI GPT-5.2 (vision) via Replit AI Integrations (no API key needed)
- **Authentication**: Replit Auth (OIDC)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── crop-disease-app/   # React frontend (AgriDetect)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   ├── replit-auth-web/    # Replit Auth browser package
│   └── integrations-openai-ai-server/  # OpenAI server integration
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
└── replit.md
```

## Features

- **Landing Page**: Public landing with sign-in via Replit Auth
- **Dashboard**: Recent scans, scan stats, active alerts overview
- **New Scan**: Upload crop images (drag-and-drop), optional crop type selection, real-time AI analysis
- **Scan Results**: Disease name, confidence %, severity badge, AI analysis, treatment recommendations
- **Scan History**: Paginated list of all past scans with status badges
- **Diseases Database**: 10 common crop diseases with descriptions and symptoms
- **Disease Detail**: Full disease info + categorized treatment options (chemical, biological, cultural, preventive)
- **Alerts**: Active disease outbreak alerts with severity levels and dismiss functionality

## API Endpoints

- `GET /api/healthz` - Health check
- `GET /api/auth/user` - Current auth user
- `GET /api/login` - Start OIDC login
- `GET /api/callback` - OIDC callback
- `GET /api/logout` - Logout
- `POST /api/scans` - Upload crop image for AI analysis (multipart/form-data)
- `GET /api/scans` - Scan history for authenticated user
- `GET /api/scans/:id` - Single scan details
- `GET /api/diseases` - All crop diseases
- `GET /api/diseases/:id` - Disease with treatments
- `GET /api/alerts` - Active disease alerts
- `POST /api/alerts` - Create alert (authenticated)
- `POST /api/alerts/:id/dismiss` - Dismiss alert

## Database Schema

- `users` - Auth user records (sessions)
- `sessions` - Auth session storage
- `scans` - Crop scan records with AI analysis results
- `diseases` - Crop disease reference data (10 diseases seeded)
- `treatments` - Treatment recommendations per disease (17 treatments seeded)
- `alerts` - Disease outbreak alerts (3 alerts seeded)

## AI Integration

Uses OpenAI GPT-5.2 with vision capabilities via Replit AI Integrations. No user API key required — billed to Replit credits. The AI analyzes uploaded crop images and returns:
- Disease name (or "Healthy")
- Confidence score
- Severity level
- Detailed analysis
- Treatment recommendations

## Development Commands

- `pnpm --filter @workspace/api-server run dev` - Run API server
- `pnpm --filter @workspace/crop-disease-app run dev` - Run frontend
- `pnpm --filter @workspace/api-spec run codegen` - Regenerate API types
- `pnpm --filter @workspace/db run push` - Push DB schema changes
