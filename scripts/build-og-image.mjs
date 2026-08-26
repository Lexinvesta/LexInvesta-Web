#!/usr/bin/env node
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const require = createRequire(import.meta.url);
const sharpPath = join(
  root,
  "node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
);
if (!existsSync(sharpPath)) {
  console.error(`sharp not found at ${sharpPath}. Run \`pnpm install\` first.`);
  process.exit(1);
}
const sharpLib = require(sharpPath);

const W = 1200;
const H = 630;

const ink = "#111111";
const cream = "#F4F1EA";
const gold = "#B89542";
const muted = "#6B6B6B";

const fontFamily = "Manrope, Inter, sans-serif";

const taglineSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${gold}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${gold}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${gold}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow" cx="20%" cy="40%" r="40%">
      <stop offset="0%" stop-color="${gold}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${gold}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="${ink}"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <rect x="80" y="80" width="80" height="80" rx="18" fill="${ink}" stroke="${gold}" stroke-opacity="0.4" stroke-width="2"/>
  <path d="M103 100 L103 145 L138 145" stroke="${gold}" stroke-width="6" fill="none" stroke-linecap="square"/>
  <circle cx="143" cy="103" r="4" fill="${gold}"/>

  <text x="190" y="135" font-family="${fontFamily}" font-size="56" font-weight="700" fill="${cream}" letter-spacing="-1">LexInvesta</text>

  <rect x="80" y="240" width="${W - 160}" height="2" fill="url(#goldLine)"/>

  <text x="80" y="340" font-family="${fontFamily}" font-size="44" font-weight="600" fill="${cream}" letter-spacing="-0.5">
    Intermediación y resolución
  </text>
  <text x="80" y="395" font-family="${fontFamily}" font-size="44" font-weight="600" fill="${cream}" letter-spacing="-0.5">
    de conflictos financieros
  </text>
  <text x="80" y="450" font-family="${fontFamily}" font-size="44" font-weight="600" fill="${gold}" letter-spacing="-0.5">
    en Madrid
  </text>

  <text x="80" y="525" font-family="${fontFamily}" font-size="22" font-weight="400" fill="${muted}">
    Negociación de deudas · Ley de Segunda Oportunidad · Reclamaciones financieras
  </text>

  <text x="${W - 80}" y="${H - 50}" font-family="${fontFamily}" font-size="26" font-weight="500" fill="${gold}" text-anchor="end">
    lexinvesta.es
  </text>
</svg>
`;

const out = join(root, "public/og-image.png");

const png = await sharpLib(Buffer.from(taglineSvg))
  .png({ compressionLevel: 9 })
  .toBuffer();

await sharpLib(png).toFile(out);

const { size } = statSync(out);
console.log(`wrote ${out} (${size} bytes, ${W}x${H})`);
