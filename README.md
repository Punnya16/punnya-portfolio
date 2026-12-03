# Punnya Bhatnagar — AI/ML Engineer Portfolio

A recruiter-focused portfolio for machine learning engineering, cloud data workflows and applied AI. Built with Next.js App Router, TypeScript and a responsive editorial design system.

## Featured work

- [ANOFIND](https://github.com/Punnya16/anofind) — local data profiling, quality checks, anomaly detection and drift investigation.
- [AI Competitive Intelligence Platform](https://github.com/Punnya16/AI_Competitive_Intelligence_Platform) — Streamlit RAG application with a published demo and repository screenshots.
- [Stock Market News Sentiment Analysis](https://github.com/Punnya16/Stock-Market-News-Sentiment-Analysis) — notebook workflow comparing embeddings for labeled financial-news sentiment.
- [Pneumonia Detection Project](https://github.com/Punnya16/Pneumonia-Detection-Project) — group notebook project on chest X-ray classification and opacity localization; educational, not clinically validated.

## Tech stack

Next.js App Router, TypeScript, React, Tailwind CSS, Framer Motion and Lucide icons. Project descriptions are served from local TypeScript data; GitHub is never called at runtime. The site has no backend, database, paid API or required secret.

## Project screenshots and visuals

ANOFIND and competitive-intelligence previews below are genuine screenshots hosted by the public project repositories. The sentiment chart reproduces the notebook label counts (170 neutral, 99 negative, 80 positive); the pneumonia visual is a clearly labeled objective diagram, not a model output.

![ANOFIND dashboard using generated sample data](https://raw.githubusercontent.com/Punnya16/anofind/main/assets/screenshots/dashboard.png)

![Competitive intelligence dashboard](https://raw.githubusercontent.com/Punnya16/AI_Competitive_Intelligence_Platform/main/images/1dashboard.png)

![Stock sentiment notebook label counts](public/projects/stock-sentiment.svg)

![Pneumonia project objective diagram](public/projects/pneumonia-workflow.svg)

## Local installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run typecheck
npm run build
npm start
```

## Resume

The resume PDF was not present in the supplied task attachment folder. Add the exact PDF at `public/resume/Punnya-Bhatnagar-Resume.pdf` and set `resumeUrl` in `data/profile.ts` to enable the download action. The current site marks this item as pending instead of serving a fabricated file.

## Deployment

Import this repository into Vercel, keep the detected Next.js defaults, and deploy on Hobby. Set the available project name (for example, `punnya-bhatnagar`) to obtain a free `vercel.app` URL. Update `canonicalBaseUrl` in `data/profile.ts` after Vercel assigns the final subdomain. This portfolio has no secrets or paid service requirement.

## Content and editing

- [PORTFOLIO_GUIDE.md](PORTFOLIO_GUIDE.md) explains how to update profile, experience, education, skills and contact settings.
- [PROJECT_CONTENT_GUIDE.md](PROJECT_CONTENT_GUIDE.md) describes project data, visuals, architecture and video configuration.
