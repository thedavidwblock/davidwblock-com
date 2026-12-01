import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Drop unzipped Instagram media export folders (or any local JPG/PNG/WEBP photos)
 * into: C:\DavidWBlock\media-inbox\instagram-export\<category-folder>\
 *   e.g. live-music/, sports-combat/, stage-performance/, editorial-portraits/
 *
 * Then run: npm run import:instagram
 *
 * Copies images into public/media/photo/imported/ and writes src/data/importedPhotos.json
 * which the Photo gallery automatically merges in!
 */
const ROOT = process.cwd();
const INBOX = path.join(ROOT, 'media-inbox', 'instagram-export');
const DEST = path.join(ROOT, 'public', 'media', 'photo', 'imported');
const MANIFEST = path.join(ROOT, 'src', 'data', 'importedPhotos.json');

const CATEGORY_MAP = {
  'live-music': 'Live Music',
  'music': 'Live Music',
  'concerts': 'Live Music',
  'sports': 'Sports & Combat',
  'sports-combat': 'Sports & Combat',
  'combat': 'Sports & Combat',
  'mma': 'Sports & Combat',
  'stage': 'Stage & Performance',
  'stage-performance': 'Stage & Performance',
  'burlesque': 'Stage & Performance',
  'editorial': 'Editorial & Portraits',
  'editorial-portraits': 'Editorial & Portraits',
  'portraits': 'Editorial & Portraits',
  'nightlife': 'Editorial & Portraits',
};

const VALID_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function walk(dir) {
  const results = [];
  let entries = [];
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walk(full)));
    } else if (VALID_EXTS.has(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

function titleFromFilename(name) {
  return path
    .basename(name, path.extname(name))
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

async function main() {
  await fs.mkdir(DEST, { recursive: true });
  const files = await walk(INBOX);
  if (files.length === 0) {
    console.log(`No images found in ${INBOX}.`);
    console.log('Drop images into subfolders like live-music/, sports-combat/, stage-performance/, or editorial-portraits/ and re-run.');
    return;
  }

  const imported = [];
  let count = 0;
  for (const srcFile of files) {
    count++;
    const rel = path.relative(INBOX, srcFile);
    const topFolder = rel.split(path.sep)[0]?.toLowerCase() || '';
    const category = CATEGORY_MAP[topFolder] || 'Live Music';
    const ext = path.extname(srcFile).toLowerCase();
    const safeName = `${String(count).padStart(3, '0')}-${path.basename(srcFile, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-')}${ext}`;
    const destFile = path.join(DEST, safeName);
    await fs.copyFile(srcFile, destFile);
    imported.push({
      id: `ig-${count}`,
      title: titleFromFilename(srcFile),
      subtitle: 'Instagram / 88MilesWest Archive',
      category,
      src: `/media/photo/imported/${safeName}`,
    });
  }

  await fs.writeFile(MANIFEST, JSON.stringify(imported, null, 2), 'utf8');
  console.log(`Imported ${imported.length} photos into ${DEST} and updated src/data/importedPhotos.json.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
