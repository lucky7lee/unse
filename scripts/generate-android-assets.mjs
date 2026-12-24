import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const resDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
const releaseDir = path.join(rootDir, 'release');
fs.mkdirSync(releaseDir, { recursive: true });

// Full-bleed square icon SVG: Warm Hanji Ivory Paper + Sumi Ink Face Contour + Vermilion Seal
const fullBleedIconSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="74%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="62%" stop-color="#f5efe3"/>
      <stop offset="100%" stop-color="#e7dac2"/>
    </radialGradient>
    <linearGradient id="ink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2d2620"/>
      <stop offset="100%" stop-color="#171310"/>
    </linearGradient>
    <linearGradient id="seal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cb3f35"/>
      <stop offset="100%" stop-color="#96241c"/>
    </linearGradient>
    <pattern id="lattice" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M24 0L48 24L24 48L0 24Z" fill="none" stroke="#9b7b43" stroke-opacity="0.11" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <rect width="512" height="512" fill="url(#lattice)"/>
  <circle cx="256" cy="256" r="196" fill="none" stroke="#b78932" stroke-width="2.5" opacity="0.45"/>
  <circle cx="256" cy="256" r="180" fill="none" stroke="#b78932" stroke-width="6" stroke-dasharray="10 10" opacity="0.65"/>
  <circle cx="256" cy="256" r="146" fill="#fffdf8" stroke="url(#ink)" stroke-width="5.5"/>
  <path d="M256 130 C310 130 344 176 344 244 C344 316 300 370 256 380 C212 370 168 316 168 244 C168 176 202 130 256 130 Z" fill="none" stroke="url(#ink)" stroke-width="7.5"/>
  <path d="M204 226 Q220 212 236 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M276 226 Q292 212 308 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="url(#ink)" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M226 324 Q256 348 286 324" fill="none" stroke="url(#seal)" stroke-width="7" stroke-linecap="round"/>
  <rect x="245" y="84" width="22" height="22" rx="4" transform="rotate(45 256 95)" fill="url(#seal)"/>
  <circle cx="256" cy="416" r="8" fill="#2b6e5e"/>
  <circle cx="96" cy="256" r="8" fill="#b78932"/>
  <circle cx="416" cy="256" r="8" fill="#b78932"/>
</svg>`);

// Adaptive icon foreground (centered within the 66% safe zone on transparent canvas)
const adaptiveForegroundSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="ink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2d2620"/>
      <stop offset="100%" stop-color="#171310"/>
    </linearGradient>
    <linearGradient id="seal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cb3f35"/>
      <stop offset="100%" stop-color="#96241c"/>
    </linearGradient>
  </defs>
  <g transform="translate(256 256) scale(0.68) translate(-256 -256)">
    <circle cx="256" cy="256" r="180" fill="none" stroke="#b78932" stroke-width="7" stroke-dasharray="10 10" opacity="0.72"/>
    <circle cx="256" cy="256" r="146" fill="#fffdf8" stroke="url(#ink)" stroke-width="6"/>
    <path d="M256 130 C310 130 344 176 344 244 C344 316 300 370 256 380 C212 370 168 316 168 244 C168 176 202 130 256 130 Z" fill="none" stroke="url(#ink)" stroke-width="8"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="url(#ink)" stroke-width="7" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="url(#ink)" stroke-width="7" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="url(#ink)" stroke-width="6" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="url(#seal)" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="244" y="83" width="24" height="24" rx="4" transform="rotate(45 256 95)" fill="url(#seal)"/>
    <circle cx="256" cy="416" r="8.5" fill="#2b6e5e"/>
    <circle cx="96" cy="256" r="8.5" fill="#b78932"/>
    <circle cx="416" cy="256" r="8.5" fill="#b78932"/>
  </g>
</svg>`);

// Google Play Console Feature Graphic (1024x500 PNG) - Warm Hanji Scroll + Sumi Ink + Vermilion Seal
const featureGraphicSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <radialGradient id="fgbg" cx="50%" cy="46%" r="74%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="58%" stop-color="#f5efe3"/>
      <stop offset="100%" stop-color="#e5d7be"/>
    </radialGradient>
    <linearGradient id="ink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2d2620"/>
      <stop offset="100%" stop-color="#171310"/>
    </linearGradient>
    <linearGradient id="seal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cb3f35"/>
      <stop offset="100%" stop-color="#96241c"/>
    </linearGradient>
    <pattern id="fglattice" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M28 0L56 28L28 56L0 28Z" fill="none" stroke="#9b7b43" stroke-opacity="0.1" stroke-width="1"/>
      <circle cx="28" cy="28" r="4" fill="none" stroke="#9b7b43" stroke-opacity="0.08" stroke-width="0.8"/>
    </pattern>
  </defs>
  <rect width="1024" height="500" fill="url(#fgbg)"/>
  <rect width="1024" height="500" fill="url(#fglattice)"/>

  <!-- Traditional Korean Hanji Double Frame -->
  <rect x="24" y="24" width="976" height="452" rx="18" fill="none" stroke="#b78932" stroke-opacity="0.52" stroke-width="1.8"/>
  <rect x="34" y="34" width="956" height="432" rx="12" fill="none" stroke="#b78932" stroke-opacity="0.25" stroke-width="1"/>

  <!-- Corner Brackets (Sumi Ink) -->
  <path d="M52 72 L52 52 L72 52" fill="none" stroke="#1f1b17" stroke-width="2.5" opacity="0.65"/>
  <path d="M952 52 L972 52 L972 72" fill="none" stroke="#1f1b17" stroke-width="2.5" opacity="0.65"/>
  <path d="M52 428 L52 448 L72 448" fill="none" stroke="#1f1b17" stroke-width="2.5" opacity="0.65"/>
  <path d="M952 448 L972 448 L972 428" fill="none" stroke="#1f1b17" stroke-width="2.5" opacity="0.65"/>

  <!-- Decorative Flanking Lines + Vermilion & Jade Accents -->
  <line x1="120" y1="250" x2="310" y2="250" stroke="#b78932" stroke-width="1.8" opacity="0.52"/>
  <line x1="714" y1="250" x2="904" y2="250" stroke="#b78932" stroke-width="1.8" opacity="0.52"/>
  <rect x="168" y="242" width="16" height="16" rx="3" transform="rotate(45 176 250)" fill="url(#seal)"/>
  <rect x="840" y="242" width="16" height="16" rx="3" transform="rotate(45 848 250)" fill="#2b6e5e"/>

  <!-- Center Hanji Physiognomy Seal Medallion -->
  <g transform="translate(512 250) scale(0.76) translate(-256 -256)">
    <circle cx="256" cy="256" r="218" fill="none" stroke="#b78932" stroke-width="2" opacity="0.4"/>
    <circle cx="256" cy="256" r="184" fill="none" stroke="#b78932" stroke-width="6" stroke-dasharray="10 10" opacity="0.68"/>
    <circle cx="256" cy="256" r="146" fill="#fffdf8" stroke="url(#ink)" stroke-width="5.5"/>
    <path d="M256 130 C310 130 344 176 344 244 C344 316 300 370 256 380 C212 370 168 316 168 244 C168 176 202 130 256 130 Z" fill="none" stroke="url(#ink)" stroke-width="7.5"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="url(#ink)" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="url(#seal)" stroke-width="7" stroke-linecap="round"/>
    <rect x="245" y="84" width="22" height="22" rx="4" transform="rotate(45 256 95)" fill="url(#seal)"/>
    <circle cx="256" cy="416" r="8" fill="#2b6e5e"/>
    <circle cx="96" cy="256" r="8" fill="#b78932"/>
    <circle cx="416" cy="256" r="8" fill="#b78932"/>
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
    <radialGradient id="sbg" cx="50%" cy="42%" r="68%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="100%" stop-color="#eee4d2"/>
    </radialGradient>
    <linearGradient id="ink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2d2620"/>
      <stop offset="100%" stop-color="#171310"/>
    </linearGradient>
    <linearGradient id="seal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cb3f35"/>
      <stop offset="100%" stop-color="#96241c"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sbg)"/>
  <g transform="translate(${cx} ${cy}) scale(${scale}) translate(-256 -256)">
    <circle cx="256" cy="256" r="180" fill="none" stroke="#b78932" stroke-width="6" stroke-dasharray="10 10" opacity="0.65"/>
    <circle cx="256" cy="256" r="146" fill="#fffdf8" stroke="url(#ink)" stroke-width="5.5"/>
    <path d="M256 130 C310 130 344 176 344 244 C344 316 300 370 256 380 C212 370 168 316 168 244 C168 176 202 130 256 130 Z" fill="none" stroke="url(#ink)" stroke-width="7.5"/>
    <path d="M204 226 Q220 212 236 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M276 226 Q292 212 308 226" fill="none" stroke="url(#ink)" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M256 232 L256 286 Q256 296 266 296" fill="none" stroke="url(#ink)" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M226 324 Q256 348 286 324" fill="none" stroke="url(#seal)" stroke-width="7" stroke-linecap="round"/>
    <rect x="245" y="84" width="22" height="22" rx="4" transform="rotate(45 256 95)" fill="url(#seal)"/>
    <circle cx="256" cy="416" r="8" fill="#2b6e5e"/>
    <circle cx="96" cy="256" r="8" fill="#b78932"/>
    <circle cx="416" cy="256" r="8" fill="#b78932"/>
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
  await sharp(fullBleedIconSvg)
    .resize(512, 512)
    .png()
    .toFile(path.join(releaseDir, 'play-store-icon-512.png'));

  await sharp(featureGraphicSvg)
    .resize(1024, 500)
    .png()
    .toFile(path.join(releaseDir, 'play-store-feature-graphic-1024x500.png'));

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

  for (const sp of splashSpecs) {
    const dir = path.join(resDir, sp.folder);
    fs.mkdirSync(dir, { recursive: true });
    await sharp(makeSplashSvg(sp.width, sp.height))
      .png()
      .toFile(path.join(dir, 'splash.png'));
  }

  console.log('Generated Hanji Ivory Play Store 512px icon, 1024x500 feature graphic, Android mipmap icons, and splash screens.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
