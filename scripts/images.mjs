import sharp from 'sharp';
import fs from 'fs';
const photos = JSON.parse(fs.readFileSync('scripts/photos.json','utf8'));
const widths = [400, 640, 960, 1400];
const out = {};
for (const p of photos) {
  const src = `src-images/${p.name}.jpg`;
  const meta = await sharp(src).metadata();
  out[p.name] = { w: meta.width, h: meta.height };
  for (const w of widths) {
    if (w > meta.width) continue;
    const base = `site/img/${p.name}-${w}`;
    const img = () => sharp(src).rotate().resize({ width: w });
    await img().avif({ quality: 48, effort: 6 }).toFile(`${base}.avif`);
    await img().webp({ quality: 70 }).toFile(`${base}.webp`);
    if (w === 640) await img().jpeg({ quality: 72, mozjpeg: true }).toFile(`${base}.jpg`);
  }
}
fs.writeFileSync('scripts/image-dims.json', JSON.stringify(out, null, 1));
console.log(out);
