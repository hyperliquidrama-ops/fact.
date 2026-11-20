import sharp from 'sharp';

const width = 1080;
const height = 1920;
const margin = 88;
const gap = 42;
const fontfile = 'assets/fonts/inter-800.woff2';

function renderText(markup, size) {
  return sharp({
    text: {
      text: markup,
      font: `Inter ExtraBold ${size}`,
      fontfile,
      width: width - 2 * margin,
      wrap: 'word-char',
      rgba: true
    }
  }).png().toBuffer({ resolveWithObject: true });
}

export async function buildCover(title) {
  if (typeof title !== 'string' || !title.trim()) {
    throw Error('Isi coverTitle atau title di episode.json sebelum membuat cover.');
  }
  // Pango accepts markup. Keep editorial copy literal, including ampersands and angle brackets.
  const literal = title.trim().replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const brand = await renderText('FACT<span foreground="#FF632B">·</span>', 48);
  const safeHeight = width - 2 * margin;
  for (let size = 128; size >= 72; size -= 8) {
    let headline;
    try {
      headline = await renderText(literal, size);
    } catch (error) {
      if (error.message.includes('too big')) continue;
      throw error;
    }
    const blockHeight = brand.info.height + gap + headline.info.height;
    if (blockHeight > safeHeight || headline.info.width > width - 2 * margin) continue;

    // Center the block vertically so the entire headline survives the square profile crop.
    const top = Math.floor((height - blockHeight) / 2);
    const cover = await sharp({ create: { width, height, channels: 3, background: '#F6F1E7' } })
      .composite([
        { input: brand.data, left: margin, top },
        { input: headline.data, left: margin, top: top + brand.info.height + gap }
      ])
      .png().toBuffer();
    await sharp(cover).toFile('output/thumbnail.png');
    await sharp(cover).resize(240, 240, { fit: 'cover', position: 'centre' })
      .png().toFile('output/thumbnail-preview.png');
    return;
  }
  throw Error('Judul cover terlalu panjang untuk grid. Pendekkan coverTitle di episode.json.');
}
