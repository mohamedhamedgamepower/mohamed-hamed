# Mohamed Hamed — Data Analyst Portfolio

A premium, bilingual (English/Arabic with full RTL support) portfolio website built with:

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **lucide-react** icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add your CV

Drop your PDF file into `public/Mohamed-Hamed-CV.pdf` — the "Download CV" button already links to it.

## Editing content

All text (English + Arabic) lives in one place: `lib/content.ts`.
Contact details (email / WhatsApp / social links) live in `contactInfo` at the bottom of the same file.

## Editing design

- Colors, animations and fonts: `tailwind.config.ts` and `app/globals.css`
- Every section is its own component inside `components/`

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No extra environment variables required.
4. Click **Deploy**.

## Structure

```
app/            → routes, layout, global styles
components/     → all page sections (Hero, About, Skills, Projects, Contact, etc.)
lib/            → i18n context + bilingual content data
public/         → static assets (add your CV + og image here)
```
