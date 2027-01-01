import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Driving range dua tingkat senja: bola melengkung dari petak ke cincin sasaran yang menyala bila terkena. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const SH = A(14, (i) => { const r = mulberry32(i + 50), b = i % 2, bay = Math.floor(r() * 5); return {p: i / 14, x0: 250 - bay * 46, y0: b ? 566 : 792, k: i % 4, h: 250 + r() * 210, c: ['#7dffb2', '#6be4ff', '#ffe36b', '#ff8ad0'][i % 4]}; });
const TG = [[900, 850, 78], [1230, 800, 62], [1510, 866, 70], [1700, 790, 50]];

export const P0018RangeDusk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2a1f5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#1d1650', '#553089', '#c2568f', '#ffac7a']} /><LG id="g" c={['#2c7a5e', '#12383f']} /><LG id="bl" x={1} y={0} c={['#221a4a', '#3a2c70']} /><RG id="fl" c={['#fff9d6ee', '#ffe9a055', '#ffe9a000']} /></defs><rect width={W} height={H} fill="url(#s)" />
        {A(40, (i) => { const h = 60 + ((i * 53) % 130); return <g key={i}><rect x={i * 50 - 10} y={742 - h} width={46} height={h} fill={i % 2 ? '#4a2f78' : '#5a3a86'} />{A(5, (j) => <rect key={j} x={i * 50 - 2 + (j % 2) * 18} y={752 - h + j * 18} width={8} height={8} fill="#ffd58a" opacity={((i * 7 + j * 3) % 5) < 2 ? 0.55 + 0.35 * wave(t, 1, i * 0.13) : 0.08} />)}</g>; })}
        <g stroke="#c8b8f2" strokeWidth={1.3} opacity={0.3}>{A(33, (i) => <path key={i} d={`M${560 + i * 43} ${250 + 20 * Math.sin((i / 32) * Math.PI)}V742`} />)}{A(13, (i) => <path key={i} d={`M560 ${742 - i * 40}H1936`} />)}</g>{[560, 1020, 1480, 1910].map((x) => <rect key={x} x={x - 6} y={236} width={12} height={520} fill="#1d1650" />)}
        <path d="M0 740H1920V1080H0Z" fill="url(#g)" />{A(6, (i) => <path key={i} d={`M${560 + i * i * 16} ${760 + i * i * 9}H${W}`} stroke="#7dffb2" strokeWidth={2 + i * 0.5} opacity={0.22} strokeDasharray="36 18" />)}
        {TG.map(([x, y, r], k) => { const hit = Math.max(...SH.filter((q) => q.k === k).map((q) => pulse(t, fr(q.p + 0.25), 0.03))), c = ['#7dffb2', '#6be4ff', '#ffe36b', '#ff8ad0'][k]; return <g key={k}><ellipse cx={x} cy={y} rx={r * 1.9} ry={r * 0.62} fill={c} opacity={0.12 + 0.3 * hit} />{[1, 0.66, 0.34].map((m, j) => <ellipse key={j} cx={x} cy={y} rx={r * 1.5 * m} ry={r * 0.44 * m} fill="none" stroke={c} strokeWidth={7 - j + 6 * hit} opacity={0.8} />)}<path d={`M${x} ${y}V${y - r * 1.9}`} stroke="#fff" strokeWidth={5} /><path d={flagD(r * 0.85, r * 0.5, t, 2, 6)} transform={`translate(${x + 2} ${y - r * 1.9})`} fill={c} /><ellipse cx={x} cy={y} rx={r * (1.5 + (1 - hit) * 1.2)} ry={r * (0.44 + (1 - hit) * 0.35)} fill="none" stroke={c} strokeWidth={5} opacity={hit} /></g>; })}
        {SH.map((q, i) => { const u = fr(t - q.p) / 0.25; if (u > 1.35) return null; const [x1, y1] = TG[q.k], f = (v: number) => [lp(q.x0, x1, v), lp(q.y0, y1, v) - 4 * q.h * v * (1 - v)], e = cl(u), s = Math.max(0, u - 0.35), d = 'M' + A(18, (j) => f(lp(Math.min(s, 1), e, j / 17)).map((v) => v.toFixed(1)).join(' ')).join('L'), [x, y] = f(e); return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={q.c} strokeWidth={15} opacity={0.18} /><path d={d} stroke={q.c} strokeWidth={5} opacity={0.9} />{u < 1 && <circle cx={x} cy={y} r={12 - 4 * e} fill="#fff" />}</g>; })}
        <path d="M-10 400H330L372 440H-10Z" fill="#140f3a" /><path d="M-10 440H360V456H-10Z" fill="#6c55b8" /><path d="M-10 456H300V850H-10Z" fill="url(#bl)" /><path d="M-10 640H352V668H-10Z" fill="#6c55b8" /><path d="M-10 866H352V900H-10Z" fill="#6c55b8" /><path d="M-10 900H352V1080H-10Z" fill="#1a1444" />
        {A(5, (i) => [466, 690].map((y, j) => <g key={`${i}-${j}`}><rect x={12 + i * 66} y={y} width={54} height={170} fill={j === i % 2 ? '#ffcf8a' : '#ffb56b'} opacity={0.5 + 0.1 * wave(t, 1, i * 0.2)} /><circle cx={39 + i * 66} cy={y + 16} r={9} fill="#fff6d0" /><path d={`M${8 + i * 66} ${y}V${y + 176}`} stroke="#140f3a" strokeWidth={9} /><path d={`M${22 + i * 66} ${y + 168}h34`} stroke="#2fd08a" strokeWidth={9} /><path d={`M${30 + i * 66} ${y + 162}l10 -62`} stroke="#140f3a" strokeWidth={5} /></g>))}<path d="M344 456V1080" stroke="#140f3a" strokeWidth={14} />
        {[[440, 300], [1260, 220]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}V${i ? 742 : 1000}`} stroke="#140f3a" strokeWidth={12} /><circle cx={x} cy={y} r={170} fill="url(#fl)" opacity={0.75 + 0.1 * wave(t, 3, i * 0.4)} />{[-34, 0, 34].map((d) => <rect key={d} x={x + d - 13} y={y - 14} width={26} height={28} rx={5} fill="#fffbe2" />)}</g>)}
        <path d={blades(5, 170, 350, 1930, 1090, 76, t, 8, 4)} fill="#0c2a33" />
      </svg>
    </AbsoluteFill>
  );
};
