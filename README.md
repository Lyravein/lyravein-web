# lyravein-web

Static personal portfolio and project pages hosted at [lyravein.my.id](https://lyravein.my.id) on Vercel.

[![Website](https://img.shields.io/badge/Website-lyravein.my.id-0a0922?style=for-the-badge)](https://lyravein.my.id)
[![Discord](https://img.shields.io/badge/Discord-lurafinn-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/users/543678254318485515)
[![GitHub](https://img.shields.io/badge/GitHub-Lyravein-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Lyravein)

## Routes & Structure

| Path | File / Target | Description |
| :--- | :--- | :--- |
| `/` | `index.html` | Editorial portfolio for Johan Firmansyah (portrait, HypoXia & Game Hub case studies, live GitHub repos, education, stack, contact) |
| `/game-hub/` | Rewritten via `vercel.json` | Reverse proxy to `https://game-hub.lyravein.my.id/game-hub/` |
| `/Project/` | `Project/index.html` | Unlisted interactive surprise page (`noindex`, disallowed in `robots.txt`) |

Other root files:
- `vercel.json`: Redirects, `/game-hub` proxy rewrites, security headers (CSP, HSTS, Referrer-Policy, Permissions-Policy), and cache rules.
- `robots.txt` & `sitemap.xml`: Search engine indexing configuration.
- `og-image.png`: 1200x630 Open Graph preview artwork.

## Local Preview

This is a zero-build static site. Serve the repository root with any static file server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` or `http://localhost:8000/Project/`.

> Note: `/game-hub/` rewrites and custom response headers are applied by Vercel in production and are not active under `python3 -m http.server`.
