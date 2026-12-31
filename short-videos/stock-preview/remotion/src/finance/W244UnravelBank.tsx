import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Sulaman silang bank pada kain linen: benang merah terurai baris demi baris lalu dijahit semula oleh jarum. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const G = 20, OX = 130, OY = 150, NX = 47, NY = 38;
const cell = (x: number, y: number) => { if (y >= 34) return 'b'; if (y >= 32) return x >= 2 && x <= 44 ? 'c' : ''; if (y >= 16 && y < 32) { if (x < 4 || x > 42) return ''; const m = (x - 4) % 8; if (m < 4 && x < 40) return m === 0 ? 'd' : 'c'; if (x >= 40) return ''; return y > 21 && x > 18 && x < 26 ? 'g' : 'b'; } if (y >= 13 && y < 16) return x >= 2 && x <= 41 ? (y === 14 ? 'g' : 'c') : ''; if (y >= 2 && y < 13) { const h = (12 - y) * 1.9; if (x >= 1 + h && x <= 42 - h) return x < 3.5 + h || x > 39.5 - h || y === 12 ? 'r' : Math.hypot(x - 21.5, y - 8.4) < 2 ? 'g' : 'c'; } return ''; };
const CE = (() => { const o: {x: number; y: number; k: string}[] = []; for (let y = 0; y < NY; y++) for (let q = 0; q < NX; q++) { const x = y % 2 ? NX - 1 - q : q, k = cell(x, y); if (k && !(y >= 34 && (x > 45 || x < 0))) o.push({x, y, k}); } return o; })();
const PC: Record<string, string> = {r: '#c8332f', b: '#2a4f86', c: '#e9b45c', d: '#c98a34', g: '#7a2f3a'};
const TOP = CE.length;
const LN = seq(90);

export const W244UnravelBank: React.FC = () => {
  const t = useT();
  const f = ss(0.1, 0.46, t) - ss(0.56, 0.94, t), cut = Math.floor(TOP * 0.72 * f), hd = CE[Math.min(TOP - 1, cut)], hx = OX + hd.x * G + G / 2, hy = OY + hd.y * G + G / 2, un = t < 0.51;
  const ph = {} as Record<string, string>; for (let i = cut; i < TOP; i++) { const c = CE[i], x = OX + c.x * G, y = OY + c.y * G; ph[c.k] = (ph[c.k] ?? '') + `M${x + 3} ${y + 3}L${x + G - 3} ${y + G - 3}M${x + G - 3} ${y + 3}L${x + 3} ${y + G - 3}`; }
  let hole = ''; for (let i = 0; i < cut; i++) { const c = CE[i], x = OX + c.x * G, y = OY + c.y * G; hole += `M${x} ${y}h.1M${x + G} ${y + G}h.1`; }
  const ex = 1500 + wave(t, 1) * 60, ey = 620 + wave(t, 2) * 40, a = wave(t, 3) * 34;
  return (
    <AbsoluteFill style={{background: '#e6dcc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width={10} height={10} patternUnits="userSpaceOnUse"><rect width={10} height={10} fill="#e9dfc9" /><path d="M0 2.5H5M5 7.5H10" stroke="#cfc1a2" strokeWidth={3} /><path d="M2.5 5V10M7.5 0V5" stroke="#f7f0df" strokeWidth={3} /></pattern><radialGradient id="vg" r=".75"><stop offset=".5" stopColor="#6b5530" stopOpacity="0" /><stop offset="1" stopColor="#6b5530" stopOpacity=".5" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        <path d={hole} stroke="#9a8a68" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        {Object.entries(ph).map(([k, d]) => <g key={k}><path d={d} stroke="#4a3a1c" strokeWidth={7} strokeLinecap="round" opacity={0.3} transform="translate(2 3)" /><path d={d} stroke={PC[k]} strokeWidth={7} strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={1.8} strokeLinecap="round" opacity={0.4} transform="translate(-1 -1.4)" /></g>)}
        {(() => { const d = f > 0.004 ? `M${hx} ${hy}C${hx + 170} ${hy - 130 + a} ${1120 + a} ${300 - a} 1240 ${420 + a}S${1100 - a} 760 1300 ${760 + a}S${1640 + a} 900 ${1700} ${680 - a}S${1500} ${430 + a} ${ex} ${ey}` : `M${hx} ${hy}Q${hx} ${hy} ${hx} ${hy}`; const c = PC[hd.k]; return <g fill="none" strokeLinecap="round" opacity={ss(0.004, 0.05, f)}><path d={d} stroke="#4a3a1c" strokeWidth={8} opacity={0.25} transform="translate(6 12)" /><path d={d} stroke={mix(c, '#000000', 0.2)} strokeWidth={9} /><path d={d} stroke={c} strokeWidth={6} /><path d={d} stroke="#fff" strokeWidth={6} strokeDasharray="3 9" opacity={0.28} /></g>; })()}
        <g transform={`translate(${ex} ${ey}) rotate(${-38 + wave(t, 2, 0.2) * 9})`}><path d="M10 14L236 26L10 32Z" fill="#4a3a1c" opacity={0.25} transform="translate(8 14)" /><path d="M-16 -9Q-22 0 -16 9L90 7L240 0L90 -7Z" fill="#aab2bc" /><path d="M-14 -7Q-18 -2 -14 1L90 -1L240 0L90 -7Z" fill="#f3f6f9" /><rect x={-4} y={-3.4} width={36} height={6.8} rx={3.4} fill="#6b5530" /></g>
        <g transform="translate(1650 900)"><ellipse cx={14} cy={86} rx={130} ry={26} fill="#4a3a1c" opacity={0.3} /><rect x={-74} y={-70} width={148} height={150} rx={12} fill="#c8332f" />{seq(12).map((i) => <path key={i} d={`M-76 ${-62 + i * 12.4 }Q0 ${-50 + i * 12.4} 76 ${-62 + i * 12.4}`} stroke={i % 2 ? '#e0584f' : '#9a2320'} strokeWidth={6} fill="none" />)}<ellipse cy={-76} rx={98} ry={22} fill="#d9a566" /><ellipse cy={-82} rx={98} ry={22} fill="#f0cb94" /><ellipse cy={-82} rx={24} ry={7} fill="#8a5a2a" /><ellipse cy={84} rx={98} ry={20} fill="#d9a566" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
