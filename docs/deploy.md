# Deploy: preview on an IP, then go live

How a finished site goes online before the domain is ready, while keeping shared servers safe. The full launch checks are in [go-live.md](go-live.md).

## The setup

- **Next.js standalone image.** `output: "standalone"` (switched on by an env flag so local dev is unchanged), a multi-stage Dockerfile (`npm ci`, build, copy `.next/standalone`, `.next/static` and `public`), `sharp` for images, a non-root user, port 3000. Build-time values (`NEXT_PUBLIC_*`) come from `web/.env.production`, passed as a build secret, never baked into git.
- **Registry.** One image repository per site in the cloud registry. Tags are versions (`v0.1.0`), never `latest`. Each environment gets its own build, because public values are baked in.
- **Server.** A shared VM running Docker Compose. Each site is one compose service with its own port (the IP preview), its own fixed address on the shared network, `restart: unless-stopped` and its own env file.
- **Preview link.** `http://<server IP>:<port>` until the domain is live. Previews stay `noindex` with a blocking `robots.txt`; only the production domain turns indexing on.

## Scripts (copy them per project)

| Script | What it does |
|---|---|
| `version-info.sh` | Read-only: package version, git tags, registry tags, what runs on the server, next tag |
| `prepare-release.sh <tag>` | Bumps the version and turns the changelog's Unreleased section into a dated release |
| `build-docker.sh <tag> <env>` | Builds with that environment's values, pushes the image, tags git |
| `vm-snapshot.sh` | Read-only: every container, image and status, the compose file hash and the HTTP code of every site on the server |
| `add-service.sh <env> <tag> [--dry-run]` | One-time: adds only this site's service block, after checking its port and address are free |
| `deploy-tag.sh <env> <tag>` (with `DRY_RUN=1`) | Every later deploy: changes only this site's image line |
| `record-deploy.sh <env> <tag>` | Verifies the server, writes the deploy into the changelog and deployment notes |

## Safety rules on a shared server

1. **Ask before any cloud change** (registry, compose, firewall, DNS). One yes covers one action.
2. **Snapshot before and after.** Every other site's container, image and HTTP code must be identical afterwards. Only this site's lines may change.
3. **Dry run first.** The compose diff must be exactly this site's block (first deploy) or one image line (later deploys). Back up the compose file; restore it on any failure.
4. **Name the service** on every command (`docker compose up -d --no-deps <site>`). Never a bare `up`, `down`, `restart`, `pull` or `system prune`.
5. **Temporary registry login.** Copy a short-lived token as a private file, log in, pull, always log out. Never print or commit tokens. On Windows, send remote scripts as base64, never through stdin.
6. **Check resources** before adding a service (free memory and disk); start only what is needed.
7. **Local disk.** Docker builds fill the local disk over time; prune the build cache between releases.

## Domain day

Point DNS at the server, add the site's reverse-proxy block (HTTP first, then certificates, then HTTPS), rebuild with the real site URL and indexing on, then run every line of [go-live.md](go-live.md) on the domain and close the IP preview.
