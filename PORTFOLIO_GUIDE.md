# Portfolio guide

## Profile and contact

Edit `data/profile.ts` to change the name, role, location, email, GitHub, LinkedIn, canonical URL and resume setting. `showPhone` controls whether the phone number appears publicly; it is off by default. When the resume PDF is available, save it as `public/resume/Punnya-Bhatnagar-Resume.pdf` and set `resumeUrl` to `/resume/Punnya-Bhatnagar-Resume.pdf`.

## Experience, education and skills

Edit `data/experience.ts`, `data/education.ts` and `data/skills.ts`. Each entry is data-driven and appears on the homepage.

## Projects, screenshots and demos

Project content lives in `data/projects.ts`. Each project has a stable `slug`, description, stack, architecture steps, evidence notes, screenshot list, repository and optional `demoUrl`. Screenshots may point to repository-hosted files or local assets under `public/projects/`. Use descriptive alt text and caption the source of notebook-derived visuals. For a YouTube URL, change the demo rendering logic in `components/site.tsx` to use a privacy-enhanced embed; MP4 files can be linked from a public `public/videos/` asset and use the existing video player.

## Updating links

Update project `repo` URLs and profile URLs in the data files. The portfolio does not call the GitHub API at runtime.

## Local development and deployment

Run `npm install`, `npm run dev` for local work, and `npm run build` before deploying. Import the GitHub repository into Vercel and select the free Hobby plan. Keep credentials in Vercel environment settings; this static portfolio needs no API key or backend.
