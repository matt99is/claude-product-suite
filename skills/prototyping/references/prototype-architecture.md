# Prototype Architecture

## Default stack

Use React, Vite, and JavaScript for new projects. Keep dependencies minimal. The
bundled starter is an unbranded structural foundation, not a design system to
impose on every prototype.

## Default boundaries

```text
src/
├── app/          # App shell, navigation, shared interaction state
├── components/   # Reusable UI and layout components
├── data/         # Fixtures, options, and data-shaping helpers
├── design/       # Tokens and global/shared visual rules
├── screens/      # Screen and journey composition
├── utils/        # Small cross-feature helpers when needed
└── main.jsx
```

Start smaller when the prototype is small, but keep these rules:

- Do not grow the prototype as one large component.
- Put changeable visual values in the token layer.
- Reuse a component when a visual or behavioural pattern appears twice.
- Keep fixture records and selectable options outside screen components.
- Keep state shared across screens in a focused app-level controller, reducer, or
  hook. Keep temporary form input local to its form.
- Pass data and operations through explicit props or a similarly narrow interface.
- Prefer pure transition and data helpers that Node can test without a browser.

## Prototype behaviour

Default to front-end navigation, forms, validation, realistic fixtures, and
loading, empty, error, disabled, and success states when relevant. State is
session-only: refresh may reset it. Label that limitation in the prototype rather
than pretending it persists.

Do not add authentication, a database, network APIs, analytics, production
security, or deployment infrastructure unless the user approves the expanded
scope. If an API becomes necessary, add a focused adapter boundary; screens do
not call external services directly.

## Existing projects

Read the local agent instructions and current project documentation first.
Preserve sound established conventions. Introduce only the boundaries needed for
the approved change; do not restructure a working prototype merely to resemble
the starter.
