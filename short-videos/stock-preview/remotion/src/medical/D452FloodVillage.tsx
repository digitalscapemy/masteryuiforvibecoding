import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan kayu dua warna: rumah kampung ditenggelami banjir, air naik dan turun, perabot hanyut, hujan lebat. Ruang teks langit. */
const K = '#16294a', C = '#f1e7cf', M = '#3f6f9c', O = '#c8552f';
const gou = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a), p = (u: number, v: number) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`; return `M${p(-l / 2, 0)}Q${p(0, -w)} ${p(l / 2, 0)}Q${p(0, w)} ${p(-l / 2, 0)}Z`; };
const CLD = (() => { const r = mulberry32(8); let d = ''; for (let j = 0; j < 7; j++) for (let i = 0; i < 34; i++) { const x = i * 60 + (j % 2) * 30 + r() * 20, y = 34 + j * 34 + Math.sin(i / 3 + j) * 13; d += gou(x, y, Math.cos(i / 3 + j) * 0.3, 60 + r() * 30, 4 + r() * 5); } return d; })();
const wav = (y: number, a: number, k: number, ph: number, h: number) => { let d = `M-10 ${y + h}`; for (let x = -10; x <= W + 10; x += 15) d += `L${x} ${(y + a * Math.sin(TAU * (k * x / W + ph)) + a * 0.4 * Math.sin(TAU * (2 * k * x / W - ph))).toFixed(1)}`; return d + `L${W + 10} ${y + h}Z`; };
const crest = (y: number, a: number, k: number, ph: number, n: number, sd: number, l: number) => { const r = mulberry32(sd); let d = ''; for (let i = 0; i < n; i++) { const x = r() * W, q = r() * 60 + 14, yy = y + a * Math.sin(TAU * (k * x / W + ph)) + a * 0.4 * Math.sin(TAU * (2 * k * x / W - ph)) + q, sl = (a * TAU * k * Math.cos(TAU * (k * x / W + ph))) / W; d += gou(x, yy, sl, l * (0.5 + r()), 3.4 + r() * 2.6); } return d; };
const RAIN = (() => { const r = mulberry32(3); return Array.from({length: 120}, () => ({x: r() * (W + 300), p: r(), k: 4 + Math.floor(r() * 3), l: 40 + r() * 60})); })();
const House: React.FC<{x: number; y: number; s: number; c: string; f?: boolean}> = ({x, y, s, c, f}) => <g transform={`translate(${x} ${y}) scale(${f ? -s : s} ${s})`} stroke={C} strokeWidth={6} strokeLinejoin="round"><path d="M-150 220V0H150V220Z" fill={K} /><path d={Array.from({length: 9}, (_, i) => gou(0, 20 + i * 24, 0, 280, 3)).join('')} fill={C} stroke="none" opacity={0.7} /><path d="M-190 6L-110 -120H120L200 6Z" fill={c} /><path d={Array.from({length: 7}, (_, j) => Array.from({length: 10}, (_, i) => gou(-130 + i * 30 + (j % 2) * 12 - j * 6, -104 + j * 17, 1.3, 16, 3)).join('')).join('')} fill={C} stroke="none" /><rect x={-96} y={36} width={74} height={74} fill={C} /><path d="M-59 36V110M-96 73H-22" stroke={K} strokeWidth={8} /><rect x={26} y={30} width={78} height={190} fill={O} /><path d="M65 30V220" /></g>;
const Tree: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => { const b = -24 + wave(t, 3, p) * 9; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-13 200C-10 60 ${b * 0.4} -40 ${b - 8} -190L${b + 10} -190C${b * 0.4 + 24} -40 16 60 18 200Z`} fill={K} stroke={C} strokeWidth={6} />{[-196, -166, -130, -92, -54, -20].map((a, i) => <g key={i} transform={`translate(${b} -190) rotate(${a - 24 + wave(t, 3, p + i * 0.05) * 8})`}><path d="M0 0C50 -30 110 -20 160 40C104 20 50 20 0 14Z" fill={K} stroke={C} strokeWidth={5} /><path d="M10 2C60 -10 110 6 150 36" stroke={C} strokeWidth={4} fill="none" /></g>)}</g>; };
export const D452FloodVillage: React.FC = () => {
  const t = useT(), lv = wave(t, 1) * 30, Y = 690 - lv, fl = (x0: number, p: number, k: number) => ({x: (((x0 + t * k * (W + 400)) % (W + 400)) + W + 400) % (W + 400) - 200, r: wave(t, 3, p) * 9});
  const it = [fl(300, 0, 1), fl(1150, 0.3, 1), fl(1800, 0.6, 1), fl(760, 0.8, 1)], yy = (x: number) => Y + 96 + 15 * Math.sin(TAU * (3 * x / W - t * 2)) + 6 * Math.sin(TAU * (6 * x / W + t * 2));
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="f"><rect x={40} y={40} width={W - 80} height={H - 80} /></clipPath></defs>
      <g clipPath="url(#f)"><rect width={W} height={H} fill={M} /><rect width={W} height={280} fill={K} /><path d="M0 268C160 300 300 250 480 280S820 300 1000 270S1400 304 1600 272S1840 290 1920 268V0H0Z" fill={K} /><path d={CLD} fill={C} opacity={0.55} transform={`translate(${wave(t, 1) * 16} 0)`} />
        <path d="M0 560L200 440L360 530L560 400L820 560L1040 450L1240 540L1480 420L1700 540L1920 470V760H0Z" fill={K} stroke={C} strokeWidth={5} opacity={0.9} /><path d={Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 60); return gou(r() * W, 540 + r() * 130, 0.5 * (r() > 0.5 ? 1 : -1), 50 + r() * 40, 3); }).join('')} fill={C} opacity={0.6} />
        <Tree x={250} y={600} s={1.05} t={t} p={0} /><Tree x={1690} y={580} s={1.15} t={t} p={0.4} /><Tree x={1000} y={600} s={0.7} t={t} p={0.7} />
        <House x={560} y={560} s={0.95} c={O} /><House x={1330} y={530} s={1.15} c={K} f /><House x={1830} y={640} s={0.8} c={O} f />
        <path d={wav(Y, 12, 2, t, 700)} fill={K} stroke={C} strokeWidth={6} /><path d={crest(Y, 12, 2, t, 46, 5, 90)} fill={C} />
        <path d={wav(Y + 96, 15, 3, -t * 2, 700)} fill={M} stroke={C} strokeWidth={6} /><path d={crest(Y + 96, 15, 3, -t * 2, 50, 15, 110)} fill={C} />
        {/* barang hanyut */}
        <g transform={`translate(${it[0].x} ${yy(it[0].x) + 6}) rotate(${it[0].r})`} stroke={C} strokeWidth={6} strokeLinejoin="round"><path d="M-70 -30L-80 -130H-64L-54 -44H50V-28H-50ZM40 -28V10H54V-28ZM-66 -28V10H-52V-28Z" fill={O} /></g>
        <g transform={`translate(${it[1].x} ${yy(it[1].x)}) rotate(${it[1].r - 8})`} stroke={C} strokeWidth={6} strokeLinejoin="round"><path d="M-64 20V-60H64V20Z" fill={K} /><path d="M-64 -20H64M-20 -60V20M24 -60V20" /></g>
        <g transform={`translate(${it[2].x} ${yy(it[2].x)}) rotate(${it[2].r + 74})`} stroke={C} strokeWidth={6}><path d="M-34 -50C-46 -20 -46 20 -34 50H34C46 20 46 -20 34 -50Z" fill={O} /><path d="M-42 -20H42M-42 20H42" /></g>
        <g transform={`translate(${it[3].x} ${yy(it[3].x) + 2}) rotate(${it[3].r})`} stroke={C} strokeWidth={6}><circle r={44} fill={K} /><circle r={20} fill={M} /></g>
        <path d={wav(Y + 196, 20, 2, t * 2 + 0.3, 700)} fill={K} stroke={C} strokeWidth={6} /><path d={crest(Y + 196, 20, 2, t * 2 + 0.3, 70, 25, 150)} fill={C} />
        {RAIN.map((r, i) => { const u = (r.p + t * r.k) % 1, y = -80 + u * 1200; return <path key={i} d={gou(r.x - u * 200, y, 1.74, r.l, 2.6)} fill={C} />; })}
      </g>
      <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={K} strokeWidth={8} />
    </svg></AbsoluteFill>
  );
};
