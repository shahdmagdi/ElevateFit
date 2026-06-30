# Elevate Fit

A health platform for Egypt, built with React + Vite + Tailwind CSS. Helps users
track BMI, follow diet plans, log exercises, and monitor progress in the fight
against obesity and diabetes.

## Tech stack
- React 18 + Vite
- React Router (client-side routing)
- Tailwind CSS (dark theme, lime-green accent)
- Recharts (dashboard charts)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To build for production:
```bash
npm run build
```

## Pages
- `/` — Home / landing page
- `/awareness` — Health stats + BMI calculator
- `/exercises` — Filterable exercise library
- `/diet-plan` — Calorie calculator + meal plans + food guidance
- `/progress` — Progress tracker + achievements
- `/dashboard` — User dashboard with charts (requires login)
- `/transformation` — Before/after success stories
- `/contact` — Contact form
- `/login` — Login / Register

## Notes
This is a frontend-only scaffold. Login is currently mocked client-side
(no real backend/auth) — calling login(email) just sets a local user object.
Forms (progress entries, contact, etc.) store data in component state only and
won't persist on refresh. Hook up a real backend (e.g. Flask, like the
Rossy Resilience project) to add persistence, real auth, and APIs.
