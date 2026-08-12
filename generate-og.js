const fs = require('fs');
const sharp = require('sharp');

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <!-- Fondo suave -->
  <rect width="1200" height="630" fill="#FCF7F9" />
  
  <!-- Icono centrado (240x240) -->
  <g transform="translate(480, 160) scale(3.75)">
    <circle cx="32" cy="32" r="32" fill="#B94F7A"/>
    <path
      d="M32 46 C32 46 16 36 16 24.5 C16 19.25 20.25 15 25.5 15 C28.5 15 31.2 16.7 32 18.5 C32.8 16.7 35.5 15 38.5 15 C43.75 15 48 19.25 48 24.5 C48 36 32 46 32 46Z"
      fill="white"
    />
  </g>
  
  <!-- Texto -->
  <text x="600" y="480" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="#171717" text-anchor="middle">Lizbeth Callo Huayna</text>
  <text x="600" y="540" font-family="Arial, sans-serif" font-size="32" fill="#666666" text-anchor="middle">Enfermería a Domicilio en Arequipa</text>
</svg>`;

sharp(Buffer.from(svg))
  .png()
  .toFile('public/og-image.png')
  .then(() => console.log('og-image.png generated successfully!'))
  .catch(err => console.error('Error generating og-image.png:', err));
