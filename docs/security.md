# Security for public sites

A site's look can always be copied: everything the browser shows is public. Protect what matters instead.

## Do

- Keep business logic, pricing rules and every API key on the server. Only `NEXT_PUBLIC_` values reach the browser, so nothing secret gets that prefix.
- Commit `.env.example` with names only. `.env*` files stay in `.gitignore`.
- Validate every form and API input on the server (the same `zod` schema as the client).
- Rate-limit form and API routes; add a honeypot field; add Cloudflare Turnstile if spam appears.
- Set security headers: Content-Security-Policy, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS.
- Use bot protection (for example Cloudflare) with verified search and AI crawlers allowed, so abusive scrapers are blocked without hiding the site from Google.
- Keep dependencies updated; check `npm audit` before each release.

## Do not

- Do not use tools that feed fake data to crawlers, trap bots in loops or scramble the code. They break search and AI visibility, which is the opposite of what a marketing site needs.
- Do not install agent skills or packages from unknown authors without reading their files first.
- Do not commit client data, credentials, private links or analytics IDs into a public repo.
