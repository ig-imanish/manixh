# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.x     | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by emailing
[work.manishh02@gmail.com](mailto:work.manishh02@gmail.com).

Do **not** open a public issue for security vulnerabilities.

We will acknowledge receipt within 48 hours and provide a timeline for a
fix. You should receive updates at least every 5 business days.

## Environment Variables

Server-side API keys (`VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID`)
are configured on the hosting platform (Vercel), never in client code. The
values in `.env.example` are blank placeholders. When deploying your own instance:

1. Create a Vercel token at https://vercel.com/account/settings/tokens
2. Add the token and project IDs as environment variables on the hosting
   platform.
3. Never commit your real `.env` file to version control.

## Best Practices

- Keep all dependencies up to date.
- Use environment variables for all secrets and configuration.
- Validate user inputs at the application boundary.
- Enable Content Security Policy headers in production.
