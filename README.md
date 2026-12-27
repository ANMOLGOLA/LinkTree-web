# Anmol Gola — Social Hub & QR Codes

Static Linktree-style profile with live looping MP4 wallpapers, 3D Bento cards, instant Flip-for-QR digital pass, Dark/Light mode, Interstellar cosmic BGM, and zero-backend WhatsApp/Email quick messaging.

## Before Deploying
Update your real contact info in `config.js`:
- `contact.whatsappNumber` (country code + number, no `+` or spaces)
- `contact.whatsappCommunityUrl` (your WhatsApp Community invite URL)
- `contact.email` (your email address)
- Update the matching `whatsapp` and `whatsapp-community` URLs in `links`.

## Deploy to Vercel
**Option A — GitHub + Vercel (Recommended)**
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, keep **Framework Preset: Other**, and click **Deploy**.

**Option B — Vercel CLI**
```bash
npx vercel --prod
```
