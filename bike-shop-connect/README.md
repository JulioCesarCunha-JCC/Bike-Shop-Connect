# Bike Shop Connect

Web platform that combines a bike store with a community hub for cycling, street bikes and stunt (wheelie) riding, focused on trails and riders in the state of São Paulo, Brazil.

The platform lets riders buy bikes, parts and accessories, find nearby trails, join events, chat with the community, connect with companies and sponsors, and watch videos.

The current priority is to deliver a small and usable V1. Future features are documented but must not be implemented unless explicitly moved into the current scope.

## Project Structure

This project uses a monorepo structure:

```text
bike-shop-connect/
├── backend/
├── frontend/
├── ai_docs/
│   ├── prototypes/
│   │   └── home-scope.html
│   ├── PROJECT.md
│   ├── BUSINESS_RULES.md
│   ├── BRAND.md
│   ├── CODING_STANDARDS.md
│   └── ROADMAP.md
├── docker/
│   ├── backend/
│   ├── frontend/
│   └── mongo/
├── docs/
│   └── api/
├── .claude/
│   └── skills/
│       ├── code-indentation/
│       ├── variable-naming/
│       └── file-header/
├── .github/
│   └── workflows/
├── docker-compose.yml
├── docker-compose.dev.yml
├── .env.example
├── .gitignore
├── AGENTS.md
└── README.md
```

### Applications

#### `backend/`

Node.js API responsible for authentication, business rules, persistence, real-time chat and third-party integrations.

#### `frontend/`

React application responsible for the public site, the community features and the admin panel.

#### `docker/`

Dockerfiles and configuration used to run the whole project with Docker Compose.

#### `ai_docs/`

Project documentation designed to provide architectural, domain and scope context for developers and AI coding agents.

#### `docs/api/`

API contract (OpenAPI), written before the endpoints are implemented.

## Documentation

Before making architectural or domain changes, read the documentation inside `ai_docs/`.

### `PROJECT.md`

Describes:

- technology stack;
- repository organization;
- backend architecture;
- frontend architecture;
- testing strategy;
- Docker setup;
- UX principles;
- architectural constraints.

### `BUSINESS_RULES.md`

Defines the current domain and business rules, including:

- Users and roles;
- Store (bikes, parts, accessories, orders);
- Trails, stops and reviews;
- Events;
- Community chats and moderation;
- Companies and sponsorships;
- Videos;
- Admin panel permissions.

This file should be treated as the primary reference for business behavior.

### `BRAND.md`

Defines the visual identity: colors, gradients, typography, the glass effect and the Figma style names.

### `CODING_STANDARDS.md`

Defines the mandatory coding standards: indentation, variable naming and the file header. AI agents receive the same rules through `AGENTS.md` and the skill files in `.claude/skills/`.

### `ROADMAP.md`

Separates current V1 scope from future evolution.

Future ideas documented in the roadmap must not automatically be considered implementation requirements.

### `prototypes/home-scope.html`

Scope prototype of the home page (animated bike, glass search bar and account button).

It may be used as a functional and visual reference.

It is not an architectural reference.

When the prototype conflicts with the current documentation, the documentation takes precedence.

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- React Router
- TanStack Query
- React Hook Form
- Zod
- Tailwind CSS
- shadcn/ui (Radix UI)
- Zustand
- Socket.IO client
- MapLibre GL or Leaflet
- Framer Motion
- Vitest
- React Testing Library
- MSW

### Backend

- Node.js
- TypeScript
- MongoDB
- Socket.IO
- JWT

> PHP as an additional service is still under discussion. Do not add it without a team decision.

### Infrastructure

- Docker
- Docker Compose
- Nginx

## Architecture

The system is initially composed of three services:

```text
┌──────────────────┐
│      React       │
│     Frontend     │
└────────┬─────────┘
         │
         │ HTTP + WebSocket (through Nginx)
         ▼
┌──────────────────┐
│     Node.js      │
│       API        │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│     MongoDB      │
└──────────────────┘
```

The system is intentionally implemented as a simple application.

Do not introduce microservices, event brokers, queues, Redis or other infrastructure without a concrete requirement.

External integrations:

- Strava API (OAuth), to import rider activities.
- Payment gateway (to be defined), for Pix and card payments.

## Roles

Users perform actions according to their role.

```text
Platform
 ├── Super Admin
 ├── Store Admin
 ├── Moderator
 ├── Partner (company)
 └── Rider (regular user)
```

Each role only sees the modules it needs. Sensitive actions (ban, delete, refund) must be recorded in a log.

## Frontend Organization

The frontend follows a feature-oriented architecture.

```text
frontend/
├── public/
├── e2e/
├── src/
│   ├── app/
│   ├── pages/
│   │   ├── home/
│   │   ├── shop/
│   │   ├── trails/
│   │   ├── events/
│   │   ├── chat/
│   │   ├── companies/
│   │   ├── videos/
│   │   ├── login/
│   │   └── admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── shop/
│   │   ├── trails/
│   │   ├── events/
│   │   ├── chat/
│   │   ├── companies/
│   │   ├── videos/
│   │   └── admin/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── api/
│   │       └── schemas/
│   ├── components/
│   │   ├── ui/
│   │   └── layout/
│   ├── hooks/
│   ├── lib/
│   ├── store/
│   ├── styles/
│   ├── assets/
│   ├── types/
│   ├── utils/
│   └── test/
│       └── mocks/
├── index.html
├── vite.config.ts
└── package.json
```

Components that belong to a specific feature should remain inside that feature.

Only genuinely shared components should be moved to the global `components/` directory.

A feature must not import from inside another feature, only from its `index.ts`.

## Backend Organization

The backend follows a module-based approach.

```text
backend/
├── src/
│   ├── config/
│   ├── database/
│   ├── realtime/
│   ├── common/
│   │   ├── guards/
│   │   ├── filters/
│   │   ├── decorators/
│   │   └── utils/
│   ├── integrations/
│   │   ├── strava/
│   │   └── payments/
│   └── modules/
│       ├── auth/
│       ├── users/
│       ├── shop/
│       ├── trails/
│       ├── events/
│       ├── chat/
│       ├── companies/
│       ├── videos/
│       └── admin/
│           ├── controllers/
│           ├── services/
│           ├── repositories/
│           ├── schemas/
│           └── dto/
├── test/
└── package.json
```

Prefer small modules with a single responsibility. Reusable business logic may be implemented as domain services.

## Theme and Brand

The visual identity is based on the colors of Brazil, with gradients and glass surfaces.

| Name | Hex | Usage |
| --- | --- | --- |
| Verde Trilha | `#0E9F4B` | Primary color, gradient start |
| Amarelo Sol | `#FFD60A` | Highlights, gradient end, focus ring |
| Azul Céu | `#2563FF` | Details, secondary buttons, avatar |
| Azul Noite | `#06142F` | Dark background |
| Névoa | `#F3F8F1` | Text on dark backgrounds, light surfaces |

Typography:

- **Bricolage Grotesque** (800): titles and logo.
- **Figtree** (400, 500, 600): body text and interface.

Theme implementation should use semantic design tokens exported from Figma (see `ai_docs/BRAND.md`).

Components should not contain duplicated hardcoded color definitions when a semantic token can represent the same purpose.

## V1 Scope

> Proposed scope. To be confirmed by the team.

The initial version focuses on:

- authentication;
- basic user roles;
- home page with search;
- bike, parts and accessories catalog;
- cart and checkout;
- trails map with filters and reviews;
- events (list, details and creation);
- community chat rooms;
- companies and sponsorship opportunities;
- videos section;
- Strava connection;
- basic admin panel with moderation queues;
- basic auditability.

See `ai_docs/ROADMAP.md` for the complete scope.

## Known Future Evolution

The architecture should allow future evolution toward:

- Used bikes marketplace;
- Rider profiles and rankings;
- Group rides and route sharing;
- Push notifications;
- Mobile app;
- Advanced moderation tools;
- Analytics;
- Multi-language support;
- Loyalty programs and coupons.

These features are not part of V1 unless explicitly stated otherwise.

## Development

### Requirements

Before running the project locally, install:

- Node.js
- Docker
- Docker Compose

### Environment Variables

Each application provides its own `.env.example`:

- `backend/.env.example`
- `frontend/.env.example`

The repository root also has a `.env.example` with the MongoDB credentials used by `docker-compose.yml`.

Copy each example file to `.env` in the same folder and fill in the values. Never commit secrets or production credentials. Real `.env` files are ignored by Git.

Backend variables:

- `MONGODB_URI`: MongoDB connection string.
- `JWT_SECRET` and `JWT_EXPIRES_IN`: token secret and lifetime.
- `CORS_ORIGIN`: allowed frontend origin(s).
- `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`: Strava OAuth credentials.
- `PAYMENT_API_KEY`: payment gateway key (gateway to be defined).

Frontend variables:

- `VITE_API_URL`: base URL of the API.

### Running Locally

Run the whole project with Docker Compose:

```bash
docker compose up -d --build
```

Run in development mode, with hot reload:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up
```

Services:

- Frontend (Docker): `http://localhost`
- Frontend (development): `http://localhost:5173`
- API: `http://localhost:3000`

MongoDB is not exposed outside the Docker network. Only the API can reach it.

Run applications directly with npm:

```bash
# API
cd backend
npm install
npm run dev
```

```bash
# Web
cd frontend
npm install
npm run dev
```

Useful commands:

```bash
docker compose logs -f api     # follow API logs
docker compose down            # stop the services
docker compose down -v         # stop and delete data (careful)
```

### Testing

The frontend uses Vitest, React Testing Library and MSW.

```bash
cd frontend
npm run test        # watch mode
npm run test:ci     # single run with coverage
```

Test files live next to the code they test (`Button.tsx` and `Button.test.tsx`).

## Release Checks

Run these before considering a release candidate ready:

```bash
# API
cd backend
npm run lint
npm run test
npm run build
```

```bash
# Web
cd frontend
npm run lint
npm run test:ci
npm run build
```

The CI (GitHub Actions) runs the same checks on every pull request.

## Code Standards

Every file must follow the team standards (full details in `ai_docs/CODING_STANDARDS.md`):

- **Indentation:** spaces only; content is 2 columns deeper than its opener and each closer is 1 column deeper than its opener (`<html>` at column 1, content at column 3, `</html>` at column 2).
- **Variable names:** English, all lowercase, separated by underscores, and extremely clear (`distance_in_kilometers`).
- **File header:** every file starts with the team header comment and a version history entry.

## Team Workflow

1. Create one branch per Kanban card, for example `feature/home-animated-bike`.
2. Open a pull request with at least one review.
3. Merge only when the CI passes.

## AI Coding Guidelines

AI coding agents working on this repository must:

1. Read `ai_docs/PROJECT.md`.
2. Read `ai_docs/BUSINESS_RULES.md`.
3. Check `ai_docs/ROADMAP.md` before introducing new functionality.
4. Treat `ai_docs/prototypes/home-scope.html` only as a functional and visual reference.
5. Prefer existing architectural patterns over introducing new ones.
6. Do not implement future roadmap features without explicit approval.
7. Do not introduce new infrastructure without a concrete requirement.
8. Use the design tokens from `ai_docs/BRAND.md` instead of hardcoded colors.
9. Preserve auditability for sensitive operations.
10. Follow `ai_docs/CODING_STANDARDS.md`: indentation, `snake_case` English variable names and the file header.
11. Add a new version entry to the file header whenever a file is changed.
12. Ask or document uncertainty instead of silently inventing business rules.

The same rules are available to agents in `AGENTS.md` and in `.claude/skills/`.

## Current Status

The project is in setup and planning.

Current focus:

```text
Planning, identity and architecture   ← CURRENT
      ↓
V1 feature implementation
      ↓
Hardening, validation and release readiness
      ↓
Operational V1 usage
```
