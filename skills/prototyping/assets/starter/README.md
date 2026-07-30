# Local browser prototype

This is a local browser prototype for exploring and testing front-end journeys.
It uses realistic fixture data and session-only state; refreshing the page resets
the experience. It is not a production system.

## Current experience

The checked-in starter demonstrates the project boundaries only. Replace the
generic screen, content, tokens, and fixtures with the approved prototype before
handoff.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Use the local address printed by Vite. There are two verification gates:

```bash
npm run check:fast   # tests only, for small changes
npm run check        # tests and a production build, before handoff
```

## Documentation

- `AGENTS.md`: instructions for AI-assisted changes.
- `docs/PROTOTYPE.md`: current fidelity, sources, flows, assumptions, gaps, and
  next actions.
