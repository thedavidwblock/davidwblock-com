# DavidWBlock.com — Portfolio (BLOCKHEAD)

Unified personal portfolio for **David W Block** combining 3D/Unreal/dev work (ArtStation), physical museum installations & sculpture (Mercer Labs / Roy Nachum), and live music, sports & editorial photography (88MilesWest / Instagram).

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

## Production Build

```powershell
npm.cmd run build
```

Static production files are generated in `dist/`, ready to deploy to **Cloudflare Pages**, **Vercel**, or **Netlify** and connect to `DavidWBlock.com`.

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
