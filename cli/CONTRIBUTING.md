# Contributing to manixh-portfolio

Thanks for your interest in contributing! Here's how to get started.

## Development Setup

1. Fork and clone the repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/manixh-portfolio.git
   cd manixh-portfolio
   ```

2. No install needed — zero dependencies. Just make your changes.

3. Test locally:
   ```bash
   npm link
   cd /tmp/test-project
   manixh-portfolio --force
   ls  # verify all 5 files exist
   npm unlink -g manixh-portfolio
   ```

## How to Contribute

### Reporting Bugs

Open an issue with:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Your Node.js version (`node -v`)

### Suggesting Features

Open an issue with:
- What you'd like to see
- Why it would be useful
- Any implementation ideas

### Submitting Changes

1. Create a branch:
   ```bash
   git checkout -b feat/my-feature
   ```

2. Make your changes in `cli/`.

3. Test the CLI against a scratch folder.

4. Commit with a clear message:
   ```
   add: --verbose flag for detailed output
   fix: handle permission errors gracefully
   docs: update README examples
   ```

5. Push and open a PR against `main`.

## Commit Convention

Use prefix-based messages:

| Prefix | When |
|--------|------|
| `add:` | New feature or file |
| `fix:` | Bug fix |
| `docs:` | Documentation only |
| `refactor:` | Code change that neither fixes a bug nor adds a feature |
| `test:` | Adding or updating tests |
| `chore:` | Maintenance tasks |

## Code Style

- Zero dependencies — Node built-ins only
- ES modules (`import`/`export`)
- No semicolons (match existing style... or do, we're flexible)
- Keep it simple — this is a small CLI tool

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
