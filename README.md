# Rajan Prajapati — Independent Web Developer & Digital Solutions

A bright, editorial freelance web development portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Quick Start (Windows PowerShell)

```powershell
# 1. Extract the zip and open the folder
cd rajan-prajapati-portfolio

# 2. Install dependencies
npm install

# 3. Run local development server
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

## Deploy to GitHub

```powershell
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/lezigoO/<your-repo-name>.git
git push -u origin main
```

## Deploy to Netlify

1. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
2. Select your GitHub repository.
3. Netlify automatically detects `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**.

## Included Contact Placeholders

Update `src/components/Contact.tsx` with your preferred Email, LinkedIn URL, and WhatsApp link, and optionally connect `VITE_CONTACT_ENDPOINT` in `.env` (from `.env.example`).
