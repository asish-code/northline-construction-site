# Northline — Construction company website

A responsive, multi-page marketing website for a design-led construction company. Built with semantic HTML, CSS and vanilla JavaScript; no build step or package installation is required.

## Pages

- `index.html` — home, services overview, featured work and contact call-to-action
- `services.html` — new builds, renovations, interiors and the project process
- `projects.html` — filterable project portfolio
- `about.html` — company story, principles and accessible FAQ
- `contact.html` — validated project enquiry, planning-range calculator and privacy note

## Project structure

```text
.
├── about.html
├── contact.html
├── index.html
├── projects.html
├── services.html
├── assets/
│   ├── css/styles.css
│   ├── images/favicon.svg
│   └── js/main.js
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```

## Run locally

Open `index.html` directly in a browser, or serve this folder with any static HTTP server. The site has no runtime dependencies. Project photography and web fonts are loaded from Unsplash and Google Fonts; replace these with licensed, optimized company-owned assets for a production launch.

## Before launch

This is a polished starter site, not a substitute for company-specific content or a configured lead-management service. Before publishing:

1. Replace the sample company name, project descriptions, locations, email address, service area, and imagery with verified company information.
2. Replace illustrative project cards and portfolio photography with real completed work and confirm image rights.
3. Configure the enquiry destination (`hello@northline.build`) in `assets/js/main.js` and the page footers. The current form validates in the browser and opens a pre-filled email; it does not submit to a server or store leads. Connect a reputable form service or a secured backend if you need direct online submissions.
4. Localize the estimate calculator's currency, assumptions, and rates in `assets/js/main.js` and `contact.html`. Its output is illustrative only, not a quote.
5. Add a verified privacy policy and any required business, licensing, accessibility, and legal disclosures.

## GitHub Pages deployment

The workflow at `.github/workflows/pages.yml` publishes this static site to GitHub Pages when pushed to the repository's `main` branch.

1. Create an empty repository on GitHub (do not initialize it with another README).
2. From this folder, initialize Git and push the site. Replace the placeholders with your repository details:

   ```powershell
   git init
   git add .
   git commit -m "Add Northline construction website"
   git branch -M main
   git remote add origin https://github.com/<ACCOUNT>/<REPOSITORY>.git
   git push -u origin main
   ```

3. In repository settings, enable **Pages → Build and deployment → GitHub Actions**.
4. The first workflow run publishes the site at the URL shown in the Pages settings.

Alternatively, use GitHub Desktop to create a repository from this folder and publish it. GitHub authentication is required to push.
