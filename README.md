# AgroSmart Mono-repo (Auth, Dashboard, ZoneMap-AI, Devices)

This mono-repo contains starter code for four services (Member deliverables):
- **auth**: authentication + profile (Prisma + Postgres)
- **dashboard**: dashboard frontend + mock backend
- **zonemap-ai**: zone geojson + AI suggestion mock backend
- **devices**: device registration & readings mock backend

Each service has a `backend` (Express) and where relevant a `frontend` (Next.js). This is a starter scaffold to run locally via Docker Compose.

## Quickstart

1. Copy `.env.example` to `.env` and edit if needed.
2. Run:
   ```bash
   docker-compose up --build
   ```
3. Services:
   - Auth backend: http://localhost:4000
   - Dashboard frontend: http://localhost:3000
   - Dashboard backend: http://localhost:4100
   - ZoneMap-AI backend: http://localhost:4200
   - Devices backend: http://localhost:4300

## Notes
- Auth service uses Prisma and a Postgres DB defined in docker-compose.
- Other services are lightweight mock servers returning sample JSON; extend them to call DB / integrate as needed.
