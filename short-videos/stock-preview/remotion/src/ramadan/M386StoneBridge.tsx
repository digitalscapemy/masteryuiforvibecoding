import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jambatan batu lengkung kota lama Balkan sebagai mozek tesera: kepingan sungai mengalir, langit berkilau. */
const r = mulberry32(386);
type Q = {x: number; y: number; s: number; a: number; k: number; c: number[]; z: number; j: number};
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const PALS = {sky: ['#1f3f7a', '#27508f', '#2f62a4', '#1a3468', '#3a74b4'], low: ['#e8a25c', '#f2bd74', '#d9834f', '#f7d08c'], gold: ['#f7d774', '#ffe9a0', '#e8b848'], hillA: ['#3f6f62', '#4f8570', '#35604f', '#5f9a78'], hillB: ['#2a5248', '#23463f', '#356355'], stone: ['#e9dcc0', '#d9c7a4', '#cbb58e', '#f3e9d2'], dark: ['#8a7258', '#75604a', '#9c8464'], roof: ['#c4573a', '#a8442e', '#d96f4c'], water: ['#1f8a7e', '#2aa08c', '#176e6c', '#3fb89c', '#125a5e'], lit: ['#ffc95a', '#ffdf8e'], shade: ['#173f4c', '#12343f']};
const P = Object.fromEntries(Object.entries(PALS).map(([k, v]) => [k, v.map(hex)])) as Record<keyof typeof PALS, number[][]>;
const AX = 900, AY = 800; // pusat lengkung
const deck = (x: number) => 500 + ((x - AX) / 560) ** 2 * 118;
const WL = 806;
const house = [[60, 470, 150, 0], [215, 520, 120, 1], [330, 560, 96, 0], [1430, 540, 130, 1], [1560, 480, 150, 0], [1715, 520, 160, 1]];
const zone = (x: number, y: number): [keyof typeof PALS, number] => {
  const dm = Math.hypot(x - 1420, y - 170), di = Math.hypot(x - 1454, y - 150);
  if (dm < 94 && di > 76) return ['gold', 1];
  // menara jambatan
  for (const [tx, w, top] of [[410, 62, 330], [1390, 62, 360]]) { if (Math.abs(x - tx) < w && y > top && y < WL) { const wy = (y - top) % 130; if (y < top + 26) return ['dark', 0]; if (Math.abs(x - tx) < 17 && wy > 50 && wy < 96) return ['lit', 2]; return [x > tx + 24 ? 'dark' : 'stone', 0]; } if (Math.abs(x - tx) < (y - top + 78) * 0.9 && y > top - 78 && y <= top) return ['roof', 0]; }
  const inArch = Math.hypot((x - AX) / 384, (y - AY) / 262) < 1 && y < WL;
  if (Math.abs(x - AX) < 520 && y > deck(x) && y < WL && !inArch) { const ring = Math.hypot((x - AX) / 384, (y - AY) / 262); if (ring < 1.12) return ['gold', 0]; if (y < deck(x) + 18) return ['dark', 0]; return [y > deck(x) + 150 && Math.abs(x - AX) > 300 ? 'dark' : 'stone', 0]; }
  // masjid di belakang
  const mx = 1080; if (Math.hypot((x - mx) / 92, (y - 470) / 96) < 1 && y < 470) return [x > mx + 30 ? 'hillB' : 'hillA', 3]; if (Math.abs(x - mx) < 104 && y >= 470 && y < 620) return ['stone', 0]; if (Math.abs(x - 940) < 14 && y > 220 && y < 620) return ['stone', 0]; if (Math.abs(x - 940) < 20 && y > 296 && y < 312) return ['dark', 0]; if (y > 150 && y <= 220 && Math.abs(x - 940) < (y - 150) * 0.24) return ['roof', 0];
  for (const [hx, hy, hw, k] of house) { if (x > hx && x < hx + hw && y > hy && y < WL) { const u = Math.floor(x / 13) % 4, v = Math.floor(y / 13) % 6; if (u === 1 && x - hx > 16 && hx + hw - x > 16 && y > hy + 20 && (v === 2 || v === 3)) return ['lit', 2]; if ((u === 1 && v === 1) || y < hy + 13) return ['dark', 0]; return [x > hx + hw * 0.66 ? 'dark' : 'stone', k]; } if (y > hy - hw * 0.4 && y <= hy && Math.abs(x - hx - hw / 2) < (y - hy + hw * 0.4) * 1.5) return ['roof', 0]; }
  const h2 = 610 - Math.exp(-(((x - 240) / 380) ** 2)) * 150 - Math.exp(-(((x - 1700) / 360) ** 2)) * 190; if (y > h2 && y < WL) return ['hillB', 0];
  const h1 = 560 - Math.exp(-(((x - 560) / 420) ** 2)) * 150 - Math.exp(-(((x - 1300) / 300) ** 2)) * 90; if (y > h1 && y < WL) return ['hillA', 0];
  if (y >= WL) return ['water', 4];
  return y > 430 + Math.sin(x / 190) * 40 ? ['low', 5] : ['sky', 5];
};
const T: Q[] = (() => { const o: Q[] = [], S = 13; for (let j = -1; j < H / S + 1; j++) for (let i = -1; i < W / S + 1; i++) { let x = i * S + S / 2, y = j * S + S / 2, a = (r() - 0.5) * 0.22; const [z, k] = zone(x, y); if (k === 5) { const D = Math.hypot(x - 1420, y - 170); if (D > 102 && D < 330) continue; } const p = P[z]; o.push({x: x + (r() - 0.5) * 1.6, y: y + (r() - 0.5) * 1.6, s: S - 2 - r() * 1.6, a, k, c: p[Math.floor(r() * p.length)], z: r(), j: 0.9 + r() * 0.2}); } for (let n = 107; n < 328; n += S) { const m = Math.round((TAU * n) / S); for (let i = 0; i < m; i++) { const a = (i / m) * TAU, x = 1420 + Math.cos(a) * n, y = 170 + Math.sin(a) * n, [z, k] = zone(x, y); if (k !== 5) continue; const p = P[z]; o.push({x, y, s: S - 2 - r() * 1.4, a, k, c: p[Math.floor(r() * p.length)], z: r(), j: 0.95 + r() * 0.2 + Math.max(0, 1 - n / 260) * 0.35}); } } return o; })();

export const M386StoneBridge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#2b2622'; g.fillRect(0, 0, W, H);
    for (const q of T) {
      let [R, G, B] = q.c, m = q.j; let {x, y} = q; let a = q.a;
      if (q.k === 4) { // sungai: jalur arus bergerak + pantulan
        const d = (y - WL) / (H - WL), fl = Math.sin(TAU * (x / 640 + t * 2 + Math.sin(y / 60) * 0.12) + y / 17) * 0.5 + Math.sin(TAU * (x / 384 - t * 1) + y / 9) * 0.5; m *= 0.86 + fl * 0.3; const arch = Math.hypot((x - AX) / 384, (y - WL) / 230) < 1, ring = Math.abs(Math.hypot((x - AX) / 384, (y - WL) / 230) - 1.06 + fl * 0.03) < 0.09; if (ring && d < 0.9) { R = R * 0.35 + 232 * 0.65; G = G * 0.35 + 190 * 0.65; B = B * 0.45 + 120 * 0.55; } else if (!arch && Math.abs(x - AX) < 540 && d < 0.75) { m *= 0.7; R += 34; G += 22; }
        if (fl > 0.62 && q.z > 0.45) { R = 232; G = 246; B = 226; } if (Math.abs(x - 1420) < 80 - d * 20 + fl * 40 && q.z > 0.5) { R = 255; G = 220; B = 130; } y += fl * 1.6; a += fl * 0.16; }
      else if (q.k === 5) m *= 0.94 + 0.16 * Math.sin(TAU * (Math.hypot(x - 1420, y - 170) / 260 - t * 2) + q.z * 1.4);
      else if (q.k === 2) m *= 0.8 + 0.24 * wave(t, 1 + Math.floor(q.z * 2.99), Math.floor(x / 48) * 0.31 + Math.floor(y / 84) * 0.23);
      else if (q.k === 1 && R > 220) m *= 1 + 0.12 * wave(t, 2, q.z);
      const tw = Math.max(0, Math.sin(TAU * (t * (1 + Math.floor(q.z * 3)) + q.z * 17 + (x + y) / 900))) ** 26; m += tw * 0.5; // kilauan kaca
      g.save(); g.translate(x, y); g.rotate(a); const h = q.s / 2; g.fillStyle = `rgb(${Math.min(255, R * m) | 0},${Math.min(255, G * m) | 0},${Math.min(255, B * m) | 0})`; g.fillRect(-h, -h, q.s, q.s); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(-h, -h, q.s, 1.6); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(-h, h - 1.8, q.s, 1.8); g.restore();
    }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
