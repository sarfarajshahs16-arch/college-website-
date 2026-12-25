// Generates a high-resolution, clearly labeled architectural blueprint hologram
// strictly used until the user uploads an actual photograph of Vivekanand College.

export function createPlaceholderCampusCanvas(): HTMLCanvasElement {
  const width = 1280;
  const height = 720;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Deep optical obsidian-blue background
  const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, 40, width * 0.5, height * 0.5, width * 0.65);
  bgGrad.addColorStop(0, '#0E2448');
  bgGrad.addColorStop(0.5, '#071327');
  bgGrad.addColorStop(1, '#02060D');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Perspective aerial grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Stylized architectural top-down campus block diagram (labeled as placeholder)
  ctx.save();
  ctx.translate(width / 2, height / 2 - 12);

  // Outer perimeter (4 acres representation)
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-420, -210, 840, 420);

  // Inner courtyard grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(-396, -186, 792, 372);
  ctx.setLineDash([]);

  // Central Academic Wings (schematic blocks only)
  const blocks: Array<{ x: number; y: number; w: number; h: number; fill: string }> = [
    { x: -340, y: -145, w: 300, h: 90, fill: 'rgba(37, 99, 235, 0.42)' }, // Main Wing
    { x: -340, y: -40, w: 92, h: 185, fill: 'rgba(56, 189, 248, 0.32)' }, // Science Wing
    { x: 40, y: -145, w: 300, h: 90, fill: 'rgba(37, 99, 235, 0.42)' }, // Library & Commerce
    { x: 248, y: -40, w: 92, h: 185, fill: 'rgba(56, 189, 248, 0.32)' }, // Auditorium Wing
    { x: -165, y: 60, w: 330, h: 92, fill: 'rgba(14, 165, 233, 0.25)' }, // Playground / Quad
    { x: -95, y: -115, w: 190, h: 145, fill: 'rgba(186, 230, 253, 0.22)' }, // Central Plaza
  ];

  for (const b of blocks) {
    ctx.fillStyle = b.fill;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
  }

  // Luminous radial pulse rings
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -40, 128, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -40, 64, 0, Math.PI * 2);
  ctx.stroke();

  // Registration corners
  const corners = [
    [-440, -230, 1, 1],
    [440, -230, -1, 1],
    [-440, 230, 1, -1],
    [440, 230, -1, -1],
  ];
  ctx.strokeStyle = '#BAE6FD';
  ctx.lineWidth = 3;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 34);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 34, cy);
    ctx.stroke();
  }

  // Clear typography clearly marking it as a placeholder
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 44px Outfit, sans-serif';
  ctx.fillText('VIVEKANAND COLLEGE', 0, -24);

  ctx.fillStyle = '#BAE6FD';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('SAMARTH NAGAR · CHHATRAPATI SAMBHAJINAGAR', 0, 14);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PLACEHOLDER · UPLOAD ACTUAL AERIAL CAMPUS PHOTO', 0, 114);

  ctx.restore();

  // subtle bottom telemetry strip
  ctx.fillStyle = 'rgba(186, 230, 253, 0.65)';
  ctx.font = '400 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('19.8789° N, 75.3248° E   ·   EST. 1971   ·   4 ACRES URBAN CAMPUS', width / 2, height - 38);

  return canvas;
}

export function createGlyphAtlasTextureCanvas(): HTMLCanvasElement {
  // 4x4 grid of sharp, luminous programming & ASCII glyphs
  const chars = ['0', '1', '#', '@', '!', '%', '&', '{', '}', '<', '>', '/', '*', '=', '+', ';'];
  const cell = 64;
  const size = cell * 4;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, size, size);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 42px "JetBrains Mono", monospace';

  for (let i = 0; i < 16; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const cx = col * cell + cell / 2;
    const cy = row * cell + cell / 2 + 2;

    // Soft crisp white glow halo so particles read as luminous holograms
    ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(chars[i], cx, cy);
  }

  return canvas;
}
