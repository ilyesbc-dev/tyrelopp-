import { SimulatedTyre } from '../types';

const seededRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

export function generateSimulatedTyres(n: number, seed: number, scattered = false): SimulatedTyre[] {
  const rand = seededRandom(seed);
  const tyres: SimulatedTyre[] = [];
  const cols = Math.ceil(Math.sqrt(n * 1.6));
  const rows = Math.ceil(n / cols);
  const cw = 640 / cols;
  const ch = 400 / rows;
  const rad = Math.min(cw, ch) * 0.47;

  for (let i = 0; i < n; i++) {
    const x = scattered ? 30 + rand() * 580 : ((i % cols) + 0.5) * cw + (rand() - 0.5) * cw * 0.25;
    const y = scattered ? 30 + rand() * 340 : (Math.floor(i / cols) + 0.5) * ch + (rand() - 0.5) * ch * 0.25;
    const k = rand();
    tyres.push({
      x,
      y,
      r: scattered ? 24 + rand() * 14 : rad,
      c: k < 0.68 ? 0 : k < 0.9 ? 1 : 2,
      f: 0.78 + rand() * 0.2,
    });
  }
  return tyres;
}

export function drawInspectionCanvas(
  canvas: HTMLCanvasElement | null,
  tyres: SimulatedTyre[],
  options: { img?: HTMLImageElement; box?: boolean; progress?: number }
): void {
  if (!canvas) return;
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (options.img) {
    ctx.drawImage(options.img, 0, 0, 640, 400);
  } else {
    ctx.fillStyle = '#2b312d';
    ctx.fillRect(0, 0, 640, 400);
    tyres.forEach((t) => {
      ctx.fillStyle = '#161a18';
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3b423e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2b312d';
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const limit = Math.ceil(tyres.length * ((options.progress ?? 100) / 100));
  const colors = ['#7ddc4a', '#fbbf24', '#60a5fa'];
  if (options.box) {
    ctx.lineWidth = 2;
    tyres.slice(0, limit).forEach((t) => {
      ctx.strokeStyle = colors[t.c];
      ctx.strokeRect(t.x - t.r, t.y - t.r, t.r * 2, t.r * 2);
    });
  }
}
