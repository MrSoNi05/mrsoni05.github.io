# Sanyam Soni — Cybersecurity Engineering Portfolio

A responsive static portfolio for security operations, SIEM/SOAR delivery, platform engineering, detection work and practical automation. The site is built with browser-native HTML, CSS and JavaScript; it has no runtime dependencies, backend or third-party analytics.

## Local preview

Requirements: Node.js 20 or later and npm.

```powershell
npm run check
npm run build
python -m http.server 8000 -d dist
```

Open `http://127.0.0.1:8000/`. The terminal accepts only its documented portfolio commands and never executes operating-system commands or arbitrary code.

## Project cards

All 13 independent projects are described at a high level using their reviewed offline behavior. Every repository remains private, and the site exposes no source code or demo endpoint. Details label their synthetic data and boundaries. No screenshot or live demo is claimed.

## GitHub Pages

The repository currently publishes from `main` at `/` (repository root). Keep that working setting: the checked-in static files are the deployable site, and GitHub Pages publishes them after a reviewed merge to `main`. `npm run build` creates a mirrored `dist/` output for local and CI verification. `.github/workflows/quality.yml` runs the checks for pull requests and the redesign branch; it does not publish an unreviewed PR.

## Accessibility and privacy

- Semantic sections, skip link, keyboard-visible focus and accessible mobile navigation.
- Theme preference is stored locally when browser storage is available.
- Network canvas and reveal effects respect reduced-motion preferences.
- No contact data is guessed. LinkedIn, email and resume remain clearly marked as not supplied.
- No forms, analytics, cookies, app API calls or external project links are used. Google Fonts is an optional stylesheet request with system-font fallbacks.

## Factual scope

Experience, education, employer and training details are carried forward from the existing portfolio. The FortiSIEM 7.2 Analyst item is labeled completed training, not a professional certification. Professional client work is anonymized at a high level.
