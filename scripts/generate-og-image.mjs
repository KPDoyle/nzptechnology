// Generate OG image using canvas (requires node-canvas or similar)
// Fallback: use imagemagick if available, or manual creation
import {writeFileSync} from 'fs';

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <style>
      .bg { fill: #0a1628; }
      .accent { fill: #3498db; }
      .text-white { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; }
      .title { font-size: 64px; font-weight: 700; }
      .subtitle { font-size: 32px; font-weight: 400; }
      .tagline { font-size: 24px; font-weight: 300; opacity: 0.9; }
    </style>
  </defs>
  <rect width="1200" height="630" class="bg"/>
  <rect x="0" y="0" width="8" height="630" class="accent"/>
  <rect x="0" y="0" width="1200" height="8" class="accent"/>
  <circle cx="100" cy="100" r="40" class="accent" opacity="0.2"/>
  <text x="100" y="115" text-anchor="middle" class="text-white" style="font-size: 48px; font-weight: 700;">NZP</text>
  <text x="80" y="280" class="text-white title">Reimagining waste.</text>
  <text x="80" y="360" class="text-white title">Creating industrial value.</text>
  <text x="80" y="440" class="text-white subtitle">From residual waste to valuable</text>
  <text x="80" y="480" class="text-white subtitle">industrial molecules</text>
  <text x="80" y="570" class="text-white tagline">Ultra-high temperature plasma technology • Hydrogen • CO • Power • Heat</text>
  <rect x="0" y="622" width="1200" height="8" class="accent"/>
</svg>`;

// For now, just document that og.png needs to be created
console.log('OG image generation requires a PNG rendering tool.');
console.log('Use: convert og.svg og.png (ImageMagick)');
console.log('Or manually create 1200x630 PNG with brand colors.');
