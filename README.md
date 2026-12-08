# M. Sakib Sadman Arian — Portfolio (`msadmanarian/me`)

Personal portfolio and printable CV site for **M. Sakib Sadman Arian** — B.Sc. Computer Science & Engineering candidate at AIUB (Dhaka, Bangladesh), AI/ML researcher, and full-stack software developer.

- **Portfolio Site (GitHub Pages):** `https://msadmanarian.github.io/me/`
- **GitHub Profile:** `https://github.com/msadmanarian`
- **Email:** `msadmanarian@gmail.com` · `23-54986-3@student.aiub.edu`

## Highlights

- **Research & Publications:**
  - **IEEE 14th ICECE 2026 (BUET Dhaka, Paper #859):** *Seasonality-Aware Explainable Electricity Demand Forecasting for Power System Operators* (`LightGBM` + `TreeSHAP`, 62.51% RMSE reduction, 98.90% explanation consistency)
  - **ICEI 2026 (Atomic Energy Centre Dhaka, Abstract PP062-RGE047):** *Analysis of the Prospect and Challenges of Integrating Renewable Energy System into Bangladesh's National Grid for a Sustainable Energy Future*
  - **7th IEOM Bangladesh Conference (AIUB, Paper ID 195):** *The Impact of Family Influence on the Educational Choices of Bangladeshi Female Medical Aspirants* (1st & Corresponding Author)
  - **Undergraduate Thesis (`FedSheafTwin`):** Privacy-Preserving Personalized Cellular Sheaf Digital Twins for Label-Free Biomechanical Dysfunction Detection (`SO(d)` Cayley transform, Sheaf Dirichlet Energy, `FedRep`/`Ditto`, `DP-SGD`)
- **Flagship Projects:** `BanglaBench`, `Agent-Research (CogniMesh)`, `HermesAG`, `PersonalBrain`, `ThermalPVViTSeg`, `Galaxy Explorer` (C# / .NET 9 / WinUI 3), `QueueStorm Investigator` (FastAPI / Gemini / Docker), `Bachelors' Meal Manager` (React 19 / TypeScript / Dexie.js), `MangoBugs`, `A-Genetic-Hybrid-`
- **Leadership & Honors:** National 5th Place (MOS PowerPoint), NASA Space Apps Project Lead (`Team Astrova`), AIESEC in Bangladesh, Binary ICT Founder, AIUB University Research Club

## Structure

```text
.
├── index.html                  # Main responsive portfolio page
├── resume.html                 # Printable CV / Resume view
├── styles.css                  # Themeable dark/light + print CSS
├── data.js                     # Structured portfolio data
├── script.js                   # Filtering, search, modal, theme toggle & clipboard UX
├── assets/favicon.svg          # Vector monogram icon
├── .nojekyll                   # Static serving on GitHub Pages
├── .github/workflows/pages.yml # Automated GitHub Pages deployment workflow
├── LICENSE                     # MIT License
└── README.md
```

## Local Preview

No build step is required. Open `index.html` directly in any browser, or run a local HTTP server:

```bash
python -m http.server 8080
```

## Deploying to `github.com/msadmanarian/me`

1. Create or ensure the repository `https://github.com/msadmanarian/me` exists on GitHub.
2. Push `main`:
   ```bash
   git push -u origin main
   ```
3. In GitHub repository **Settings → Pages**, choose **GitHub Actions** as the source (or **Deploy from a branch → `main` / `/ (root)`**). The site will publish at `https://msadmanarian.github.io/me/`.
