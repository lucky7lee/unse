import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const resDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
const releaseDir = path.join(rootDir, 'release');
const publicDir = path.join(rootDir, 'public');
const sourceDir = path.join(rootDir, 'assets-source');

fs.mkdirSync(releaseDir, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });

const emblemSourcePath = path.join(sourceDir, 'physiognomy-emblem-source.jpg');
const bannerSourcePath = path.join(sourceDir, 'feature-graphic-source.jpg');

/**
 * Flood-fills the exterior hanji paper background from all 4 edges into clean smooth transparency,
 * while keeping the cream paper INSIDE the closed antique-gold mirror frame 100% opaque.
 */
async function extractTransparentEmblem(inputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const buf = Buffer.from(data);

  // Sample average paper RGB from the 4 corners
  const corners = [
    [8, 8],
    [w - 9, 8],
    [8, h - 9],
    [w - 9, h - 9],
  ];
  let bgR = 0, bgG = 0, bgB = 0;
  for (const [cx, cy] of corners) {
    const idx = (cy * w + cx) * 4;
    bgR += buf[idx];
    bgG += buf[idx + 1];
    bgB += buf[idx + 2];
  }
  bgR /= 4;
  bgG /= 4;
  bgB /= 4;

  const colorDist = (idx) => {
    const dr = buf[idx] - bgR;
    const dg = buf[idx + 1] - bgG;
    const db = buf[idx + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  // BFS exterior flood fill
  const visited = new Uint8Array(w * h);
  const exterior = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const HARD_THRESH = 22;
  const SOFT_THRESH = 42;

  const pushIfBg = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (colorDist(p * 4) <= HARD_THRESH) {
      visited[p] = 1;
      exterior[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  // Zero out exterior pixels, and softly feather 1px boundary pixels adjacent to exterior
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      const idx = p * 4;
      if (exterior[p]) {
        buf[idx + 3] = 0;
      } else {
        const adjExt =
          (x > 0 && exterior[p - 1]) ||
          (x < w - 1 && exterior[p + 1]) ||
          (y > 0 && exterior[p - w]) ||
          (y < h - 1 && exterior[p + w]);
        if (adjExt) {
          const d = colorDist(idx);
          if (d < SOFT_THRESH) {
            const alpha = Math.max(0, Math.min(255, Math.round(((d - HARD_THRESH * 0.5) / (SOFT_THRESH - HARD_THRESH * 0.5)) * 255)));
            buf[idx + 3] = alpha;
          }
        }
      }
    }
  }

  // Compute tight bounding box of the real emblem (ignore faint paper-grain noise near outer 12% margin)
  const marginIgnore = Math.round(w * 0.14);
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = marginIgnore; y < h - marginIgnore; y++) {
    for (let x = marginIgnore; x < w - marginIgnore; x++) {
      const idx = (y * w + x) * 4;
      if (buf[idx + 3] > 180 && colorDist(idx) > 36) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const side = Math.max(bw, bh);
  const pad = Math.round(side * 0.03);
  const cropSide = Math.min(w, side + pad * 2);
  const cx = Math.round((minX + maxX) / 2);
  const cy = Math.round((minY + maxY) / 2);
  const left = Math.max(0, Math.min(w - cropSide, cx - Math.round(cropSide / 2)));
  const top = Math.max(0, Math.min(h - cropSide, cy - Math.round(cropSide / 2)));

  const transparentPng = await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left, top, width: cropSide, height: cropSide })
    .png()
    .toBuffer();

  return { transparentPng, center: { cx, cy }, emblemSide: side, srcSize: w };
}

function makeCircleMask(size) {
  return Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#ffffff"/></svg>`
  );
}

// Crisp Korean traditional hanok corner double-frame overlay for exact 1024x500 Play Store Feature Graphic
const bannerFrameOverlaySvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <rect x="16" y="16" width="992" height="468" rx="6" fill="none" stroke="#c39a48" stroke-width="2" opacity="0.85"/>
  <rect x="24" y="24" width="976" height="452" rx="4" fill="none" stroke="#c39a48" stroke-width="1" opacity="0.52"/>
  <path d="M16 42 L42 42 L42 16" fill="none" stroke="#b78932" stroke-width="2"/>
  <path d="M982 16 L982 42 L1008 42" fill="none" stroke="#b78932" stroke-width="2"/>
  <path d="M16 458 L42 458 L42 484" fill="none" stroke="#b78932" stroke-width="2"/>
  <path d="M982 484 L982 458 L1008 458" fill="none" stroke="#b78932" stroke-width="2"/>
</svg>`);

function makeSplashBgSvg(width, height) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="sbg" cx="50%" cy="44%" r="68%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="100%" stop-color="#ede3d0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sbg)"/>
</svg>`);
}

const mipmapSpecs = [
  { folder: 'mipmap-mdpi', iconSize: 48, fgSize: 108 },
  { folder: 'mipmap-hdpi', iconSize: 72, fgSize: 162 },
  { folder: 'mipmap-xhdpi', iconSize: 96, fgSize: 216 },
  { folder: 'mipmap-xxhdpi', iconSize: 144, fgSize: 324 },
  { folder: 'mipmap-xxxhdpi', iconSize: 192, fgSize: 432 },
];

const splashSpecs = [
  { folder: 'drawable', width: 480, height: 800 },
  { folder: 'drawable-port-mdpi', width: 320, height: 480 },
  { folder: 'drawable-port-hdpi', width: 480, height: 800 },
  { folder: 'drawable-port-xhdpi', width: 720, height: 1280 },
  { folder: 'drawable-port-xxhdpi', width: 960, height: 1600 },
  { folder: 'drawable-port-xxxhdpi', width: 1280, height: 1920 },
  { folder: 'drawable-land-mdpi', width: 480, height: 320 },
  { folder: 'drawable-land-hdpi', width: 800, height: 480 },
  { folder: 'drawable-land-xhdpi', width: 1280, height: 720 },
  { folder: 'drawable-land-xxhdpi', width: 1600, height: 960 },
  { folder: 'drawable-land-xxxhdpi', width: 1920, height: 1280 },
];

async function run() {
  // 1. Extract clean transparent-exterior emblem for Hero UI, Adaptive Icon foreground, and Splash
  const { transparentPng, center, emblemSide, srcSize } = await extractTransparentEmblem(emblemSourcePath);

  await sharp(transparentPng)
    .resize(360, 360)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, 'hero-physiognomy.png'));

  // 2. Full-bleed square crop for Play Store 512x512 icon & legacy mipmap icons (emblem fills ~82% cleanly)
  const iconCropSide = Math.min(srcSize, Math.round(emblemSide / 0.82));
  const iconLeft = Math.max(0, Math.min(srcSize - iconCropSide, center.cx - Math.round(iconCropSide / 2)));
  const iconTop = Math.max(0, Math.min(srcSize - iconCropSide, center.cy - Math.round(iconCropSide / 2)));

  const fullBleedSquareBuf = await sharp(emblemSourcePath)
    .extract({ left: iconLeft, top: iconTop, width: iconCropSide, height: iconCropSide })
    .png()
    .toBuffer();

  // Play Store 512x512 icon
  await sharp(fullBleedSquareBuf)
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(releaseDir, 'play-store-icon-512.png'));

  // 3. Play Store 1024x500 Feature Graphic (trim source outer border cleanly, fit 1024x500, add crisp frame)
  await sharp(bannerSourcePath)
    .extract({ left: 66, top: 62, width: 1212, height: 632 })
    .resize(1024, 500, { fit: 'cover', position: 'center' })
    .composite([{ input: bannerFrameOverlaySvg, top: 0, left: 0 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(releaseDir, 'play-store-feature-graphic-1024x500.png'));

  // 4. Android mipmap launcher icons
  for (const spec of mipmapSpecs) {
    const dir = path.join(resDir, spec.folder);
    fs.mkdirSync(dir, { recursive: true });

    await sharp(fullBleedSquareBuf)
      .resize(spec.iconSize, spec.iconSize)
      .png()
      .toFile(path.join(dir, 'ic_launcher.png'));

    const roundBase = await sharp(fullBleedSquareBuf)
      .resize(spec.iconSize, spec.iconSize)
      .png()
      .toBuffer();

    await sharp(roundBase)
      .composite([{ input: makeCircleMask(spec.iconSize), blend: 'dest-in' }])
      .png()
      .toFile(path.join(dir, 'ic_launcher_round.png'));

    // Adaptive icon foreground: emblem centered within safe 66% zone on transparent canvas
    const fgInner = Math.round(spec.fgSize * 0.66);
    const fgPad = Math.round((spec.fgSize - fgInner) / 2);
    const resizedFg = await sharp(transparentPng).resize(fgInner, fgInner).png().toBuffer();

    await sharp({
      create: {
        width: spec.fgSize,
        height: spec.fgSize,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([{ input: resizedFg, left: fgPad, top: fgPad }])
      .png()
      .toFile(path.join(dir, 'ic_launcher_foreground.png'));
  }

  // 5. Splash screens
  for (const sp of splashSpecs) {
    const dir = path.join(resDir, sp.folder);
    fs.mkdirSync(dir, { recursive: true });
    const emblemDim = Math.round(Math.min(sp.width, sp.height) * 0.42);
    const left = Math.round((sp.width - emblemDim) / 2);
    const top = Math.round((sp.height - emblemDim) / 2);
    const emblemResized = await sharp(transparentPng).resize(emblemDim, emblemDim).png().toBuffer();

    await sharp(makeSplashBgSvg(sp.width, sp.height))
      .composite([{ input: emblemResized, left, top }])
      .png()
      .toFile(path.join(dir, 'splash.png'));
  }

  console.log('Generated hero-physiognomy.png, Play Store 512px icon, 1024x500 feature graphic, Android icons, and splash screens.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
