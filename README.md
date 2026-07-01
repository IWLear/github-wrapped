# GitHub Wrapped

A full-stack TypeScript application that generates a shareable, animated year-in-review card for any GitHub user.

## Overview

`github-wrapped` fetches live GitHub stats and renders a GitHub-style wrapped experience in a monochrome black-and-white theme.

The app includes:

- A Vite + React + TypeScript frontend
- Tailwind CSS for styling and Framer Motion for animations
- An Express backend that gathers GitHub user data and computes summary metrics
- A final dashboard slide showing all key stats at once
- No database: data is fetched live and cached in memory for 10 minutes
- Downloadable PNG snapshots of the final summary slide

## Project Structure

```text
github-wrapped/
├── client/          # Vite React app
│   ├── src/
│   │   ├── components/
│   │   │   ├── StatCard.tsx
│   │   │   ├── LanguageChart.tsx
│   │   │   ├── StreakCalendar.tsx
│   │   │   ├── WrappedSlide.tsx
│   │   │   ├── ShareButton.tsx
│   │   │   └── StatsDashboard.tsx
│   │   ├── hooks/
│   │   │   └── useWrapped.ts
│   │   └── pages/
│   │       ├── Home.tsx
│   │       └── Wrapped.tsx
├── server/
│   ├── src/
│   │   ├── routes/stats.ts
│   │   ├── schemas/wrapped.ts
│   │   ├── services/github.ts
│   │   ├── transformers/wrapped.ts
│   │   └── index.ts
└── shared/
    └── types.ts
```

## Features

- Username search and live GitHub stats fetch
- Animated slide deck with auto-advance
- GitHub-style streak calendar
- Language breakdown bars styled in grayscale
- Final dashboard with all metrics in one place
- Share/download final summary slide as PNG
- Error handling for invalid usernames and API rate limits
- Loading skeleton UI for a polished experience

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api/stats/:username

## Build

```bash
npm run build
```

## Docker

Build and run with Docker:

```bash
docker build -t github-wrapped .
docker run -p 3000:3000 -p 5173:5173 github-wrapped
```

## Security

- `npm audit` reports no known vulnerabilities in the current dependency tree.
- The backend caches GitHub requests for 10 minutes to reduce repeated API usage.
- No user data is stored persistently.

## Notes

- The UI uses a black-and-white aesthetic to match GitHub's visual style.
- Stats are fetched from the GitHub REST API v3 and transformed server-side.
- The final dashboard slide shows a complete metrics overview at the end of the wrapped experience.

## License

MIT
