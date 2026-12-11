import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const resDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
const releaseDir = path.join(rootDir, 'release');
fs.mkdirSync(releaseDir, { recursive: true });

// Full-bleed square icon SVG (no rounded corners so Google Play & Android masks crop cleanly)
const fullBleedIconSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="35%" r="72%">
      <stop offset="0%" stop-color="#1f1b38"/>
      <stop offset="100%" stop-color="#0b0d17"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7e199"/>
      <stop offset="50%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#9e761e"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <circle cx="256" cy="256" r="184" fill="none" stroke="url(#gold)" stroke-width="6" stroke-dasharray="12 10" opacity="0.65"/>
  <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="4" opacity="0.9"/>
  <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="7"/>
  <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
  <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
  <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f7e199" stroke-width="5" stroke-linecap="round"/>
  <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
  <circle cx="256" cy="96" r="8" fill="#f7e199"/>
  <circle cx="256" cy="416" r="8" fill="#f7e199"/>
  <circle cx="96" cy="256" r="8" fill="#f7e199"/>
  <circle cx="416" cy="256" r="8" fill="#f7e199"/>
</svg>`);

// Adaptive icon foreground (centered within the 66% safe zone on transparent canvas)
const adaptiveForegroundSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7e199"/>
      <stop offset="50%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#9e761e"/>
    </linearGradient>
  </defs>
  <g transform="translate(256 256) scale(0.68) translate(-256 -256)">
    <circle cx="256" cy="256" r="184" fill="none" stroke="url(#gold)" stroke-width="7" stroke-dasharray="12 10" opacity="0.72"/>
    <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="5" opacity="0.95"/>
    <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="8"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f7e199" stroke-width="7" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f7e199" stroke-width="7" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f7e199" stroke-width="7" stroke-linecap="round"/>
    <circle cx="256" cy="96" r="9" fill="#f7e199"/>
    <circle cx="256" cy="416" r="9" fill="#f7e199"/>
    <circle cx="96" cy="256" r="9" fill="#f7e199"/>
    <circle cx="416" cy="256" r="9" fill="#f7e199"/>
  </g>
</svg>`);

// Round mask helper for legacy ic_launcher_round.png
function makeCircleMask(size) {
  return Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#ffffff"/></svg>`
  );
}

// Splash SVG generator with centered emblem on dark indigo radial gradient
function makeSplashSvg(width, height) {
  const minDim = Math.min(width, height);
  const emblemSize = Math.round(minDim * 0.36);
  const scale = emblemSize / 512;
  const cx = width / 2;
  const cy = height / 2;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="sbg" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#1f1b38"/>
      <stop offset="100%" stop-color="#090b14"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f7e199"/>
      <stop offset="50%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#9e761e"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sbg)"/>
  <g transform="translate(${cx} ${cy}) scale(${scale}) translate(-256 -256)">
    <circle cx="256" cy="256" r="184" fill="none" stroke="url(#gold)" stroke-width="6" stroke-dasharray="12 10" opacity="0.65"/>
    <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="4" opacity="0.9"/>
    <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="7"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f7e199" stroke-width="5" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f7e199" stroke-width="6" stroke-linecap="round"/>
    <circle cx="256" cy="96" r="8" fill="#f7e199"/>
    <circle cx="256" cy="416" r="8" fill="#f7e199"/>
    <circle cx="96" cy="256" r="8" fill="#f7e199"/>
    <circle cx="416" cy="256" r="8" fill="#f7e199"/>
  </g>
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
  // 1. Play Store 512x512 icon
  await sharp(fullBleedIconSvg)
    .resize(512, 512)
    .png()
    .toFile(path.join(releaseDir, 'play-store-icon-512.png'));

  // 2. Android mipmap launcher icons
  for (const spec of mipmapSpecs) {
    const dir = path.join(resDir, spec.folder);
    fs.mkdirSync(dir, { recursive: true });

    await sharp(fullBleedIconSvg)
      .resize(spec.iconSize, spec.iconSize)
      .png()
      .toFile(path.join(dir, 'ic_launcher.png'));

    const roundBase = await sharp(fullBleedIconSvg)
      .resize(spec.iconSize, spec.iconSize)
      .png()
      .toBuffer();

    await sharp(roundBase)
      .composite([{ input: makeCircleMask(spec.iconSize), blend: 'dest-in' }])
      .png()
      .toFile(path.join(dir, 'ic_launcher_round.png'));

    await sharp(adaptiveForegroundSvg)
      .resize(spec.fgSize, spec.fgSize)
      .png()
      .toFile(path.join(dir, 'ic_launcher_foreground.png'));
  }

  // 3. Splash screens
  for (const sp of splashSpecs) {
    const dir = path.join(resDir, sp.folder);
    fs.mkdirSync(dir, { recursive: true });
    await sharp(makeSplashSvg(sp.width, sp.height))
      .png()
      .toFile(path.join(dir, 'splash.png'));
  }

  console.log('Generated Play Store 512px icon, all Android mipmap icons, and splash screens.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
