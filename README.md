# Vision Associates & Aira Interior and Contractors — Website

React + Vite + Tailwind CSS. Responsive for phone, tablet and desktop.


## Run it
```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production files go to /dist
```

## Deploy (free)
Upload the `dist` folder to Netlify, Vercel or Cloudflare Pages
(or connect the GitHub repo; build command `npm run build`, output `dist`).

## Update content — edit `src/data/site.js`
- Phone / WhatsApp number, desk hours: `CONTACT`
- Hero photo caption and stats: `HERO`
- Services: `SERVICES`
- Completed houses: `PROJECTS` (copy one block, add its photo to `public/images`)

## Replace the photos
The images in `public/images/` are low-resolution stand-ins cropped from your design screenshot.
Replace them with your real photos, keeping the same file names (or change the paths in `site.js`):
- `hero.jpg` – futuristic home (16:9, about 1600×900)
- `project-1.jpg` … `project-4.jpg` – completed houses (16:9, about 1600×900)
