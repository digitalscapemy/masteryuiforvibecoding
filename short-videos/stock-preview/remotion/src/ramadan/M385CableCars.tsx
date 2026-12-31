import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kereta kabel merentas lembah kota berkabus waktu fajar: lapisan bukit berumah, dua arah kabin, kabus mengalir. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(385);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const NEAR = [22, 66, 78], FARC = [178, 208, 205], WARM = [250, 206, 170];
type HL = {y: (x: number) => number; k: number; hs: {x: number; w: number; h: number; k: number; p: number}[]};
const LAY: HL[] = N(5, (q) => { const a = r() * 6, b = r() * 6, base = [420, 500, 600, 730, 890][q], am = [70, 90, 110, 120, 90][q], fr = [520, 430, 460, 400, 520][q]; const y = (x: number) => base + Math.sin(x / fr + a) * am * 0.6 + Math.sin(x / (fr * 0.43) + b) * am * 0.32 - (q % 2 ? (x / W) * 60 : (1 - x / W) * 60); const s = [0.34, 0.5, 0.74, 1.05, 1.5][q]; return {y, k: q / 4, hs: N([64, 58, 46, 34, 20][q] * (q > 0 && q < 4 ? 2 : 1), () => ({x: r() * (W + 100) - 50, w: (34 + r() * 34) * s, h: (34 + r() * 50) * s, k: r(), p: r()}))}; });
const path = (l: HL) => 'M-20 1100' + N(50, (i) => `L${i * 40 - 20} ${l.y(i * 40 - 20).toFixed(1)}`).join('') + 'V1100Z';
const FOG = N(5, (q) => N(9, () => ({x: r(), y: r(), s: 0.7 + r() * 0.9})));
const cable = (x: number, ya: number, yb: number, sag: number) => { const u = x / W; return ya + (yb - ya) * u + Math.sin(u * Math.PI) * sag; };
const Cabin: React.FC<{c: string; c2: string; s: number; sw: number; t: number}> = ({c, c2, s, sw, t}) => <g transform={`scale(${s})`}><rect x={-34} y={-12} width={68} height={13} rx={6} fill="#1c3f4c" /><circle cx={-20} cy={-3} r={8} fill="#e9f0ea" /><circle cx={20} cy={-3} r={8} fill="#e9f0ea" /><g transform={`rotate(${sw})`}><path d="M0 0V44M-34 74L-16 44H16L34 74" stroke="#1c3f4c" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d="M-72 96Q-72 72 -48 72H48Q72 72 72 96L66 178Q64 194 46 194H-46Q-64 194 -66 178Z" fill={c} /><path d="M22 72H48Q72 72 72 96L66 178Q64 194 46 194H14Z" fill={c2} /><path d="M-62 98Q-62 84 -48 84H-6V140H-59ZM6 84H48Q62 84 62 98L59 140H6Z" fill="#ffdf9c" /><path d="M-62 98Q-62 84 -48 84H-30L-46 140H-59Z" fill="#fff6dc" /><path d="M-70 146H70" stroke="#fff6e4" strokeWidth={6} /><g transform="translate(0 168) scale(0.15) rotate(-20)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff6e4" /></g>{N(7, (i) => <circle key={i} cx={-60 + i * 20} cy={78 + Math.abs(i - 3) * -1.2} r={4.5} fill={i % 2 ? '#fff6dc' : '#ffb26a'} opacity={0.6 + 0.4 * wave(t, 4, i / 4)} />)}</g></g>;

export const M385CableCars: React.FC = () => {
  const t = useT();
  const line = (ya: number, yb: number, sag: number, n: number, k: number, dir: number, s: number, cols: string[][], o = 1) => { const P = (W + 400) / n; return <g opacity={o}><path d={'M' + N(33, (i) => `${i * 60} ${cable(i * 60, ya, yb, sag).toFixed(1)}`).join('L')} stroke="#1c3f4c" strokeWidth={4 * s + 1} fill="none" /><path d={'M' + N(33, (i) => `${i * 60} ${(cable(i * 60, ya, yb, sag) - 26 * s).toFixed(1)}`).join('L')} stroke="#1c3f4c" strokeWidth={2 * s + 0.6} fill="none" opacity={0.6} />{N(n, (i) => { const u = ((i + (dir > 0 ? t : -t) * k) / n + 2) % 1, x = -200 + u * (W + 400); return <g key={i} transform={`translate(${x} ${cable(Math.max(-200, x), ya, yb, sag)})`}><Cabin c={cols[(i % cols.length)][0]} c2={cols[i % cols.length][1]} s={s} sw={wave(t, 3, (i % 2) * 0.3) * 2.6 - dir * 2} t={t} /></g>; })}{P < 0 && null}</g>; };
  return (
    <AbsoluteFill style={{background: '#f7d9bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa3b0" /><stop offset="0.35" stopColor="#b9d3c8" /><stop offset="0.6" stopColor="#ffdcb4" /><stop offset="1" stopColor="#ffc79a" /></linearGradient><radialGradient id="f"><stop offset="0" stopColor="#fff1de" stopOpacity="0.85" /><stop offset="0.6" stopColor="#fbe6d2" stopOpacity="0.4" /><stop offset="1" stopColor="#fbe6d2" stopOpacity="0" /></radialGradient><radialGradient id="su"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe3b8" stopOpacity="0" /></radialGradient>{LAY.map((l, q) => <linearGradient key={q} id={`h${q}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(FARC, NEAR, l.k)} /><stop offset="1" stopColor={mix(FARC, WARM, 0.75 - l.k * 0.6)} /></linearGradient>)}</defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={620} cy={420} r={620} fill="url(#su)" opacity={0.8} />
        <path transform="translate(360 180) rotate(-24) scale(0.62)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fffaf0" />{N(12, (i) => <circle key={i} cx={(i * 277 + 90) % W} cy={(i * 47) % 200 + 20} r={2 + (i % 2)} fill="#fffaf0" opacity={0.35 + 0.35 * wave(t, 2, i * 0.3)} />)}
        {LAY.map((l, q) => (
          <g key={q}>
            <path d={path(l)} fill={`url(#h${q})`} />
            {l.hs.map((h, i) => { const y = l.y(h.x) + (i % 2 && q > 0 && q < 4 ? h.h * 0.9 + 20 * q : h.h * 0.25), base = mix(FARC, NEAR, l.k * 0.82), lite = mix([240, 236, 220], NEAR, 0.18 + l.k * 0.28); return <g key={i}><rect x={h.x} y={y - h.h} width={h.w} height={h.h + 6} fill={h.k > 0.45 ? lite : base} opacity={0.92} /><rect x={h.x + h.w * 0.66} y={y - h.h} width={h.w * 0.34} height={h.h + 6} fill={mix(FARC, NEAR, Math.min(1, l.k * 0.9 + 0.2))} opacity={0.4} /><path d={`M${h.x - 3} ${y - h.h}L${h.x + h.w * 0.5} ${y - h.h - h.w * 0.32}L${h.x + h.w + 3} ${y - h.h}Z`} fill={mix([214, 128, 96], NEAR, h.k * 0.4)} opacity={0.55 + l.k * 0.4} />{N(2, (w) => <rect key={w} x={h.x + h.w * (0.16 + w * 0.32)} y={y - h.h * 0.78} width={h.w * 0.17} height={h.h * 0.26} fill="#ffd98c" opacity={h.p > 0.4 ? 0.55 + 0.45 * wave(t, 1, h.p * 3 + w * 0.3) : 0.12} />)}</g>; })}
            {q === 2 && <g transform={`translate(1430 ${l.y(1430) + 24})`} fill={mix(FARC, NEAR, 0.62)}><path d="M-130 20V-60H-104C-108 -124 -34 -140 0 -196C34 -140 108 -124 104 -60H130V20Z" /><path d="M-3 -196h6v-26h-6z" /><path transform="translate(0 -234) scale(0.14) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#fff0c8" />{[-168, 168].map((x) => <path key={x} d={`M${x - 11} 20V-190h-7v-12h9L${x} -266L${x + 9} -202h9v12h-7V20Z`} />)}{N(6, (i) => <path key={i} d={`M${-94 + i * 34} 0v-28a9 11 0 0 1 18 0v28z`} fill="#ffd98c" opacity={0.9} />)}</g>}
            {q === 1 && line(236, 330, 130, 6, 2, 1, 0.36, [['#c98f86', '#a8706a'], ['#7fa9a4', '#628d88']], 0.75)}
            {q === 3 && line(150, 330, 190, 6, 2, -1, 0.82, [['#d9694f', '#b34d38'], ['#2f8a84', '#216a66']])}
            {/* kabus mengalir antara lapisan */}
            {FOG[q].map((f, i) => { const u = (f.x + t * (q % 2 ? 1 : -1) + 2) % 1, x = -700 + u * (W + 1400); return <ellipse key={i} cx={x} cy={l.y(960) + 110 + f.y * 90 + q * 14} rx={520 * f.s} ry={(46 + q * 13) * f.s} fill="url(#f)" opacity={0.8 * Math.min(1, Math.sin(u * Math.PI) * 3)} />; })}
          </g>
        ))}
        {/* menara tiang dekat + talian hadapan */}
        <g fill="#14343f"><path d="M1690 1090L1722 300H1762L1794 1090H1760L1742 420L1724 1090Z" /><path d="M1640 296H1844V318H1640Z" /><path d={N(7, (i) => `M${1716 - i * 4} ${430 + i * 90}L${1770 + i * 4} ${480 + i * 90}`).join('')} stroke="#14343f" strokeWidth={9} /></g>
        {line(120, 330, 250, 4, 2, 1, 1.35, [['#e8a23d', '#bf7d26'], ['#1f7f86', '#155f66']])}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
