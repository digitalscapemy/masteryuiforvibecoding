import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Folder terbentuk daripada ribuan petak kecil; sebelah kanannya terurai ditiup angin data lalu kembali. */
const R = mulberry32(220);
const G = 13;
const inside = (x: number, y: number) => (x > -330 && x < 330 && y > -190 && y < 230) || (x > -330 && x < -60 - (y + 250) * 0.0 && y > -250 && y <= -190 && x < -60 + (y + 250) * 0.6);
const PTS = (() => {
  const o: {x: number; y: number; d: number; a: number; r: number; s: number; f: number; c: number; k: number}[] = [];
  for (let y = -250; y < 232; y += G) for (let x = -330; x < 332; x += G) if (inside(x, y)) {
    const front = y > -120, lip = Math.abs(y + 120) < 8, ln = front && x > -230 && x < 70 && (Math.abs(y - 90) < 9 || (Math.abs(y - 140) < 9 && x < -40));
    o.push({x, y, d: Math.min(1, Math.max(0, (x + 330) / 660 + (R() - 0.5) * 0.34)), a: R() * TAU, r: R(), s: 0.75 + R() * 0.4, f: front ? 1 : 0, c: ln ? 3 : lip ? 2 : front ? 1 : 0, k: R()});
  }
  return o;
})();
const DUST = Array.from({length: 420}, () => ({x: R() * W, y: R() * H, r: 0.6 + R() * 2, p: R(), k: 1 + Math.floor(R() * 2)}));
const C = [[214, 104, 26], [255, 158, 52], [255, 214, 140], [255, 247, 225]];
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };

export const Y220FolderDissolve: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    let b = g.createRadialGradient(820, 560, 60, 960, 560, 1150); b.addColorStop(0, '#173a52'); b.addColorStop(0.45, '#0c1f33'); b.addColorStop(1, '#050b16'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    b = g.createRadialGradient(760, 560, 0, 760, 560, 520); b.addColorStop(0, 'rgba(255,150,50,0.26)'); b.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    for (const d of DUST) { const x = (d.x + W * d.k * t) % W, a = 0.2 + 0.25 * Math.sin(TAU * (t * 2 + d.p)); g.fillStyle = `rgba(110,220,240,${Math.max(0, a)})`; g.fillRect(x, d.y + 14 * Math.sin(TAU * (t + d.p)), d.r, d.r); }
    b = g.createRadialGradient(760, 870, 0, 760, 870, 460); b.addColorStop(0, 'rgba(0,0,0,0.6)'); b.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(0, 870 * 0.88); g.scale(1, 0.12); g.fillStyle = b; g.fillRect(200, 300, 1200, 1200); g.restore();
    const amt = 0.5 - 0.5 * Math.cos(TAU * t); // 0 utuh, 1 terurai
    const cx = 760, cy = 560 + 8 * Math.sin(TAU * t);
    for (const p of PTS) {
      const e = sm((amt * 1.5 - (1 - p.d) * 1.15) / 0.5), w = e * (0.35 + 0.65 * p.r);
      const x = cx + p.x + w * (420 + 620 * p.r) + e * 34 * Math.cos(p.a + TAU * 3 * t), y = cy + p.y - w * (90 + 230 * Math.sin(p.a)) * (0.4 + p.k) + e * 40 * Math.sin(p.a * 2 + TAU * 2 * t + p.x * 0.01);
      const s = (G - 1.6) * p.s * (1 - 0.45 * e) + (e > 0 ? 0 : 0), q = e, c = C[p.c], sh = 0.8 + 0.2 * ((230 - p.y) / 480) + 0.12 * Math.sin(TAU * (2 * t - p.x / 700 + p.k * 0.1));
      const r = (c[0] * (1 - q) + 60 * q) * sh, gg = (c[1] * (1 - q) + 226 * q) * sh, bb = (c[2] * (1 - q) + 236 * q) * sh;
      g.fillStyle = `rgba(${r | 0},${gg | 0},${bb | 0},${1 - 0.55 * w})`;
      if (e > 0.02) { g.save(); g.translate(x, y); g.rotate(e * (p.a + TAU * 2 * t)); g.fillRect(-s / 2, -s / 2, s, s); g.restore(); } else g.fillRect(x - s / 2, y - s / 2, s, s);
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#050b16'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
