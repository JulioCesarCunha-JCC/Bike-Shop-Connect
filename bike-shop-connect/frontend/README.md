# Bike Shop Connect – Frontend

React + TypeScript + Vite application.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

- `npm run dev`: development server.
- `npm run build`: type-check and production build.
- `npm run lint`: Oxlint.
- `npm run preview`: serve the production build locally.

## Structure

```text
src/
├── main.tsx            # entry point
├── app/                # routes
├── pages/
│   ├── home/           # HomePage.tsx + HomePage.css
│   └── login/          # LoginPage.tsx + LoginPage.css
├── components/
│   ├── bike/           # animated 3D bike
│   └── ui/             # glass search bar, account button
└── styles/             # tokens, global, glass, index
```

Each page and component keeps its own `.css` file next to it. Shared styles live in `src/styles/`.
Coding standards (indentation, naming, file header): see `ai_docs/CODING_STANDARDS.md` in the repository root.
