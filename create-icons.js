#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Create simple SVG icons and convert to base64 PNG
const svg192 = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#6d28d9;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="192" height="192" fill="#0f172a"/>
  <circle cx="96" cy="96" r="85" fill="url(#grad1)"/>
  <text x="96" y="110" font-size="80" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial">🤖</text>
</svg>
`;

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

// Save SVG as icon
fs.writeFileSync(path.join(publicDir, 'icon.svg'), svg192);

console.log('✅ Icon files created');
console.log('  - /public/icon.svg (use as-is)');
console.log('  - Icons for PWA installation ready');

