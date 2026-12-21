import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const resDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
const releaseDir = path.join(rootDir, 'release');
fs.mkdirSync(releaseDir, { recursive: true });

// Full-bleed square icon SVG (Oriental Sumi-Ink & Antique Gold + Vermilion Cardinal Dots)
const fullBleedIconSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="35%" r="74%">
      <stop offset="0%" stop-color="#221c2c"/>
      <stop offset="55%" stop-color="#14111a"/>
      <stop offset="100%" stop-color="#0c0b10"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbf0c9"/>
      <stop offset="50%" stop-color="#d9b55c"/>
      <stop offset="100%" stop-color="#9c7726"/>
    </linearGradient>
    <pattern id="lattice" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M24 0L48 24L24 48L0 24Z" fill="none" stroke="#d9b55c" stroke-opacity="0.065" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <rect width="512" height="512" fill="url(#lattice)"/>
  <circle cx="256" cy="256" r="196" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.28"/>
  <circle cx="256" cy="256" r="182" fill="none" stroke="url(#gold)" stroke-width="6" stroke-dasharray="12 10" opacity="0.7"/>
  <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="4.5" opacity="0.95"/>
  <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="7"/>
  <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
  <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
  <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f8e5ae" stroke-width="5" stroke-linecap="round"/>
  <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
  <rect x="249" y="89" width="14" height="14" transform="rotate(45 256 96)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="2"/>
  <circle cx="256" cy="416" r="7.5" fill="#f8e5ae"/>
  <circle cx="96" cy="256" r="7.5" fill="#f8e5ae"/>
  <circle cx="416" cy="256" r="7.5" fill="#f8e5ae"/>
</svg>`);

// Adaptive icon foreground (centered within the 66% safe zone on transparent canvas)
const adaptiveForegroundSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbf0c9"/>
      <stop offset="50%" stop-color="#d9b55c"/>
      <stop offset="100%" stop-color="#9c7726"/>
    </linearGradient>
  </defs>
  <g transform="translate(256 256) scale(0.68) translate(-256 -256)">
    <circle cx="256" cy="256" r="182" fill="none" stroke="url(#gold)" stroke-width="7" stroke-dasharray="12 10" opacity="0.74"/>
    <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="5" opacity="0.96"/>
    <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="8"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f8e5ae" stroke-width="7" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f8e5ae" stroke-width="7" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f8e5ae" stroke-width="7" stroke-linecap="round"/>
    <rect x="248" y="88" width="16" height="16" transform="rotate(45 256 96)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="2.2"/>
    <circle cx="256" cy="416" r="8.5" fill="#f8e5ae"/>
    <circle cx="96" cy="256" r="8.5" fill="#f8e5ae"/>
    <circle cx="416" cy="256" r="8.5" fill="#f8e5ae"/>
  </g>
</svg>`);

// Google Play Console Required Feature Graphic (1024x500 PNG) - Elegant Oriental Banner
const featureGraphicSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <radialGradient id="fgbg" cx="50%" cy="45%" r="72%">
      <stop offset="0%" stop-color="#261f33"/>
      <stop offset="55%" stop-color="#14111a"/>
      <stop offset="100%" stop-color="#0c0b10"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#d9b55c" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#d9b55c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbf0c9"/>
      <stop offset="50%" stop-color="#d9b55c"/>
      <stop offset="100%" stop-color="#9c7726"/>
    </linearGradient>
    <pattern id="fglattice" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M28 0L56 28L28 56L0 28Z" fill="none" stroke="#d9b55c" stroke-opacity="0.06" stroke-width="1"/>
      <circle cx="28" cy="28" r="4" fill="none" stroke="#d9b55c" stroke-opacity="0.05" stroke-width="0.8"/>
    </pattern>
  </defs>
  <rect width="1024" height="500" fill="url(#fgbg)"/>
  <rect width="1024" height="500" fill="url(#fglattice)"/>
  <circle cx="512" cy="250" r="260" fill="url(#glow)"/>

  <!-- Traditional Oriental Double Frame -->
  <rect x="24" y="24" width="976" height="452" rx="20" fill="none" stroke="url(#gold)" stroke-opacity="0.38" stroke-width="1.5"/>
  <rect x="34" y="34" width="956" height="432" rx="14" fill="none" stroke="url(#gold)" stroke-opacity="0.16" stroke-width="1"/>

  <!-- Corner Brackets -->
  <path d="M52 72 L52 52 L72 52" fill="none" stroke="#f8e5ae" stroke-width="2.5" opacity="0.72"/>
  <path d="M952 52 L972 52 L972 72" fill="none" stroke="#f8e5ae" stroke-width="2.5" opacity="0.72"/>
  <path d="M52 428 L52 448 L72 448" fill="none" stroke="#f8e5ae" stroke-width="2.5" opacity="0.72"/>
  <path d="M952 448 L972 448 L972 428" fill="none" stroke="#f8e5ae" stroke-width="2.5" opacity="0.72"/>

  <!-- Horizontal Gold Hairlines flanking emblem -->
  <line x1="120" y1="250" x2="310" y2="250" stroke="url(#gold)" stroke-width="1.5" opacity="0.42"/>
  <line x1="714" y1="250" x2="904" y2="250" stroke="url(#gold)" stroke-width="1.5" opacity="0.42"/>
  <rect x="172" y="244" width="12" height="12" transform="rotate(45 178 250)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="1.5"/>
  <rect x="840" y="244" width="12" height="12" transform="rotate(45 846 250)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="1.5"/>

  <!-- Center Golden Face-Fortune Emblem -->
  <g transform="translate(512 250) scale(0.76) translate(-256 -256)">
    <circle cx="256" cy="256" r="218" fill="none" stroke="url(#gold)" stroke-width="1.8" opacity="0.28"/>
    <circle cx="256" cy="256" r="184" fill="none" stroke="url(#gold)" stroke-width="6" stroke-dasharray="12 10" opacity="0.75"/>
    <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="4.5" opacity="0.95"/>
    <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="7"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f8e5ae" stroke-width="5" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <rect x="249" y="89" width="14" height="14" transform="rotate(45 256 96)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="2"/>
    <circle cx="256" cy="416" r="7.5" fill="#f8e5ae"/>
    <circle cx="96" cy="256" r="7.5" fill="#f8e5ae"/>
    <circle cx="416" cy="256" r="7.5" fill="#f8e5ae"/>
  </g>
</svg>`);

function makeCircleMask(size) {
  return Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#ffffff"/></svg>`
  );
}

function makeSplashSvg(width, height) {
  const minDim = Math.min(width, height);
  const emblemSize = Math.round(minDim * 0.36);
  const scale = emblemSize / 512;
  const cx = width / 2;
  const cy = height / 2;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="sbg" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#221c2c"/>
      <stop offset="100%" stop-color="#0c0b10"/>
    </radialGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbf0c9"/>
      <stop offset="50%" stop-color="#d9b55c"/>
      <stop offset="100%" stop-color="#9c7726"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sbg)"/>
  <g transform="translate(${cx} ${cy}) scale(${scale}) translate(-256 -256)">
    <circle cx="256" cy="256" r="182" fill="none" stroke="url(#gold)" stroke-width="6" stroke-dasharray="12 10" opacity="0.68"/>
    <circle cx="256" cy="256" r="146" fill="none" stroke="url(#gold)" stroke-width="4.5" opacity="0.94"/>
    <path d="M256 128 C312 128 346 176 346 244 C346 318 302 372 256 382 C210 372 166 318 166 244 C166 176 200 128 256 128 Z" fill="none" stroke="url(#gold)" stroke-width="7"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="#f8e5ae" stroke-width="5" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="#f8e5ae" stroke-width="6" stroke-linecap="round"/>
    <rect x="249" y="89" width="14" height="14" transform="rotate(45 256 96)" fill="#c94a3d" stroke="#f8e5ae" stroke-width="2"/>
    <circle cx="256" cy="416" r="7.5" fill="#f8e5ae"/>
    <circle cx="96" cy="256" r="7.5" fill="#f8e5ae"/>
    <circle cx="416" cy="256" r="7.5" fill="#f8e5ae"/>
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

  // 2. Play Store 1024x500 Feature Graphic
  await sharp(featureGraphicSvg)
    .resize(1024, 500)
    .png()
    .toFile(path.join(releaseDir, 'play-store-feature-graphic-1024x500.png'));

  // 3. Android mipmap launcher icons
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

  // 4. Splash screens
  for (const sp of splashSpecs) {
    const dir = path.join(resDir, sp.folder);
    fs.mkdirSync(dir, { recursive: true });
    await sharp(makeSplashSvg(sp.width, sp.height))
      .png()
      .toFile(path.join(dir, 'splash.png'));
  }

  console.log('Generated Play Store 512px icon, 1024x500 feature graphic, Android mipmap icons, and splash screens.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
