// Draws one trading card per repo, used by both the carousel and the holo card.
const W = 600, H = 840;
const COLORS = { TypeScript: '#2f6fd0', JavaScript: '#b88a00', Python: '#2f8f6b', HTML: '#d1502f', CSS: '#7a4fc4', C: '#5b6475', Dart: '#0d8f9c' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const month = (ym) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
export const title = (name) => name.replace(/[-_]+/g, ' ').trim();

export const loadImage = (src) => new Promise((resolve) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => resolve(null);
  image.src = src;
});

function wrap(ctx, text, width, max) {
  const lines = [''];
  for (const word of text.split(/\s+/)) {
    const next = `${lines[lines.length - 1]} ${word}`.trim();
    if (ctx.measureText(next).width <= width || !lines[lines.length - 1]) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  if (lines.length > max) {
    lines.length = max;
    lines[max - 1] += '…';
  }
  return lines;
}

export function cardArt(repo, shot) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const color = COLORS[repo.lang] || '#c2410c';
  const back = ctx.createLinearGradient(0, 0, W, H);
  back.addColorStop(0, color);
  back.addColorStop(1, '#100c0a');
  ctx.fillStyle = back;
  ctx.fillRect(0, 0, W, H);

  if (shot) ctx.drawImage(shot, 36, 36, 528, 330);
  else {
    ctx.fillStyle = '#ffffff22';
    ctx.font = 'italic 240px "Instrument Serif", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(title(repo.name).charAt(0).toUpperCase(), W / 2, 290);
    ctx.textAlign = 'left';
  }

  ctx.fillStyle = '#fff';
  ctx.font = 'italic 70px "Instrument Serif", Georgia, serif';
  wrap(ctx, title(repo.name), 528, 2).forEach((line, i) => ctx.fillText(line, 36, 446 + i * 68, 528));
  ctx.font = '500 26px Geist, sans-serif';
  ctx.fillStyle = '#ffffffb8';
  ctx.fillText([repo.lang || 'Notes', repo.fork && 'Fork'].filter(Boolean).join('  /  '), 36, 590);

  const stats = [['Stars', repo.stars], ['Forks', repo.forks], ['Size', repo.size > 1024 ? `${(repo.size / 1024).toFixed(1)} MB` : `${repo.size} KB`],
    ['Started', month(repo.created)], ['Last push', month(repo.pushed)]];
  stats.forEach(([label, value], i) => {
    const x = 36 + (i % 3) * 184, y = i < 3 ? 672 : 776;
    ctx.fillStyle = '#ffffff8c';
    ctx.font = '500 22px Geist, sans-serif';
    ctx.fillText(label, x, y - 38);
    ctx.fillStyle = '#fff';
    ctx.font = '600 34px Geist, sans-serif';
    ctx.fillText(String(value), x, y, 172);
  });
  return canvas.toDataURL('image/jpeg', 0.9);
}
