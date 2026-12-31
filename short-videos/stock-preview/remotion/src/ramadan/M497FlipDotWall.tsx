import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dinding flip-dot: ribuan cakera berpusing menyusun sabit, tanglung dan masjid, disapu gelombang. */
const P = 30, NX = 60, NY = 33, OX = (W - NX * P) / 2 + P / 2, OY = (H - NY * P) / 2 + P / 2;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
type F = (x: number, y: number) => boolean;
const inStar = (x: number, y: number, cx: number, cy: number, r: number) => { const a = Math.abs(x - cx), b = Math.abs(y - cy); return (a <= r * 0.76 && b <= r * 0.76) || a + b <= r * 1.07; };
const cres: F = (x, y) => (Math.hypot(x - 28, y - 16) < 12.6 && Math.hypot(x - 33.6, y - 13.6) > 10.2) || inStar(x, y, 37.5, 12, 3.1);
const domeAt = (x: number, y: number, cx: number, by: number, w: number, h: number) => { const q = (by - y) / h; if (q < 0 || q > 1) return false; const ww = q < 0.35 ? w * (1 + 0.14 * Math.sin((q / 0.35) * Math.PI)) : w * (1 - ((q - 0.35) / 0.65) ** 1.35); return Math.abs(x - cx) <= ww; };
const mosq: F = (x, y) => { const body = y >= 20 && y <= 29 && x >= 16 && x <= 44, door = Math.abs(x - 30) <= 2.6 && y >= 24 + Math.max(0, Math.abs(x - 30) - 1.2) * 1.2, win = [21, 39].some((c) => Math.abs(x - c) <= 1 && y >= 23 && y <= 26), min = (Math.abs(x - 11) <= 1.2 || Math.abs(x - 49) <= 1.2) && y >= 9 && y <= 29, cap = [11, 49].some((c) => domeAt(x, y, c, 8.6, 1.9, 4.4) || (Math.abs(x - c) <= 2.2 && (y === 13 || y === 20))), moon = Math.hypot(x - 30, y - 3) < 2.4 && Math.hypot(x - 31.3, y - 2.4) > 1.8; return (body && !door && !win) || min || cap || domeAt(x, y, 30, 19.4, 9.6, 13.6) || domeAt(x, y, 19.4, 19.4, 2.8, 4.6) || domeAt(x, y, 40.6, 19.4, 2.8, 4.6) || moon; };
const lant: F = (x, y) => { const dx = Math.abs(x - 30), ring = Math.abs(Math.hypot(x - 30, y - 3) - 2) < 0.7, top = y >= 5 && y <= 9 && dx <= (y - 4) * 1.35, rim = (y === 10 || y === 24) && dx <= 8, body = y > 10 && y < 24 && dx <= 7, bar = dx <= 0.6 || Math.abs(dx - 6.6) < 0.8, hole = inStar(x, y, 30, 17, 4.6), base = y >= 25 && y <= 28 && dx <= 7 - (y - 25) * 1.7, tip = y >= 29 && y <= 31 && dx <= 0.6; return ring || top || rim || (body && (bar || (hole && !(Math.hypot(x - 30, y - 17) < 1.7)))) || base || tip; };
const IM = [cres, mosq, lant];
const RND = (() => { const r = mulberry32(52); return Array.from({length: NX * NY}, () => r()); })();
const BIT = IM.map((f) => Array.from({length: NX * NY}, (_, i) => f(i % NX, Math.floor(i / NX))));

export const M497FlipDotWall: React.FC = () => {
  const t = (useT() + 0.22) % 1, dots: {d: string[]; y: string[]; e: string[]; g: string[]} = {d: [], y: [], e: [], g: []};
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const id = j * NX + i, dist = Math.hypot(i - 30, (j - 16) * 1.1) / 36, rv = RND[id];
    // tiga babak; setiap pertukaran: gelombang kuning meluas dari tengah, kemudian imej baru menetap
    let ang = 0;
    for (let s = 0; s < 3; s++) {
      const u = (((t - s / 3) % 1) + 1) % 1, v = u * 3; if (v >= 1) continue;
      const d0 = dist * 0.2 + rv * 0.03, prev = BIT[(s + 2) % 3][id] ? 1 : 0, cur = BIT[s][id] ? 1 : 0;
      const band = sm((v - d0) / 0.055), end = sm((v - d0 - 0.13) / 0.06), rip = Math.max(0, Math.sin((v - 0.46) * 24 - dist * 11)) * (v > 0.46 + dist * 0.45 && v < 0.72 + dist * 0.45 ? 1 : 0) * (cur ? 0 : 0.4);
      ang = (prev + (1 - prev) * band) * (1 - end) + cur * end; ang = Math.max(ang, rip * (1 - cur));
    }
    const c = Math.cos(ang * Math.PI), X = OX + i * P, Y = OY + j * P, r = 12.6, w = Math.max(1.1, Math.abs(c) * r), p = `M${(X - r * 0.707 - (w - r) * 0).toFixed(1)} ${Y}`;
    void p;
    // paksi pusingan 45 darjah
    const el = `M${(X - 0.7071 * r).toFixed(1)} ${(Y + 0.7071 * r).toFixed(1)}A${r} ${w.toFixed(2)} -45 0 1 ${(X + 0.7071 * r).toFixed(1)} ${(Y - 0.7071 * r).toFixed(1)}A${r} ${w.toFixed(2)} -45 0 1 ${(X - 0.7071 * r).toFixed(1)} ${(Y + 0.7071 * r).toFixed(1)}Z`;
    if (c < 0) { dots.y.push(el); if (w > 7) dots.g.push(`M${X - 6} ${Y - 5}a8 8 0 0 1 7 -4`); } else dots.d.push(el);
    if (w < r * 0.9) dots.e.push(el);
  }
  const grid = 'M' + Array.from({length: NX * NY}, (_, i) => `${OX + (i % NX) * P} ${OY + Math.floor(i / NX) * P}h.01`).join('M');
  return (
    <AbsoluteFill style={{background: '#121317'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f3138" /><stop offset="1" stopColor="#0c0d10" /></linearGradient><radialGradient id="lt" cx=".3" cy=".15" r="1"><stop offset="0" stopColor="#fff" stopOpacity=".15" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient><radialGradient id="yg" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#ffd21f" stopOpacity=".13" /><stop offset="1" stopColor="#ffd21f" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#fr)" />
        <path d={grid} stroke="#08090b" strokeWidth={28.5} strokeLinecap="round" />
        <path d={dots.d.join('')} fill="#24262c" /><path d={dots.d.join('')} fill="none" stroke="#3a3d45" strokeWidth={1.2} />
        <path d={dots.y.join('')} fill="#8a6200" transform="translate(1.6 2.4)" /><path d={dots.y.join('')} fill="#ffcf1a" /><path d={dots.g.join('')} stroke="#fff6c0" strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.8} />
        <path d={dots.e.join('')} fill="none" stroke="#fff0a0" strokeWidth={1.4} opacity={0.55} />
        <g stroke="#0a0b0d" strokeWidth={3}>{[1, 2, 3].map((i) => <path key={i} d={`M${OX - P / 2 + i * 15 * P} 0V${H}`} />)}{[1, 2].map((i) => <path key={i} d={`M0 ${OY - P / 2 + i * 11 * P}H${W}`} />)}</g>
        <rect width={W} height={H} fill="url(#yg)" opacity={0.8 + 0.2 * wave(t, 3)} /><rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
