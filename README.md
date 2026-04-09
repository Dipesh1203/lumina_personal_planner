# Lumina Calendar

An interactive frontend calendar built with Next.js and React. It focuses on polished UI, responsive layout behavior, and a simple note-taking workflow without any backend, database, or API.

## Submission Links

- Source Code: <https://github.com/your-username/your-repo>
- Video Demonstration: <https://www.loom.com/share/your-video-link-or-youtube-link>
- Live Demo: <https://your-deployment-url.vercel.app>

Replace the placeholder links above with your actual repository, recording, and deployment URLs before submitting.

## What It Does

- Month-by-month calendar navigation with a responsive desktop and mobile layout.
- Notes panel for adding and removing short planning items.
- Theme-aware UI with light and dark styling states.
- Print/export action for a simple shareable output.
- Visual treatment designed to keep text readable against both light and dark surfaces.

## Why These Choices

- Next.js App Router keeps the structure lightweight and easy to deploy.
- React state is used directly for the month view, notes, and theme toggle, which keeps the component tree simple.
- The UI is intentionally front-end only to match the assessment scope and avoid unnecessary backend complexity.
- Styling is driven by Tailwind utilities and small custom CSS additions for predictable responsive behavior.

## Project Structure

- `app/` - global shell, page entry, and shared styles.
- `components/CalendarApp.tsx` - top-level calendar container and header actions.
- `components/WallCalendar.tsx` - month navigation, notes, and calendar grid.

## Local Setup

### Prerequisites

- Node.js 18+ recommended
- npm, pnpm, yarn, or bun

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

If port 3000 is already in use, Next.js will automatically choose another available port.

### Build for Production

```bash
npm run build
npm start
```

## Demo Checklist

When recording the required video, show these interactions clearly:

1. Day range / month navigation using the previous and next controls.
2. Adding and removing notes in the planner panel.
3. Desktop layout behavior.
4. Mobile layout behavior, including how the calendar and notes stack.

## Notes

- This project is intentionally frontend-only.
- No backend, database, or API is required.
- If persistence is added later, keep it client-side with `localStorage` or static mock data to remain within scope.
