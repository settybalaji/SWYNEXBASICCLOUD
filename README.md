# Basic Cloud Deployment (Task 2)

**Student:** R Balaji Setty (4VV25MC073) · MCA, VVCE Mysuru
**Guide:** Prof. Yashwanth Kumar R

A small static website deployed to the cloud using **GitHub Pages** with automatic deployment via **GitHub Actions**. Netlify and Vercel configs are included as alternatives.

## Live URL
`https://<your-github-username>.github.io/<repo-name>/`  ← replace after deploying

## Structure
```
site/                 Static website (index.html, style.css, script.js, 404.html)
.github/workflows/    GitHub Actions workflow for Pages deployment
docs/                 Deployment guide, screenshot checklist, submission template
netlify.toml          Netlify config (alternative host)
vercel.json           Vercel config (alternative host)
```

## Run locally
```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

Full steps: see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
# SWYNEXBASICCLOUD
