# Jerry Torres Portfolio

A professional one-page portfolio and resume website built with Next.js, React, and TypeScript for deployment on Vercel.

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Edit Content

Most resume and portfolio content is stored in `data/portfolio.ts`.

Update that file to change:

- Name, title, summary, email, phone, and links
- Experience entries
- Skills
- Project highlights
- Certification and education details

The GitHub link is currently a placeholder. Replace it in `data/portfolio.ts` when your preferred GitHub profile URL is ready.

## Add The Resume PDF

Place the downloadable PDF at:

```text
public/resume.pdf
```

The site links to that file from the hero and contact sections.

## Build

```bash
npm run build
```

## Deploy To Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Deploy.

Vercel will run `npm install` and `npm run build` automatically.
