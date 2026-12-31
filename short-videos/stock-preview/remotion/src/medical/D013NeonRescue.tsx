import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Papan neon helikopter pada dinding bata: bilah menyala bergilir, cahaya jatuh pada bata. */
const BR = L(23 * 14, 6, (r, i) => { const j = Math.floor(i / 23), k = i % 23; return {x: k * 88 - (j % 2) * 44 - 20, y: j * 80 - 10, v: r()}; });
export const D013NeonRescue: React.FC = () => {
  const t = useT(), st = Math.floor(mod(t * 6 + 0.1) * 4) % 4, fl = 0.86 + 0.14 * wave(t, 6) * wave(t, 11), c = '#ff4fa3', y = '#3fe8ff', w = '#fff3d6';
  const Tb: React.FC<{d: string; k: string; o?: number; sw?: number}> = ({d, k, o = 1, sw = 13}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#08060f" strokeOpacity={0.5} strokeWidth={sw} transform="translate(10 16)" /><path d={d} stroke={mix('#3a2d47', k, 0.25 + 0.2 * o)} strokeWidth={sw} />{o > 0.05 && <g opacity={o}><path d={d} stroke={k} strokeOpacity={0.1} strokeWidth={sw * 6} /><path d={d} stroke={k} strokeOpacity={0.16} strokeWidth={sw * 3.6} /><path d={d} stroke={k} strokeOpacity={0.35} strokeWidth={sw * 2} /><path d={d} stroke={k} strokeWidth={sw} /><path d={d} stroke="#fff" strokeOpacity={0.9} strokeWidth={sw * 0.36} /></g>}</g>;
  const bl = [0, 1, 2, 3].map((i) => { const p = mod(t * 6 - i / 4 + 0.13); return Math.max(0.06, 1 - p * 1.4); });
  return (
    <Sv bg="#1a1226">
      <defs><R id="pk" s="0 #ff4fa3 .5, 1 #ff4fa3 0" /><R id="cy" s="0 #3fe8ff .5, 1 #3fe8ff 0" /><R id="v" r={0.75} s=".35 #07040d 0, 1 #07040d .9" /></defs>
      {BR.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={82} height={74} rx={4} fill={mix('#33203b', '#4b2c47', b.v)} /><path d={`M${b.x + 2} ${b.y + 3}h78`} stroke="#8a5a78" strokeOpacity={0.3} strokeWidth={3} /></g>)}
      <ellipse cx={690} cy={600} rx={780} ry={520} fill="url(#pk)" opacity={0.75 * fl} /><ellipse cx={700} cy={270} rx={860} ry={330} fill="url(#cy)" opacity={0.3 + 0.35 * bl[st]} />
      <g transform="translate(790 570)">
        <Tb k={c} o={fl} d="M-210 -40C-190 -140 -70 -170 90 -166C250 -160 370 -80 396 40C402 110 340 150 240 152H-60C-160 148 -220 60 -210 -40Z" />
        <Tb k={c} o={fl} d="M-206 -20L-560 -62L-610 -170H-550L-510 -92" /><Tb k={y} o={0.95} d="M190 -128C280 -104 334 -50 350 10H190Q176 10 176 -4V-114Q176 -130 190 -128Z" sw={11} />
        <Tb k={w} o={0.9 + 0.1 * wave(t, 5)} d={plus(20, 0, 84)} sw={11} /><Tb k={c} o={fl} d="M-90 -168L-60 -218H110L144 -166" sw={11} />
        <Tb k={y} o={0.95} d="M-80 154L-104 214M210 154L234 214M-190 216H290Q330 216 340 190" sw={11} /><Tb k={w} o={0.9} d="M30 -222V-262" sw={11} />
        <Tb k={y} o={Math.max(bl[0], bl[2])} d="M-560 -268H620" /><Tb k={y} o={bl[1]} d="M-400 -304L460 -232" sw={11} /><Tb k={y} o={bl[3]} d="M-400 -232L460 -304" sw={11} />
      </g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
