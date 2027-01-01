import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Topografi timbul: kontur tekanan (marching squares) berputar di atas relief ladang; front bergerigi bergerak. */
const GX = 64, GY = 36, SX = 1500 / GX, SY = H / GY;
const PL = R(46, (i) => ({x: 60 + ((i * 167) % 1400), y: 50 + ((i * 251) % 980), a: (i * 37) % 180, w: 70 + (i % 4) * 26, h: 46 + (i % 3) * 20, c: ['#cfd99a', '#b9cc84', '#e6d79a', '#d3c07c', '#a9c08a'][i % 5]}));
export const G0649IsobarRelief: React.FC = () => {
  const t = useT();
  const A = TAU * t, L1 = [560 + 60 * Math.cos(A), 420 + 50 * Math.sin(A)], L2 = [1130 + 50 * Math.sin(A), 740 - 40 * Math.cos(A)];
  const f = (x: number, y: number) => { const d1 = Math.hypot(x - L1[0], (y - L1[1]) * 1.1), d2 = Math.hypot(x - L2[0], (y - L2[1]) * 1.1), a1 = Math.atan2(y - L1[1], x - L1[0]), a2 = Math.atan2(y - L2[1], x - L2[0]); return -7 * Math.exp(-d1 / 330) * (1 + 0.14 * Math.sin(2 * a1 - A)) + 6.5 * Math.exp(-d2 / 360) * (1 + 0.14 * Math.sin(2 * a2 + A)) + 0.9 * Math.sin(x / 330 + A) + 0.5 * Math.cos(y / 260); };
  const V = R(GY + 1, (j) => R(GX + 1, (i) => f(i * SX, j * SY)));
  const iso = (l: number) => { let d = ''; for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const a = V[j][i] - l, b = V[j][i + 1] - l, c = V[j + 1][i + 1] - l, e = V[j + 1][i] - l, p: number[][] = []; if (a * b < 0) p.push([i + a / (a - b), j]); if (b * c < 0) p.push([i + 1, j + b / (b - c)]); if (c * e < 0) p.push([i + 1 - c / (c - e), j + 1]); if (e * a < 0) p.push([i, j + 1 - e / (e - a)]); for (let k = 0; k + 1 < p.length; k += 2) d += `M${(p[k][0] * SX).toFixed(1)} ${(p[k][1] * SY).toFixed(1)}L${(p[k + 1][0] * SX).toFixed(1)} ${(p[k + 1][1] * SY).toFixed(1)}`; } return d; };
  const Fr = (k: number, cold: boolean) => { const p = (u: number) => { const a = k + u * 1.5 + 0.35 * Math.sin(A), q = 120 + u * 430; return [L1[0] + Math.cos(a) * q, L1[1] + Math.sin(a) * q * 0.9]; }, c = cold ? '#2f6fb5' : '#c9452f'; return <g><path d={pa(R(31, (i) => p(i / 30)), '')} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />{R(9, (i) => { const u = (i + 0.6) / 9.4, a = p(u), b = p(u + 0.02), g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <path key={i} d={cold ? 'M-17 0L0 -30L17 0Z' : 'M-17 0A17 19 0 0 1 17 0Z'} fill={c} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} />; })}</g>; };
  return (
    <Sv bg="#efe6cf">
      <defs><G id="pp" c={['#f7efda', '#e9dcbc']} /><G id="l1" r c={['#7fb3e0 .5', '#7fb3e0 0']} /><G id="l2" r c={['#f0a860 .5', '#f0a860 0']} /></defs>
      <rect width={W} height={H} fill="url(#pp)" /><clipPath id="m"><rect width={1500} height={H} /></clipPath><g clipPath="url(#m)">
        <rect width={1500} height={H} fill="#dfe3b4" />{PL.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><rect x={-p.w / 2 + 5} y={-p.h / 2 + 7} width={p.w} height={p.h} rx={5} fill="#7d7a4a" opacity={0.3} /><rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} rx={5} fill={p.c} /><path d={R(4, (k) => `M${-p.w / 2 + 6} ${-p.h / 2 + ((k + 1) * p.h) / 5}h${p.w - 12}`).join('')} stroke="#8f9455" strokeWidth={2.5} opacity={0.5} /></g>)}
        {/* relief gunung + sungai */}
        {R(7, (i) => { const s = 1 - i * 0.13, d = R(40, (k) => { const a = (k / 40) * TAU, q = s * (190 + 40 * Math.sin(3 * a + i * 0.2) + 20 * Math.sin(5 * a)); return `${k ? 'L' : 'M'}${(1120 + Math.cos(a) * q * 1.3).toFixed(0)} ${(230 + Math.sin(a) * q * 0.8 - i * 7).toFixed(0)}`; }).join('') + 'Z'; return <g key={i}><path d={d} fill="#5f5a3a" opacity={0.2} transform="translate(8 11)" /><path d={d} fill={['#c9cf9a', '#bcc08a', '#cdb98a', '#c9a878', '#bd946a', '#d9c9b0', '#f7f2e6'][i]} /></g>; })}
        <path d="M1010 330C900 420 960 520 820 600S640 700 560 840S380 960 330 1090" stroke="#5f7f94" strokeWidth={26} fill="none" opacity={0.35} transform="translate(5 7)" /><path d="M1010 330C900 420 960 520 820 600S640 700 560 840S380 960 330 1090" stroke="#7fb9d3" strokeWidth={22} fill="none" /><path d="M1010 330C900 420 960 520 820 600S640 700 560 840S380 960 330 1090" stroke="#eaf7fb" strokeWidth={5} strokeDasharray="40 50" strokeDashoffset={-t * 90 * 4} fill="none" strokeLinecap="round" />
        <rect width={1500} height={H} fill="#f7efda" opacity={0.28} /><circle cx={L1[0]} cy={L1[1]} r={330} fill="url(#l1)" /><circle cx={L2[0]} cy={L2[1]} r={340} fill="url(#l2)" />
        {R(13, (i) => { const l = -5 + i * 0.86, d = iso(l); return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#5b4a30" strokeWidth={6} opacity={0.18} transform="translate(5 7)" /><path d={d} stroke={l < -0.5 ? '#2c5f95' : l > 1.6 ? '#a8502c' : '#4a4436'} strokeWidth={i % 3 === 0 ? 6 : 3.4} /></g>; })}
        {Fr(0.2, true)}{Fr(2.6, false)}
        {[[...L1, 1, '#2c5f95'], [...L2, -1, '#a8502c']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={40} fill="#f7efda" stroke={c as string} strokeWidth={6} /><g transform={`rotate(${-360 * t * +s * 2})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d={+s > 0 ? 'M0 0Q4 -26 24 -20Q14 -12 0 0Z' : 'M0 0Q-4 -26 -24 -20Q-14 -12 0 0Z'} fill={c as string} transform={`rotate(${a})`} />)}<circle r={5} fill={c as string} /></g></g>)}</g>
      <path d="M1500 0V1080" stroke="#4a4436" strokeWidth={6} /><path d="M1514 0V1080" stroke="#4a4436" strokeWidth={2} />
      <g transform="translate(1710 900)">{R(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M0 ${i % 2 ? -52 : -96}L13 -13L0 0Z`} fill="#4a4436" /><path d={`M0 ${i % 2 ? -52 : -96}L-13 -13L0 0Z`} fill="#f7efda" stroke="#4a4436" strokeWidth={3} /></g>)}</g>
    </Sv>
  );
};
