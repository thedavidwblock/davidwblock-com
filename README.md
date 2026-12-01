# DavidWBlock.com — Portfolio (BLOCKHEAD)

Unified personal portfolio for **David W Block** combining 3D/Unreal/dev work (ArtStation), physical museum installations & sculpture (Mercer Labs / Roy Nachum), and live music, sports & editorial photography (88MilesWest / Instagram).

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

## Production Build & GitHub Pages Deployment

```powershell
npm.cmd run build
```

Pushing to `main` automatically triggers `.github/workflows/deploy.yml` to build and deploy `dist/` to **GitHub Pages** for `davidwblock.com` (via `public/CNAME` and automatic `404.html` SPA routing).

### DNS Records for `davidwblock.com` (GitHub Pages)
Replace Framer's old DNS records at your registrar with:
- **A records** (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- **CNAME record** (`www`): `thedavidwblock.github.io`

## Adding More Photography (Instagram Export or Drive Originals)

1. Drop photos into `media-inbox/instagram-export/` inside category subfolders:
   - `live-music/`
   - `sports-combat/`
   - `stage-performance/`
   - `editorial-portraits/`
2. Run:
   ```powershell
   npm.cmd run import:instagram
   ```
3. To swap in a clean unwatermarked original for any existing photo, replace the matching file inside `public/media/photo/`.

## Editing Projects & Copy

- **Digital & Physical Projects:** `src/data/projects.ts`
- **Photography Catalog:** `src/data/photos.ts` (+ auto-merged `src/data/importedPhotos.json`)
- **Bio, Credits, Skills & Contact:** `src/data/profile.ts`
