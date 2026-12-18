# Deployment Guide: Static Site on GitHub Pages

## 1. Objective
Deploy a small static site to a public cloud-like host, with documented steps and screenshots.

## 2. Tools & platform
| Item | Choice |
|---|---|
| Host | GitHub Pages (free, HTTPS by default) |
| CI/CD | GitHub Actions (`.github/workflows/pages.yml`) |
| Site | HTML, CSS, JavaScript (no build step) |
| Editor | VS Code |
| Alternatives | Netlify, Vercel (configs included) |

## 3. Steps

### Step 1: Test locally
```bash
cd site
python3 -m http.server 8000
```
Open http://localhost:8000. 📸 *Screenshot 01: local site*

### Step 2: Create a GitHub repository
1. Go to github.com → **New repository**.
2. Name it e.g. `basic-cloud-deployment`, set **Public**, create it.

📸 *Screenshot 02: new repository*

### Step 3: Push the project
```bash
cd basic-cloud-deployment
git init
git add .
git commit -m "Initial commit: static site and Pages workflow"
git branch -M main
git remote add origin https://github.com/<username>/basic-cloud-deployment.git
git push -u origin main
```
📸 *Screenshot 03: files in GitHub repo*

### Step 4: Enable GitHub Pages
Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

📸 *Screenshot 04: Pages settings*

### Step 5: Run the workflow
Repo → **Actions** tab → "Deploy static site to GitHub Pages" runs on push (or click **Run workflow**). Wait for the green check.

📸 *Screenshot 05: successful workflow run*

### Step 6: Open the live site
URL: `https://<username>.github.io/basic-cloud-deployment/`

📸 *Screenshot 06: live site in browser showing the URL bar and HTTPS lock*

### Step 7: Verify an update redeploys
Edit text in `site/index.html`, commit and push; confirm the live page updates.

📸 *Screenshot 07: updated live page*

## 4. Alternative: Netlify (no Git needed)
1. Go to app.netlify.com/drop.
2. Drag and drop the `site` folder.
3. Copy the generated `*.netlify.app` URL.

## 5. Alternative: Vercel
1. Import the GitHub repo at vercel.com/new.
2. Output directory: `site`, framework: Other. Deploy.

## 6. Troubleshooting
| Problem | Fix |
|---|---|
| 404 on live URL | Pages source must be set to **GitHub Actions**; check workflow finished |
| Workflow fails on `configure-pages` | Enable Pages in Settings first |
| CSS not loading | Use relative paths (`style.css`), not `/style.css`, on project pages |
| Old content showing | Hard refresh (Cmd+Shift+R) |

## 7. Conclusion
The static site was deployed to a public cloud host with automated CI/CD, served over HTTPS, and verified with a redeploy.
