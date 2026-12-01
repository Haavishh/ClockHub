# Contributing to Customizable Digital Clock

Thank you for your interest in contributing! Here is how to get started and submit changes smoothly.

## Getting Started

1. Fork the repository and clone your fork locally.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Making Changes

1. Create a descriptive branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
   Use prefixes like `feat/`, `fix/`, `docs/`, or `chore/`.
2. Keep changes focused and well-typed in TypeScript.
3. Follow the existing styling conventions (Tailwind CSS utility classes and `.editorconfig` formatting).

## Verification Before Opening a Pull Request

Run both checks locally and make sure they pass without errors:

```bash
npm run lint
npm run build
```

## Submitting a Pull Request

- Fill out the pull request template with a clear summary of your changes.
- Reference any related issues (e.g., `Closes #12`).
- Include screenshots or screen recordings for any visual or theme changes.

## Code of Conduct

All contributors are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
