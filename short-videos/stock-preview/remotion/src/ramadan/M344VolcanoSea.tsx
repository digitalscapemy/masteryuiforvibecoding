import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gunung berapi atas laut awan, cetakan risograph ungu + jingga; asap mengepul, awan mengalir. */
const V = '#3b2a7a', O = '#ff7a45', Y = '#ffcf5a', PP = '#fbf0dc';
const Loop: React.FC<{L: number; k: number; t: number; children: React.ReactNode}> = ({L, k, t, children}) => { const x = ((k * t) % 1) * L; return <>{Array.from({length: Math.ceil(W / L) + 2}, (_, i) => <g key={i} transform={`translate(${(i - 1) * L + x} 0)`}>{children}</g>)}</>; };
const cloud = (L: number, sd: number, a: number) => { const r = mulberry32(sd), n = Math.round(L / 120), p = Array.from({length: n}, () => a * (0.5 + r() * 0.6)); let d = 'M0 0'; for (let i = 0; i < n; i++) { const w = L / n, h = p[i]; d += `C${i * w - w * 0.1} ${-h * 1.25} ${(i + 1) * w + w * 0.1} ${-h * 1.25} ${(i + 1) * w} 0`; } return d + `V600H0Z`; };
const Cone: React.FC<{x: number; y: number; w: number; h: number; c: number; f: string; s: string; hl: string; sd: number}> = ({x, y, w, h, c, f, s, hl, sd}) => { const r = mulberry32(sd); const pro = (u: number) => u ** 1.75; const L = Array.from({length: 24}, (_, i) => { const u = i / 23; return [x - c - (w - c) * pro(u), y - h + h * u]; }), R = Array.from({length: 24}, (_, i) => { const u = i / 23; return [x + c + (w - c) * pro(u), y - h + h * u]; }); const rim = `Q${x - c * 0.5} ${y - h + 16} ${x - c * 0.1} ${y - h + 9}T${x + c} ${y - h}`; return <g>
  <path d={`M${L.slice().reverse().map((q) => q.join(' ')).join('L')}${rim}L${R.map((q) => q.join(' ')).join('L')}Z`} fill={f} />
  <path d={`M${x + c * 0.2} ${y - h + 8}L${x + c} ${y - h}L${R.map((q) => q.join(' ')).join('L')}L${x + w * 0.2} ${y}Q${x + c * 1.6} ${y - h * 0.5} ${x + c * 0.2} ${y - h + 8}Z`} fill={s} />
  {Array.from({length: 17}, (_, i) => { const u = -0.9 + i * 0.112, k = 0.5 + r() * 0.45, y1 = y - h + h * k; return <path key={i} d={`M${x + u * c * 0.9} ${y - h + 12}Q${x + u * (c + (w - c) * pro(k * 0.5)) * 0.8 + (r() - 0.5) * 20} ${y - h + h * k * 0.5} ${x + u * (c + (w - c) * pro(k))} ${y1}`} stroke={i % 3 ? s : hl} strokeWidth={4 + r() * 7} fill="none" strokeLinecap="round" opacity={u > 0.1 && i % 3 ? 0.4 : 0.85} />; })}</g>; };
export const M344VolcanoSea: React.FC = () => {
  const t = useT(), puff = (n: number, x0: number, y0: number, dx: number, dy: number, s0: number, s1: number, k: number) => Array.from({length: n}, (_, i) => { const u = (i / n + k * t) % 1, e = Math.min(1, u * 9) * Math.min(1, (1 - u) * 4); return {x: x0 + dx * u ** 1.4 + wave(u, 1, i * 0.23) * 16, y: y0 - dy * u ** 0.8, r: (s0 + (s1 - s0) * u) * e, u, i}; }).sort((a, b) => b.u - a.u);
  const P1 = puff(20, 1290, 300, 420, 250, 40, 118, 2), P2 = puff(12, 742, 566, -120, 230, 14, 46, 2);
  return (
    <AbsoluteFill style={{background: PP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="0.75"><stop offset="0" stopColor="#6a52b0" /><stop offset="0.4" stopColor="#e07aa0" /><stop offset="0.8" stopColor="#ffb65a" /></linearGradient>
          <pattern id="d1" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="6" cy="6" r="2.6" fill={V} /></pattern><pattern id="d2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx="5" cy="5" r="2.1" fill={O} /></pattern><pattern id="d3" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(10)"><circle cx="4.5" cy="4.5" r="1.4" fill={V} /></pattern>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="m1"><rect width={W} height={620} fill="url(#fd)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#s)" /><rect width={W} height={620} fill="url(#d1)" mask="url(#m1)" opacity={0.55} />
        <circle cx={400} cy={520} r={150} fill={Y} /><circle cx={407} cy={526} r={150} fill="url(#d2)" opacity={0.7} />
        {[190, 236, 290].map((R, i) => <circle key={R} cx={400} cy={520} r={R + wave(t, 1, -i * 0.15) * 9} fill="none" stroke={Y} strokeWidth={9 - i * 2.4} strokeDasharray={`${26 - i * 4} 16`} strokeDashoffset={0} opacity={0.8} />)}
        <path transform="translate(560 170) scale(0.62)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill={PP} />
        {Array.from({length: 24}, (_, i) => { const s = (4 + (i % 3) * 3) * (0.7 + 0.3 * wave(t, 1 + (i % 3), i * 0.3)); return <path key={i} transform={`translate(${(i * 331) % 1100} ${40 + ((i * 71) % 260)})`} d={`M0 ${-s * 2}L${s * 0.5} ${-s * 0.5}L${s * 2} 0L${s * 0.5} ${s * 0.5}L0 ${s * 2}L${-s * 0.5} ${s * 0.5}L${-s * 2} 0L${-s * 0.5} ${-s * 0.5}Z`} fill={PP} />; })}
        {/* asap utama */}
        {(() => { const q = P1.flatMap((p) => [{...p, x: p.x + p.r * 0.5 * Math.cos(p.i * 2.4), y: p.y + p.r * 0.45 * Math.sin(p.i * 2.4), r: p.r * 0.86}, {...p, x: p.x - p.r * 0.6 * Math.cos(p.i * 1.7), y: p.y - p.r * 0.5 * Math.sin(p.i * 1.7), r: p.r * 0.6}]); const mix = (u: number) => { const a = [255, 122, 69], b = [247, 214, 200], k = Math.min(1, u * 1.7); return `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * k)).join(',')})`; }; return <><g fill={V}>{q.map((p, n) => <circle key={n} cx={p.x + 13} cy={p.y + 16} r={p.r} />)}</g><g fill="#a0558f">{q.map((p, n) => <circle key={n} cx={p.x + 4} cy={p.y + 6} r={p.r} />)}</g>{q.map((p, n) => <circle key={n} cx={p.x - p.r * 0.1} cy={p.y - p.r * 0.13} r={p.r * 0.92} fill={mix(p.u)} />)}{q.map((p, n) => <circle key={n} cx={p.x - p.r * 0.1} cy={p.y - p.r * 0.13} r={p.r * 0.92} fill="url(#d3)" opacity={0.22} />)}{q.filter((_, n) => n % 3 === 0).map((p, n) => <path key={n} d={`M${p.x - p.r * 0.72} ${p.y - p.r * 0.3}A${p.r * 0.76} ${p.r * 0.76} 0 0 1 ${p.x - p.r * 0.05} ${p.y - p.r * 0.82}`} stroke={PP} strokeWidth={p.r * 0.1} fill="none" strokeLinecap="round" />)}</>; })()}
        <Cone x={1290} y={820} w={620} h={500} c={62} f="#7a56b8" s={V} hl={O} sd={4} /><path d="M1232 326Q1290 352 1350 324L1322 372L1304 352L1290 420L1272 356L1252 384Z" fill={O} /><path d="M1256 334Q1290 346 1326 332L1296 372Z" fill={Y} opacity={0.75 + 0.25 * wave(t, 3)} />
        <Loop L={1920} k={1} t={t}><g transform="translate(0 700)"><path d={cloud(1920, 3, 70)} transform="translate(0 -9)" fill={V} opacity={0.5} /><path d={cloud(1920, 3, 70)} fill="#f3b4a0" /></g></Loop>
        <Cone x={700} y={900} w={430} h={330} c={56} f="#a868b0" s="#5a3a96" hl={Y} sd={9} />{P2.map((p) => <g key={p.i}><circle cx={p.x + 5} cy={p.y + 6} r={p.r} fill={V} opacity={0.7} /><circle cx={p.x} cy={p.y} r={p.r} fill={PP} /></g>)}
        {[[800, 14, 80, 1, '#ffd0a8', 5], [872, 5, 76, 2, PP, 6]].map(([y, , a, k, f, sd], i) => <Loop key={i} L={i ? 1200 : 1560} k={k as number} t={t}><g transform={`translate(0 ${y})`}><path d={cloud(i ? 1200 : 1560, sd as number, a as number)} transform="translate(0 -9)" fill={V} opacity={0.55} /><path d={cloud(i ? 1200 : 1560, sd as number, a as number)} fill={f as string} /><path d={cloud(i ? 1200 : 1560, sd as number, a as number)} transform="translate(0 30)" fill="url(#d2)" opacity={0.42} /></g></Loop>)}
        {/* rabung depan dengan pain */}
        <path d="M-20 1010Q200 930 430 985T860 1010T1300 1000T1660 950T1940 985V1100H-20Z" fill={V} /><path d="M-20 1026Q200 946 430 1001T860 1026T1300 1016T1660 966T1940 1001" stroke={O} strokeWidth={6} fill="none" strokeDasharray="70 20 26 20" />
        {Array.from({length: 30}, (_, i) => { const x = i * 66 + ((i * 29) % 40), y = 1000 - 40 * Math.exp(-(((x - 200) / 190) ** 2)) - 42 * Math.exp(-(((x - 1660) / 200) ** 2)), h = 46 + ((i * 37) % 60); return <path key={i} d={`M${x - 15} ${y + 14}L${x - 7} ${y - h * 0.3}H${x - 11}L${x - 4} ${y - h * 0.62}H${x - 6}L${x + wave(t, 1, i * 0.1) * 3} ${y - h}L${x + 6} ${y - h * 0.62}H${x + 4}L${x + 11} ${y - h * 0.3}H${x + 7}L${x + 15} ${y + 14}Z`} fill={V} />; })}
        <rect width={W} height={H} fill="url(#d3)" opacity={0.08} />
      </svg>
    </AbsoluteFill>
  );
};
