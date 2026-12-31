import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sulaman suzani: buah delima diisi jahitan demi jahitan, jarum masuk keluar kain linen. */
type S = {x: number; y: number; a: number; l: number; c: string; w: number};
const R0 = mulberry32(6);
/** Isi lengkungan sepusat dengan jahitan rantai dari luar ke dalam. */
const rings = (cx: number, cy: number, rx: number, ry: number, n: number, cols: string[], a0 = 0, span = TAU, ex = 1) => {
  const o: S[] = []; for (let k = 0; k < n; k++) { const q = 1 - k / (n + 0.4), r1 = rx * q, r2 = ry * q, m = Math.max(3, Math.round(((r1 + r2) / 2) * span / 27)); for (let i = 0; i < m; i++) { const a = a0 + (span * (i + 0.5)) / m, x = Math.cos(a), y = Math.sin(a), sq = ex === 1 ? 1 : Math.pow(Math.abs(x) ** ex + Math.abs(y) ** ex, -1 / ex); o.push({x: cx + x * r1 * sq, y: cy + y * r2 * sq, a: Math.atan2(x * r2, -y * r1) * 57.3 + (R0() - 0.5) * 7, l: 27, c: cols[k % cols.length], w: rx / (n + 0.4) * 1.08}); } } return o;
};
const leaf = (x: number, y: number, rot: number, L: number, Wd: number, c: string, c2: string) => { const o: S[] = [], n = Math.round(L / 13); const ca = Math.cos(rot), sa = Math.sin(rot); for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const p = (i + 0.5) / n, h = Math.sin(Math.PI * p ** 0.85) * Wd * 0.5 + 5, u = p * L - h * 0.28, v = s * h * 0.55; o.push({x: x + u * ca - v * sa, y: y + u * sa + v * ca, a: rot * 57.3 + s * 58, l: h * 1.15 + 4, c: s > 0 ? c : c2, w: 11}); } return o; };
const RED = ['#8f1027', '#c81f3a', '#e2435a', '#c81f3a', '#a51530'];
const MAIN: S[] = [
  ...leaf(1330, 300, -Math.PI / 2 - 0.5, 130, 46, '#e2a32c', '#f3c655'), ...leaf(1370, 296, -Math.PI / 2, 150, 48, '#e2a32c', '#f3c655'), ...leaf(1410, 300, -Math.PI / 2 + 0.5, 130, 46, '#e2a32c', '#f3c655'),
  ...rings(1370, 540, 268, 250, 5, RED), ...rings(1370, 545, 140, 130, 3, ['#f3c655', '#f7e6c2', '#e2a32c']), ...rings(1370, 547, 62, 58, 3, ['#1c4f86', '#3b86c9', '#f7e6c2']),
];
const vineY = (x: number) => 930 + 46 * Math.sin(x / 150);
const SIDE: S[] = [
  ...Array.from({length: 74}, (_, i) => { const x = 20 + i * 26; return {x, y: vineY(x), a: Math.atan((46 / 150) * Math.cos(x / 150)) * 57.3, l: 27, c: '#2f6b46', w: 11}; }),
  ...[150, 620, 1090, 1560].flatMap((x, i) => leaf(x, vineY(x) - 6, -0.95, 120, 50, '#2f6b46', '#5a9a5e').concat(leaf(x + 210, vineY(x + 210) + 6, 0.75, 110, 46, '#2f6b46', '#5a9a5e'), rings(x + 110 + (i % 2) * 20, vineY(x + 110) - 92, 46, 44, 3, ['#1c4f86', '#f3c655', '#c81f3a']))),
  ...leaf(1096, 640, 2.7, 170, 66, '#2f6b46', '#5a9a5e'), ...leaf(1650, 620, 0.5, 170, 66, '#2f6b46', '#5a9a5e'), ...leaf(1112, 480, 3.5, 150, 58, '#1c4f86', '#3b86c9'), ...leaf(1630, 470, -0.4, 150, 58, '#1c4f86', '#3b86c9'),
];
const St: React.FC<{s: S; k?: number}> = ({s, k = 1}) => <g transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${k} 1)`}><path d={`M${-s.l / 2} ${s.w * 0.3}H${s.l / 2}`} stroke="#3a1a10" strokeOpacity={0.3} strokeWidth={s.w} strokeLinecap="round" /><path d={`M${-s.l / 2} 0C${-s.l / 4} ${-s.w * 0.14} ${s.l / 4} ${-s.w * 0.14} ${s.l / 2} 0`} stroke={s.c} strokeWidth={s.w * 0.92} strokeLinecap="round" fill="none" /><path d={`M${-s.l * 0.4} ${-s.w * 0.22}H${s.l * 0.4}M${-s.l * 0.36} ${s.w * 0.12}H${s.l * 0.36}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={1.6} strokeLinecap="round" /></g>;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };

export const M172SuzaniNeedle: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.55) % 1, N = MAIN.length, f = t < 0.78 ? (t / 0.78) * N : t < 0.86 ? N : N * (1 - sm((t - 0.86) / 0.14)), n = Math.min(N - 1, Math.floor(f));
  const cur = MAIN[Math.max(0, Math.min(N - 1, n))], prev = MAIN[Math.max(0, n - 1)], u = f - n;
  const work = t < 0.78 ? sm(t / 0.03) * (1 - sm((t - 0.74) / 0.04)) : 0, ang = (cur.a * Math.PI) / 180;
  const nx = prev.x + (cur.x - prev.x) * u + Math.cos(ang) * 18, ny = prev.y + (cur.y - prev.y) * u + Math.sin(ang) * 18, bob = Math.sin(TAU * t * 26);
  const ex = nx + 250 + (1 - work) * 500, ey = ny - 210 - (1 - work) * 460 + bob * 26;
  return (
    <AbsoluteFill style={{background: '#efe2c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#eadcbf" /><rect x="0.6" y="0.6" width="6" height="6" rx="1.6" fill="#f8eed8" /><rect x="7.6" y="7.6" width="6" height="6" rx="1.6" fill="#f5e9cf" /><rect x="7.6" y="0.6" width="6" height="6" rx="1.6" fill="#e1d0ae" /><rect x="0.6" y="7.6" width="6" height="6" rx="1.6" fill="#ddcba7" /></pattern>
          <radialGradient id="lt" cx="0.35" cy="0.25" r="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a3818" stopOpacity="0.42" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#c2cad1" /><stop offset="1" stopColor="#5f6a73" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        {/* lakaran pensel */}
        <g stroke="#8a7a62" strokeWidth={3} strokeDasharray="5 9" fill="none" opacity={0.65}><ellipse cx={1370} cy={540} rx={286} ry={268} /><ellipse cx={1370} cy={545} rx={152} ry={142} /><ellipse cx={1370} cy={547} rx={70} ry={66} /></g>
        {SIDE.map((s, i) => <St key={i} s={s} />)}
        {MAIN.slice(0, Math.max(0, n)).map((s, i) => <St key={i} s={s} />)}{f > 0.02 && <St s={cur} k={Math.max(0.05, Math.min(1, t < 0.78 ? u : 1))} />}
        {/* benang + jarum */}
        <path d={`M${nx} ${ny}C${nx + 40} ${ny - 120} ${nx + 150} ${ny - 60} ${ex} ${ey}`} stroke="#3a1a10" strokeOpacity={0.22} strokeWidth={8} fill="none" transform="translate(-14 26)" opacity={work} />
        <path d={`M${cur.x} ${cur.y}C${cur.x - 50} ${cur.y - 190} ${ex - 40} ${ey - 130 + wave(t0, 3) * 16} ${ex - 12} ${ey + 12}`} stroke={cur.c} strokeWidth={6} fill="none" strokeLinecap="round" opacity={work} />
        <g opacity={work > 0.001 ? 1 : 0}><path d={`M${nx} ${ny}L${ex} ${ey}`} stroke="#3a1a10" strokeOpacity={0.25} strokeWidth={11} transform="translate(-20 34)" />
          <g transform={`translate(${ex} ${ey}) rotate(${(Math.atan2(ny - ey, nx - ex) * 180) / Math.PI})`}><path d={`M-26 0C-22 -9 0 -9 30 -7L${Math.hypot(nx - ex, ny - ey) - 26 - bob * 14} 0L30 7C0 9 -22 9 -26 0Z`} fill="url(#nd)" stroke="#59636c" strokeWidth={1.5} /><ellipse cx={2} cy={0} rx={17} ry={3.4} fill="#6b5a44" /></g></g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
