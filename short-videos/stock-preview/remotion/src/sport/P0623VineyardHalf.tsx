import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

type St = {x: number; y: number; a: number; l: number; c: string};
const r = mulberry32(91), S: St[] = [];
const col = (a: string[], v = 0.16) => mix(a[Math.floor(r() * a.length)], r() > 0.5 ? '#ffffff' : '#20301f', r() * v);
const roadX = (y: number) => 900 + 250 * Math.sin((y - 400) / 155) * clamp((y - 380) / 400 + 0.15), roadW = (y: number) => 10 + ((y - 470) / 610) * 150;
// bukit jauh: jahitan satin menegak
for (let x = 120; x < 1800; x += 9) for (const [b, am, f, c] of [[455, 60, 260, ['#9db7a2', '#8aa892']], [500, 46, 190, ['#6f9a78', '#7ea883']]] as const) { const top = b - am * (1 + Math.sin(x / f + b)); for (let y = top; y < (b === 455 ? 470 : 512); y += 22) S.push({x: x + r() * 3, y, a: 90 + (r() - 0.5) * 8, l: 24, c: col([...c])}); }
// barisan anggur
for (let k = 0; k < 12; k++) { const y0 = 524 + (k / 12) ** 1.45 * 530, h = 14 + k * 4.6; for (let x = 120; x < 1800; x += 7 + k * 0.75) { const rx = roadX(y0), w = roadW(y0) + 12; if (Math.abs(x - rx) < w) continue; const yy = y0 + 10 * Math.sin(x / 210 + k); S.push({x, y: yy, a: 62 + (r() - 0.5) * 50, l: h, c: col(k % 2 ? ['#5d8b3a', '#74a548', '#8dba55'] : ['#4b7a3a', '#659742', '#7fae4c'])}); if (r() > 0.84) S.push({x, y: yy + h * 0.15, a: r() * 180, l: 6 + k * 0.8, c: col(['#7b3f8f', '#5c2c78', '#9a5bab'])}); } for (let x = 120; x < 1800; x += 16 + k) { if (Math.abs(x - roadX(y0 + h)) < roadW(y0 + h) + 8) continue; S.push({x, y: y0 + h * 0.8 + 10 * Math.sin(x / 210 + k), a: 0, l: 12 + k, c: col(['#b98a58', '#a67747'])}); } }
const DST = S.map((s) => { const a = (s.a * Math.PI) / 180, c = Math.cos(a) * s.l * 0.5, d = Math.sin(a) * s.l * 0.5; return {d: `M${(s.x - c).toFixed(1)} ${(s.y - d).toFixed(1)}L${(s.x + c).toFixed(1)} ${(s.y + d).toFixed(1)}`, c: s.c}; });
const GROUP = (() => { const m: Record<string, string> = {}; DST.forEach((s) => { const q = '#' + s.c.slice(1).match(/../g)!.map((h) => (Math.round(parseInt(h, 16) / 20) * 20).toString(16).padStart(2, '0')).join(''); m[q] = (m[q] ?? '') + s.d; }); return Object.entries(m); })();
/** Ladang anggur sulaman; jahitan laluan berlari di jalan. */
export const P0623VineyardHalf: React.FC = () => {
  const t = useT(), ys = seq(40, (i) => lerp(500, 1040, i / 39));
  const hoop = `M960 0`;
  void hoop;
  return (
    <Sv bg="#efe6d2">
      <defs><pattern id="ln" width={8} height={8} patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#d9ccb0" strokeWidth={1.6} /><path d="M2 0V8M6 0V8" stroke="#fbf5e6" strokeWidth={1.6} opacity={0.8} /></pattern><clipPath id="c"><rect x={130} y={60} width={1660} height={980} rx={40} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#ln)" />
      <g clipPath="url(#c)">
        {/* matahari bulu jahitan */}
        {seq(84, (i) => { const a = (i / 84) * TAU, k = 1 + 0.07 * wave(t, 2, i * 0.25); return <path key={i} d={`M${470 + Math.cos(a) * 30} ${250 + Math.sin(a) * 30}L${470 + Math.cos(a) * 88 * (i % 2 ? 1 : k)} ${250 + Math.sin(a) * 88 * (i % 2 ? 1 : k)}`} stroke={i % 3 ? '#f2b33d' : '#ffd474'} strokeWidth={6.5} strokeLinecap="round" />; })}{seq(30, (i) => { const a = (i / 30) * TAU; return <path key={i} d={`M470 250L${470 + Math.cos(a) * 34} ${250 + Math.sin(a) * 34}`} stroke={i % 2 ? '#e8952f' : '#f2b33d'} strokeWidth={7} strokeLinecap="round" />; })}
        {[[820, 170, 0], [1560, 210, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${18 * wave(t, 1, p)} 0)`}>{seq(6, (k) => <path key={k} d={`M${x - [60, 90, 110, 110, 90, 50][k]} ${y + k * 9}h${[110, 170, 220, 230, 190, 110][k]}`} stroke={k % 2 ? '#fff' : '#dfe8ec'} strokeWidth={8} strokeLinecap="round" strokeDasharray="26 4" />)}</g>)}
        {GROUP.map(([c, d]) => <g key={c}><path d={d} stroke="#2a2418" strokeWidth={6} strokeLinecap="round" opacity={0.22} transform="translate(1.5 2.5)" /><path d={d} stroke={c} strokeWidth={5.4} strokeLinecap="round" /></g>)}
        {/* jalan satin */}
        {seq(66, (i) => { const y = 508 + i * 8.6, x = roadX(y), w = roadW(y); return <path key={i} d={`M${x - w} ${y}L${x + w} ${y + 3}`} stroke={i % 2 ? '#ead7ae' : '#dcc492'} strokeWidth={8.4} strokeLinecap="round" />; })}
        {[-0.72, 0, 0.72].map((o, k) => <path key={k} d={pl(ys.map((y) => [roadX(y) + o * roadW(y), y]), false)} stroke={k === 1 ? '#c93b4a' : '#8c5a3c'} strokeWidth={k === 1 ? 9 : 5} strokeDasharray="26 14" strokeDashoffset={(k === 1 ? -1 : 0) * 40 * 8 * t} strokeLinecap="round" fill="none" />)}
        {/* belon penanda */}
        {[[0.3, 1], [0.48, -1], [0.72, 1], [0.94, -1]].map(([u, d], i) => { const y = lerp(508, 1010, u), x = roadX(y) + d * (roadW(y) + 30 + u * 40), s = 0.35 + u * 0.75, b = 7 * s * wave(t, 2, i * 0.27), c = ['#c93b4a', '#3f7fa8', '#f2b33d', '#c93b4a'][i]; return <g key={i}><path d={`M${x} ${y}Q${x + 6} ${y - 80 * s} ${x + b} ${y - 150 * s}`} stroke="#5b4334" strokeWidth={4} strokeDasharray="12 5" fill="none" />{seq(15, (k) => { const q = (k - 7) / 7.6, h = 56 * s * Math.sqrt(1 - q * q); return <path key={k} d={`M${x + b + q * 46 * s} ${y - 200 * s - h}V${y - 200 * s + h}`} stroke={k > 3 && k < 6 ? mix(c, '#ffffff', 0.45) : k % 2 ? c : mix(c, '#000000', 0.12)} strokeWidth={6.6 * s + 1} strokeLinecap="round" />; })}</g>; })}
      </g>
      <rect x={130} y={60} width={1660} height={980} rx={40} fill="none" stroke="#8c3b46" strokeWidth={12} strokeDasharray="30 16" strokeDashoffset={-46 * 2 * t} strokeLinecap="round" /><rect x={104} y={34} width={1712} height={1032} rx={54} fill="none" stroke="#5d8b3a" strokeWidth={6} strokeDasharray="8 14" strokeLinecap="round" />
      {seq(3, (i) => { const x = 1180 + i * 74, y = 330 - i * 32 + 6 * wave(t, 2, i * 0.2); return <path key={i} d={`M${x - 24} ${y - 8}L${x} ${y + 6}L${x + 24} ${y - 10}`} stroke="#4a4f63" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />; })}
      {fr(0) ? null : null}
    </Sv>
  );
};
