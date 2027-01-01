import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gelas air diisi dengan hirisan limau: air menuang, limau berputar naik. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0844WaterGlassFill: React.FC = () => {
  const t = useT();
const q = md(t + 0.5), lv = ss(0.08, 0.5, q) * (1 - ss(0.86, 0.98, q)), pr = ss(0.04, 0.09, q) * (1 - ss(0.48, 0.52, q)), top = 840 - 470 * lv, lem = ss(0.52, 0.6, q) * (1 - ss(0.84, 0.9, q)), hw = (y: number) => 150 + (880 - y) * 0.085, wl = top + (pr > 0.5 ? 5 * wave(t, 12) : 2 * wave(t, 4));
const blob = (x: number, y: number, r: number, k: number) => 'M' + rep(18, (i) => { const a = i / 18 * TAU, m = r * (1 + 0.16 * Math.sin(a * 3 + k) + 0.09 * Math.sin(a * 5 + k * 2)); return `${(x + Math.cos(a) * m * 1.3).toFixed(0)} ${(y + Math.sin(a) * m).toFixed(0)}`; }).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#e8f1f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#ffffff #e8f1f4:0.6 #cfe2e8" cx={700} cy={450} r={1300} u /><LG id="w" s="#bfe9f2@0.75 #6fc3dc@0.75 #3f9fc4@0.85" a={90} /></defs><rect {...R(W, H)} fill="url(#b)" />
{rep(11, (i) => { const c = ['#a9dbe6', '#fbe58a', '#c9e6b0', '#ffd0b0'][i % 4], x = (i * 353) % 1900, y = (i * 211) % 900 + 50, r = 110 + (i * 47) % 130; return <g key={i} opacity={0.2 + 0.06 * wave(t, 1, i * 0.13)} transform={`translate(${14 * wave(t, 1, i * 0.2)} 0)`}><path d={blob(x, y, r, i)} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={40} /><path d={blob(x + 20, y + 10, r * 0.7, i + 2)} fill={c} /><path d={blob(x, y, r + 19, i)} fill="none" stroke={lit(c, -0.14)} strokeWidth={4} strokeLinejoin="round" opacity={0.5} /></g>; })}
<path d="M0 880C400 850 900 900 1920 866V1080H0Z" fill="#b5d3c6" opacity={0.6} /><path d="M0 930C500 900 1100 960 1920 920V1080H0Z" fill="#9cc4b4" opacity={0.5} /><ellipse cx={690} cy={908} rx={300} ry={32} fill="#5f97a8" opacity={0.35} /><ellipse cx={790} cy={914} rx={270 * (0.4 + 0.6 * lv)} ry={20} fill="#d9f6fa" opacity={0.8} />
{pr > 0.01 && <g opacity={pr}><path d={`M664 -20C${668 + 4 * wave(t, 9)} 200 ${656 + 5 * wave(t, 7)} ${wl - 200} 662 ${wl + 30}H704C${712 + 5 * wave(t, 8)} ${wl - 200} ${698 + 4 * wave(t, 10)} 200 708 -20Z`} fill="#8fd4e6" opacity={0.85} /><path d={`M676 -20V${wl}`} stroke="#fff" strokeWidth={8} opacity={0.85} /></g>}
<clipPath id="c"><path d={`M${700 - hw(330)} 330L${700 - 150} 880H850L${700 + hw(330)} 330Z`} /></clipPath>{lv > 0.005 && <g clipPath="url(#c)"><path d={`M480 ${wl}` + rep(24, (i) => `L${480 + i * 20} ${(wl + (pr > 0.5 ? 9 : 3) * Math.sin(TAU * (i / 7 - t * 8))).toFixed(1)}`).join('') + 'V890H480Z'} fill="url(#w)" /><path d={blob(640, 760, 90, 3)} fill="#3f9fc4" opacity={0.25} /><path d={blob(770, 690, 70, 5)} fill="#fff" opacity={0.2} />
{rep(20, (i) => { const k = md(t * (2 + (i % 2)) + i * 0.137), y = 870 - k * (870 - wl); return <circle key={i} cx={570 + (i * 71) % 260 + 9 * wave(t, 3, i * 0.2)} cy={y} r={4 + (i % 4) * 3} fill="#fff" opacity={0.65 * Math.sin(Math.PI * k)} />; })}<g transform={`translate(780 ${wl + 60 + 190 * (1 - lem) * -1}) rotate(${20 + 9 * wave(t, 2)})`} opacity={lem}><circle r={74} fill="#f2c62e" /><circle r={64} fill="#fff6c9" /><circle r={57} fill="#fbe05a" />{rep(8, (i) => <path key={i} d="M0 0V-58" transform={`rotate(${i * 45})`} stroke="#fff6c9" strokeWidth={6} />)}</g>
{[0, 1].map((i) => <g key={i} transform={`translate(${620 + i * 60} ${wl + 24 + i * 22 - 190 * (1 - lem)}) rotate(${-30 + i * 50 + 9 * wave(t, 2, i * 0.3)})`} opacity={lem}><path d="M-52 0C-20 -38 30 -34 54 0C30 34 -20 38 -52 0Z" fill={i ? '#5fb06a' : '#7cc47a'} /><path d="M-44 0H46M-16 0l12 -16M-16 0l12 16M12 0l11 -14M12 0l11 14" stroke="#3a8a4f" strokeWidth={4} fill="none" /></g>)}</g>}
<path d={`M${700 - hw(300) - 13} 300L${700 - 168} 872C${700 - 166} 912 ${700 + 166} 912 ${700 + 168} 872L${700 + hw(300) + 13} 300`} fill="#dff3f8" fillOpacity={0.25} stroke="#6fa9bd" strokeWidth={9} strokeLinejoin="round" /><ellipse cx={700} cy={300} rx={hw(300) + 13} ry={27} fill="#fff" fillOpacity={0.35} stroke="#6fa9bd" strokeWidth={8} /><path d="M540 380L566 800" stroke="#fff" strokeWidth={19} strokeLinecap="round" opacity={0.75} /><path d="M852 400L838 620" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} /><path d="M560 872C620 896 780 896 842 872" stroke="#6fa9bd" strokeWidth={7} fill="none" />
<g transform="translate(1060 850)"><path d={blob(0, 0, 96, 1)} fill="#f7cf3a" /><path d={blob(-16, -14, 62, 2)} fill="#ffe680" opacity={0.8} /><path d="M118 -20l30 -12l-14 32z" fill="#f2c62e" /><path d="M-20 -94C-30 -150 30 -180 80 -160C70 -110 30 -90 -20 -94Z" fill="#7cc47a" /></g><g transform="translate(1290 880)"><circle r={80} fill="#f2c62e" /><circle r={68} fill="#fff6c9" /><circle r={60} fill="#fbe05a" />{rep(9, (i) => <path key={i} d="M0 0V-60" transform={`rotate(${i * 40})`} stroke="#fff6c9" strokeWidth={6} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
