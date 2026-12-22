# Mohammed Sinan — Python Backend Developer Portfolio

A responsive personal portfolio built with React, Vite and Tailwind CSS.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in the `dist/` folder.

## Deploy to Cloudflare Pages
1. Push this project to a GitHub repository.
2. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy. Future pushes to the connected branch trigger deployments.

## Personalize before publishing
- Check your contact number and email in `src/App.jsx`.
- Add your GitHub URL to `profile.github` in `src/App.jsx`.
- Replace `public/Mohammed_Sinan_CV.pdf` if you update your CV.
- Verify every project description reflects your own contribution accurately.
- The portfolio currently uses the details from the CV provided for this task.

## Notes
- No backend or database is required.
- The contact section uses direct email, telephone and LinkedIn links; it does not submit a contact form.
- The GitHub contact card appears after you add your GitHub URL.
