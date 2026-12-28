# artwithsmiles.org

Plain HTML/CSS/JS website with no build step and no server. Everything in `docs/` is the live site.

- Preview: `node preview.mjs`, then open http://localhost:4173
- `docs/*.html` and `docs/events/*.html` are the pages. The header and footer are repeated in each one, so change them everywhere.
- `docs/styles.css` is precompiled Tailwind taken from the original build. Only classes already in it work; append new rules at the end.
- `docs/site.js` runs the header, mobile menu, tabs and fade-ins.

## Hosting: GitHub Pages

Settings > Pages > Deploy from a branch > `main` / `docs`, then set the custom domain to `artwithsmiles.org`.

DNS is at IONOS. Point the site at GitHub:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `salsamanchester.github.io` |

Remove the old Replit A records (34.111.179.208) for `@` and `www`. Leave the MX and SPF records alone: they run the email.
