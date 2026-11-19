import sharp from 'sharp';
// Cache the code-generated grain once; do not redraw hundreds of SVG dots per tile and frame.
await sharp('assets/paper-grain.svg').png().toFile('assets/paper-grain.png');
await sharp('assets/backdrop.svg').png().toFile('assets/backdrop.png');
console.log('Paper grain and editorial backdrop cached.');
