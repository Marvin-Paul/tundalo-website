const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'public', 'desktop');
const files = fs.readdirSync(dir).filter((file) => /\.png$/i.test(file));

(async () => {
  let before = 0;
  let full = 0;
  let thumbs = 0;

  for (const file of files) {
    const input = path.join(dir, file);
    const fullPath = input.replace(/\.png$/i, '.webp');
    const thumbPath = input.replace(/\.png$/i, '-thumb.webp');
    before += fs.statSync(input).size;

    await sharp(input).webp({ quality: 82, effort: 4 }).toFile(fullPath);
    await sharp(input).resize({ width: 960 }).webp({ quality: 80, effort: 4 }).toFile(thumbPath);

    full += fs.statSync(fullPath).size;
    thumbs += fs.statSync(thumbPath).size;
  }

  console.log(
    `Converted ${files.length} desktop screenshots: ${(before / 1048576).toFixed(1)} MB PNG -> ` +
      `${(full / 1048576).toFixed(1)} MB WebP (full) + ${(thumbs / 1048576).toFixed(1)} MB WebP (960px previews)`,
  );
})();
