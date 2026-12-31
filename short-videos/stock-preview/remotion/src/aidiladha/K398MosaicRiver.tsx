import {useEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek: jubin condong mengikut aliran. Sungai dari celah gunung (kanan atas) ke laut cahaya (kiri bawah). */
const r = mulberry32(98), TS = 25;
const cen = (y: number) => { const u = (y - 400) / 560; return 1250 - 60 * u - Math.sin(u * 5.2) * 250 * (0.35 + u * 0.8); }, wid = (y: number) => 14 + Math.max(0, (y - 400) / 560) ** 1.4 * 330;
const m1 = (x: number) => 420 - 300 * Math.max(0, 1 - Math.abs(x - 900) / 420) - 60 * Math.max(0, 1 - Math.abs(x - 330) / 330), m2 = (x: number) => 420 - 350 * Math.max(0, 1 - Math.abs(x - 1590) / 430);
type T = {x: number; y: number; a: number; z: number; h: number; s: number; l: number; j: number; f: number; g: number; w: number}; const TL: T[] = [];
for (let y = -8; y < H + 20; y += TS) for (let x = -8; x < W + 20; x += TS) { const px = x + (r() - 0.5) * 5, py = y + (r() - 0.5) * 5, d = Math.hypot(px - 1250, py - 250); let z = 0, h = 200, s = 60, l = 60, a = 0, f = 0; const j = r(), sea = 900 + 26 * Math.sin(px / 150);
  if (py > 400 && py < sea + 60 && Math.abs(px - cen(py)) < wid(py)) { z = 1; const e = (px - cen(py)) / wid(py); h = 194 + e * 14 + j * 14; s = 74; l = 42 + j * 16 + (1 - Math.abs(e)) * 10; a = Math.atan2(20, cen(py + 20) - cen(py)); f = py / 210 + e * e * 0.35 + j * 0.06; }
  else if (py > sea) { z = 2; h = 42 + j * 12; s = 88; l = 56 + j * 16; a = Math.sin(px / 150) * 0.2; f = Math.hypot(px - 1010, (py - 960) * 2.6) / 300; }
  else if (py > 420 + 24 * Math.sin(px / 190)) { z = 3; const near = Math.abs(px - cen(py)) - wid(py); h = near < 46 ? 60 + j * 10 : 96 + j * 40; s = 44; l = (near < 46 ? 62 : 34) + j * 14 + (py - 400) * -0.012; a = Math.sin(px / 190 + py / 90) * 0.5; }
  else if (py > m2(px) && px > 1200) { z = 4; h = 262 + j * 16; s = 34; l = py < m2(px) + 74 ? 90 : 34 + j * 13 + (px < 1590 ? 13 : 0); a = px < 1590 ? -0.68 : 0.68; }
  else if (py > m1(px)) { z = 4; h = 232 + j * 16; s = 38; l = py < m1(px) + 66 && px > 640 ? 92 : 38 + j * 13 + (px < 900 ? 12 : 0); a = px < 900 ? -0.62 : 0.62; }
  else { z = 5; a = Math.atan2(py - 250, px - 1250) + Math.PI / 2; h = d < 110 ? 50 : 40 - Math.min(24, d / 40) + (d > 560 ? -18 : 0) + j * 8; s = d < 110 ? 100 : 78; l = d < 110 ? 80 : Math.max(52, 80 - d / 38) + j * 9; f = d / 190; }
  TL.push({x: px, y: py, a, z, h, s, l, j, f, g: r(), w: TS * (0.8 + r() * 0.08)}); }
export const K398MosaicRiver: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), t = useT();
  useEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#3d3a44'; g.fillRect(0, 0, W, H);
    for (const k of TL) { let l = k.l, s = k.s, sp = 0; if (k.z === 1) { const w = (0.5 + 0.5 * Math.cos(TAU * (k.f - t * 5))) ** 3; l += w * 30 - 4; s -= w * 20; sp = w * 0.5; } else if (k.z === 2) { const w = (0.5 + 0.5 * Math.cos(TAU * (k.f - t * 3))) ** 3; l += w * 24 - 6; sp = w * 0.6; } else if (k.z === 5) { const w = (0.5 + 0.5 * Math.cos(TAU * (k.f - t * 2))) ** 4; l += w * 9; sp = w * 0.2; } const tw = Math.max(0, Math.sin(TAU * (t * 2 + k.g))) ** 14; l += tw * 16;
      g.save(); g.translate(k.x, k.y); g.rotate(k.a + (k.j - 0.5) * 0.14); const w = k.w, h = w * (0.86 + k.g * 0.12); g.fillStyle = 'rgba(12,10,20,0.4)'; g.fillRect(-w / 2 + 1.5, -h / 2 + 2, w, h); g.fillStyle = `hsl(${k.h},${s}%,${Math.min(96, l)}%)`; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = `rgba(255,255,255,${0.16 + sp * 0.5 + tw * 0.6})`; g.fillRect(-w / 2, -h / 2, w, h * 0.24); g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(-w / 2, h * 0.32, w, h * 0.18); g.restore(); }
    const v = g.createRadialGradient(1050, 480, 420, 960, 540, 1240); v.addColorStop(0, 'rgba(255,230,160,0.1)'); v.addColorStop(1, 'rgba(20,10,40,0.4)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
