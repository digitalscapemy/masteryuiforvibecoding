import React from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Risograph: puncak wabak tajam dilandaikan jadi bukit rendah di bawah garis kapasiti; dua warna bertindih tersasar. */
const r = mulberry32(314);
const E = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const DOT = Array.from({length: 1100}, () => [r() * W, r() * H, 1 + r() * 2.2, r()]);
const BASE = 900;
const PIPS = Array.from({length: 330}, () => ({u: (r() - 0.5) * 2, v: r(), s: 7 + r() * 8, k: Math.floor(r() * 3), p: r()}));

export const D314FlattenCurve: React.FC = () => {
  const t = useT(), k = E((t - 0.08) / 0.36) * (1 - E((t - 0.66) / 0.3)); // 0 tajam, 1 landai
  const sig = 165 + 265 * k, amp = 640 - 372 * k, mu = 960 + 130 * k;
  const f = (x: number) => amp * Math.exp(-(((x - mu) / sig) ** 2) / 1.3);
  const curve = (dx: number, dy: number, m = 1) => { let d = `M-20 ${BASE + dy}`; for (let x = -20; x <= W + 20; x += 16) d += `L${x + dx} ${(BASE + dy - f(x) * m).toFixed(1)}`; return d + `L${W + 30} ${BASE + dy}Z`; };
  const cap = 560;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="8" cy="8" r="4.6" fill="#1f4fd8" /></pattern>
        <pattern id="ln" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="14" height="6" fill="#1f4fd8" /></pattern>
        <clipPath id="cv"><path d={curve(0, 0)} /></clipPath><clipPath id="ab"><rect width={W} height={cap} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#f6efe0" />
      <circle cx={1610} cy={270} r={150} fill="#ffd23c" /><circle cx={1622} cy={280} r={150} fill="url(#ht)" opacity={0.35} />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${120 + i * 140} 170V${BASE}`} stroke="#1f4fd8" strokeWidth={2} strokeDasharray="3 15" opacity={0.45} />)}
      <path d={curve(0, 0)} fill="#ff4f7b" opacity={0.92} />
      <g clipPath="url(#cv)"><path d={curve(0, 0, 0.62)} fill="#ff8fa8" /><g clipPath="url(#ab)"><rect width={W} height={cap} fill="url(#ln)" /></g>
        {PIPS.map((p, i) => { const x = mu + p.u * sig * 1.9, h = f(x), y = BASE - 18 - p.v * (h - 30); return h < 40 ? null : <g key={i} transform={`translate(${x} ${y})`}>{p.k ? <circle r={p.s} fill={p.k === 1 ? '#fff6e6' : '#1f4fd8'} /> : <path d={`M${-p.s} 0H${p.s}M0 ${-p.s}V${p.s}`} stroke="#fff6e6" strokeWidth={6} strokeLinecap="round" />}</g>; })}</g>
      <path d={curve(9, 7)} fill="none" stroke="#1f4fd8" strokeWidth={9} strokeLinejoin="round" />
      {/* garis kapasiti */}
      <path d={`M90 ${cap}H${W - 90}`} stroke="#1f4fd8" strokeWidth={10} strokeDasharray="42 22" strokeDashoffset={-t * 256} /><g transform={`translate(150 ${cap - 62})`}><rect x={-44} y={-44} width={88} height={88} rx={20} fill="#1f4fd8" /><path d="M-24 0H24M0 -24V24" stroke="#f6efe0" strokeWidth={16} strokeLinecap="round" /></g>
      {/* tangan penekan diganti anak panah tekan */}
      {[-1, 0, 1].map((i) => { const x = mu + i * sig * 0.6, y = BASE - f(x) - 62 - 24 * Math.sin(Math.PI * 2 * (t * 5 + i * 0.12)) * 0.5, o = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 0.04) / 0.5))); return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><path d="M0 0L-34 -40H-14V-96H14V-40H34Z" fill="#1f4fd8" transform="translate(6 5)" /><path d="M0 0L-34 -40H-14V-96H14V-40H34Z" fill="#ffd23c" /></g>; })}
      <rect y={BASE} width={W} height={H - BASE} fill="#1f4fd8" /><path d={`M0 ${BASE + 8}H${W}`} stroke="#ff4f7b" strokeWidth={12} />
      {Array.from({length: 24}, (_, i) => <rect key={i} x={60 + i * 78} y={BASE + 60} width={44} height={22 + 60 * (f(82 + i * 78) / 640)} rx={6} fill={i % 2 ? '#ffd23c' : '#f6efe0'} />)}
      {DOT.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill={p < 0.5 ? '#f6efe0' : '#2b2140'} opacity={p < 0.5 ? 0.5 : 0.13} />)}
    </svg>
  );
};
