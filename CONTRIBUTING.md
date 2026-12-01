# Contributing to Manixh02 Portfolio

Thank you for considering contributing! This document outlines the guidelines for contributing to this project.

## Code of Conduct

By participating, you agree to abide by the [Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

### Reporting Bugs

1. Check the [issues](https://github.com/ig-imanish/manixh02-v3/issues) to avoid duplicates.
2. Use the bug report template.
3. Include clear reproduction steps, environment details, and screenshots if relevant.

### Suggesting Features

1. Check existing issues for similar suggestions.
2. Use the feature request template.
3. Explain the problem you're solving and your proposed solution.

### Pull Requests

1. Fork the repository.
2. Create a branch: `git checkout -b feat/my-feature` or `fix/my-fix`.
3. Make your changes following the coding conventions.
4. Run the lint and build checks:
   ```bash
   pnpm lint
   pnpm build
   ```
5. Commit with a clear message describing the change.
6. Push and open a pull request against `main`.

## Development Setup

The project uses pnpm and Node.js 20 or newer (see the CI workflow). `package-lock.json` is not used by CI; use `pnpm-lock.yaml` and `pnpm install --frozen-lockfile` for reproducible installs.

```bash
git clone https://github.com/ig-imanish/manixh02-v3.git
cd manixh02-v3
pnpm install
pnpm dev
```

## Coding Conventions

- **TypeScript**: Use strict typing. Avoid `any`.
- **Components**: One component per file, default exported.
- **CSS**: Co-locate component styles in the same directory.
- **Formatting**: Use Prettier (see `.prettierrc`).
- **Linting**: Run `pnpm lint` before committing.
- **Naming**:
  - Components: `PascalCase`
  - Hooks: `camelCase` prefixed with `use`
  - Utilities: `camelCase`
  - Files: Match the exported name (e.g., `Button.tsx` exports `Button`).
- **Imports**: Group by: 1) external packages, 2) internal modules, 3) styles.

## Commit Messages

Use conventional commits:

- `feat:` new feature
- `fix:` bug fix
- `refactor:` code change without feature/fix
- `docs:` documentation changes
- `chore:` tooling, dependencies, CI

## Questions?

Open a [discussion](https://github.com/ig-imanish/manixh02-v3/discussions) or reach out via [work.manishh02@gmail.com](mailto:work.manishh02@gmail.com).
