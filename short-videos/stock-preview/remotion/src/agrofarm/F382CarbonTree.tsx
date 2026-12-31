import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek jubin: pokok besar, molekul karbon (jubin gelap) berpusar masuk ke kanopi, oksigen putih keluar, kilau emas menyapu. */
const G = 15, CX = 960, CY = 420;
type Tile = {x: number; y: number; a: number; s: number; k: number; h: number; c: number[]; g: number; sw: number};
const TILES: Tile[] = (() => {
  const r = mulberry32(382), o: Tile[] = [];
  const blob = [[960, 330, 250], [740, 420, 185], [1180, 420, 190], [850, 250, 170], [1090, 240, 175], [960, 480, 180], [640, 500, 110], [1290, 500, 110]];
  for (let j = 0; j * G < H + G; j++) for (let i = 0; i * G < W + G; i++) {
    const x = i * G + (r() - 0.5) * 4 + G / 2, y = j * G + (r() - 0.5) * 4 + G / 2; let k = 0, a = 0, c: number[] = [0, 0, 0]; const dx = x - CX, dy = y - CY, d = Math.hypot(dx, dy), v = r();
    const can = Math.min(...blob.map(([bx, by, br]) => Math.hypot(x - bx, y - by) / br)), tr = 34 + 44 * Math.max(0, (y - 700) / 200) ** 2 + 6 * Math.sin(y / 40), ground = y > 890 + 22 * Math.sin(x / 190);
    const br = (() => { for (const [ex, ey] of [[760, 440], [1160, 440], [880, 330], [1050, 320]]) { const u = Math.max(0, Math.min(1, (660 - y) / (660 - ey))); if (y < 660 && y > ey && Math.abs(x - (960 + (ex - 960) * u ** 1.3)) < 17 - u * 7) return true; } return false; })();
    if (y > 560 && !ground && Math.abs(dx) < tr) { k = 2; a = dx / 160; c = v > 0.7 ? [176, 118, 66] : v > 0.35 ? [138, 84, 48] : [106, 62, 40]; }
    else if (can < 1 && !(br && can > 0.3 && v > 0.12)) { k = 1; a = Math.atan2(dy, dx); const l = 0.72 - (dy + dx * 0.4) / 900 + (1 - can) * 0.1; c = v > 0.93 ? [240, 196, 82] : v > 0.6 ? [70 * l + 40, 178 * l + 40, 84 * l + 20] : v > 0.28 ? [30 * l + 24, 146 * l + 36, 92 * l + 24] : [140 * l + 20, 206 * l + 20, 88 * l]; }
    else if (br) { k = 2; a = 0.4; c = [138, 84, 48]; }
    else if (ground) { k = 3; a = 0.1 * Math.sin(x / 100); const roots = Math.abs(Math.sin((dx / 90) * (1 - (y - 880) / 420) + (dx > 0 ? 0.5 : -0.5))) < 0.16 && Math.abs(dx) < 420 && y < 1060; c = roots ? [214, 160, 92] : v > 0.6 ? [122, 74, 58] : v > 0.25 ? [94, 54, 50] : [150, 96, 66]; }
    else { k = 0; a = Math.atan2(dy, dx) + Math.PI / 2 + 0.35; const u = Math.min(1, d / 1000), b = 0.86 + v * 0.26; c = [(206 - 170 * u) * b, (228 - 128 * u) * b, (226 - 66 * u) * b]; if (v > 0.965) c = [244, 206, 110]; }
    o.push({x, y, a, s: G - 2.8 - r() * 1.2, k, h: r(), c, g: r(), sw: d});
  }
  return o;
})();
const MOL = Array.from({length: 26}, (_, i) => ({p: i / 26, a: i * 2.4, k: i % 2}));

export const F382CarbonTree: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#e9e0cc'; c.fillRect(0, 0, W, H);
    // kedudukan molekul: lingkaran masuk (karbon) atau keluar (oksigen)
    const mol = MOL.map((m) => { const u = (t + m.p) % 1, v = m.k ? u : 1 - u, rad = 190 + v * 760, an = m.a + (m.k ? 1 : -1) * u * 2.2 * 1.0; return {x: CX + Math.cos(an) * rad * 1.12, y: CY + Math.sin(an) * rad * 0.62, o: Math.min(1, Math.sin(Math.PI * u) * 2.6), k: m.k, r: 30, an}; });
    for (const q of TILES) {
      let [r, g, b] = q.c, s = q.s, a = q.a;
      if (q.k === 0) { const w = wave(t, 2, -q.sw / 420 + q.a * 0.16 + q.h * 0.06); r += w * 16; g += w * 16; b += w * 16; a += wave(t, 1, q.h) * 0.06; }
      if (q.k === 1) { const w = Math.max(0, wave(t, 2, -q.sw / 520 + 0.2)) ** 2, z = wave(t, 1, q.h); r += w * 62 + z * 10; g += w * 58 + z * 12; b += w * 20; s *= 1 + 0.07 * w; a += wave(t, 2, q.x / 700 + q.h * 0.1) * 0.2; }
      if (q.k > 1) { const w = Math.max(0, wave(t, 2, q.y / 420)) ** 4; r += w * 60; g += w * 46; b += w * 10; }
      if (q.k !== 3 && q.k !== 2) for (const m of mol) { const dx = q.x - m.x, dy = q.y - m.y; if (Math.abs(dx) < 78 && Math.abs(dy) < 78) { const ux = Math.cos(m.an), uy = Math.sin(m.an), d0 = Math.hypot(dx, dy), d1 = Math.hypot(dx - ux * 42, dy - uy * 42), d2 = Math.hypot(dx + ux * 42, dy + uy * 42), i0 = Math.max(0, Math.min(1, (m.r - d0) / 8)), i1 = Math.max(0, Math.min(1, (23 - Math.min(d1, d2)) / 7)); const mx = (e: number, A: number[]) => { const w = e * m.o; r += (A[0] - r) * w; g += (A[1] - g) * w; b += (A[2] - b) * w; }; if (m.k) { mx(Math.max(0, Math.min(1, (24 - Math.min(Math.hypot(dx - ux * 19, dy - uy * 19), Math.hypot(dx + ux * 19, dy + uy * 19))) / 7)), [255, 252, 240]); } else { mx(i1, [216, 74, 58]); mx(i0, [40, 44, 58]); } } }
      const glint = Math.max(0, wave(t, 1, (q.x + q.y * 0.5) / 1900 + 0.1)) ** 30 * (q.g > 0.45 ? 1 : 0.2); r += glint * 90; g += glint * 84; b += glint * 60;
      c.save(); c.translate(q.x, q.y); c.rotate(a); c.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`; c.fillRect(-s / 2, -s / 2, s, s); c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(-s / 2, -s / 2, s, 2.2); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(-s / 2, s / 2 - 2, s, 2); c.restore();
    }
    const v = c.createRadialGradient(CX - 200, 340, 400, CX, 540, 1200); v.addColorStop(0, 'rgba(255,250,220,0.12)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,20,50,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
