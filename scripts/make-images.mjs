// Generates the link-preview image and app icon. Run: node scripts/make-images.mjs
import sharp from 'sharp';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#13172b"/>
  <rect x="0" y="0" width="1200" height="10" fill="#ffd23f"/>
  <rect x="80" y="250" width="120" height="8" fill="#ffd23f"/>
  <text x="80" y="210" font-family="Helvetica, Arial, sans-serif" font-size="92" font-weight="900" fill="#ffffff">Bridget Silha</text>
  <text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#c9cfdb">I turn complex regulation into controls,</text>
  <text x="80" y="385" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#c9cfdb">and test AI systems against them.</text>
  <text x="80" y="540" font-family="Helvetica, Arial, sans-serif" font-size="28" font-weight="700" fill="#ffd23f">AI governance, responsible AI, AI compliance and risk</text>
  <text x="80" y="585" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#94a3b8">bridgetsilha.com</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
await sharp('public/favicon.svg').resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('done');
