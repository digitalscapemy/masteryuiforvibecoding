import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: cakerawala bandar dibina daripada radas kaca; lampu tingkap, buih naik, pantulan air. */
const r = mulberry32(394), G = 830;
type B = {x: number; k: number; w: number; h: number; c: number; p: number; l: number};
const MK = (n: number, x0: number, dx: number, s: number) => Array.from({length: n}, (_, i) => ({x: x0 + i * dx + (r() - 0.5) * 24, k: Math.floor(r() * 5), w: (92 + r() * 40) * s, h: (270 + r() * 280) * s, c: Math.floor(r() * 4), p: r(), l: 0.3 + r() * 0.4}));
const FAR: B[] = MK(14, 40, 142, 0.72), NR: B[] = MK(12, 90, 160, 1).map((b, i) => ({...b, k: [0, 2, 1, 3, 0, 4, 1, 2, 0, 3, 4, 1][i], h: b.h * [0.8, 0.62, 1, 0.9, 1.12, 0.85, 0.95, 0.68, 1.2, 0.95, 0.8, 0.9][i]}));
const CL = [['#ff9a4d', '#ffd08a'], ['#e8518a', '#ffa3bf'], ['#7a4fd0', '#c0a0ff'], ['#2fb0b8', '#a0ecea']];
const shp = (b: B) => { const w = b.w / 2, h = b.h; return [
  `M${-w * 0.62} 0V${-h + w * 0.2}H${-w * 0.78}V${-h}H${w * 0.78}V${-h + w * 0.2}H${w * 0.62}V0Z`, // tabung ukur
  `M${-w} 0V-16L${-w * 0.3} ${-h * 0.62}V${-h}H${w * 0.3}V${-h * 0.62}L${w} -16V0Z`, // kon
  `M${-w * 0.7} 0Q${-w * 1.3} ${-h * 0.2} ${-w * 0.9} ${-h * 0.44}Q${-w * 0.66} ${-h * 0.58} ${-w * 0.26} ${-h * 0.62}V${-h}H${w * 0.26}V${-h * 0.62}Q${w * 0.66} ${-h * 0.58} ${w * 0.9} ${-h * 0.44}Q${w * 1.3} ${-h * 0.2} ${w * 0.7} 0Z`, // bulat
  `M${-w * 0.9} 0V${-h * 0.94}L${-w * 1.02} ${-h}H${w * 0.9}V0Z`, // bikar
  `M${-w * 0.42} 0V${-h + w * 0.42}A${w * 0.42} ${w * 0.42} 0 0 1 ${w * 0.42} ${-h + w * 0.42}V0Z`][b.k]; }; // tabung uji terbalik

export const D394GlassCity: React.FC = () => {
  const t = useT();
  const bld = (b: B, i: number, far: boolean) => { const c = CL[b.c], id = `${far ? 'f' : 'n'}${i}`, lh = b.h * b.l, iw = b.w * (b.k === 0 ? 0.62 : b.k === 4 ? 0.42 : b.k === 3 ? 0.9 : 0.6), nx = Math.max(2, Math.floor(iw / 26)), ny = Math.floor((b.h * (b.k === 1 || b.k === 2 ? 0.5 : 0.86)) / 34); return (
    <g key={id} transform={`translate(${b.x} ${G})`}><clipPath id={id}><path d={shp(b)} /></clipPath><path d={shp(b)} fill={far ? '#8a5aa8' : '#2c1a5e'} opacity={far ? 0.5 : 0.62} />
      <g clipPath={`url(#${id})`}><path d={`M${-b.w} ${-lh + 6 * wave(t, 2, b.p)}Q${-b.w * 0.4} ${-lh - 7 * wave(t, 2, b.p + 0.2)} 0 ${-lh + 5 * wave(t, 2, b.p + 0.4)}T${b.w} ${-lh - 6 * wave(t, 2, b.p)}V10H${-b.w}Z`} fill={c[0]} opacity={far ? 0.45 : 0.92} /><path d={`M${b.w * 0.12} ${-b.h}H${b.w}V0H${b.w * 0.12}Z`} fill="#1a0c40" opacity={0.2} />
        {Array.from({length: nx * ny}, (_, k) => { const x = (k % nx - (nx - 1) / 2) * 25, y = -24 - Math.floor(k / nx) * 34, on = Math.sin(k * 12.9 + i * 7.1) + 0.55 * wave(t, 1, (k * 0.37 + b.p) % 1) > -0.15; return <rect key={k} x={x - 7} y={y - 9} width={14} height={18} rx={2} fill={on ? '#ffe9a8' : '#3a2470'} opacity={far ? 0.45 : on ? 0.95 : 0.4} />; })}
        {!far && [0, 1, 2, 3].map((k) => { const q = (t * (1 + (k % 2)) + k / 4 + b.p) % 1; return <circle key={k} cx={(k - 1.5) * iw * 0.22 + 4 * wave(t, 3, k * 0.2)} cy={-q * lh} r={(4 + k * 1.5) * Math.sin(Math.PI * q)} fill={c[1]} />; })}</g>
      <path d={shp(b)} fill="none" stroke={far ? '#ffc7b0' : '#fff'} strokeWidth={far ? 3 : 5.5} strokeLinejoin="round" opacity={far ? 0.45 : 0.9} />{!far && <path d={`M${-iw * 0.36} ${-b.h * (b.k === 1 || b.k === 2 ? 0.46 : 0.86)}V-26`} stroke="#fff" strokeWidth={6} opacity={0.45} strokeLinecap="round" />}
      {!far && (b.k === 1 || b.k === 2) && [0, 1, 2].map((k) => { const q = (t * 2 + k / 3 + b.p) % 1; return <circle key={k} cx={20 * q * Math.sin(k + 1)} cy={-b.h - 8 - 90 * q} r={9 + 14 * q} fill="#fff" opacity={0.32 * Math.sin(Math.PI * q)} />; })}{!far && b.k === 0 && Array.from({length: 7}, (_, k) => <path key={k} d={`M${b.w * 0.31} ${-b.h * 0.14 - k * b.h * 0.1}h${k % 2 ? -14 : -24}`} stroke="#fff" strokeWidth={4} opacity={0.8} />)}</g>); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1a78" /><stop offset="0.45" stopColor="#c2467f" /><stop offset="0.78" stopColor="#ff9f5a" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0637a" /><stop offset="1" stopColor="#2c1460" /></linearGradient><clipPath id="wt"><rect y={G} width={W} height={H - G} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 46}, (_, i) => <circle key={i} cx={(i * 419) % 1920} cy={(i * 97) % 380} r={1.5 + (i % 3)} fill="#ffe9c9" opacity={0.4 + 0.4 * wave(t, 2, i * 0.17)} />)}
      <circle cx={960} cy={690} r={250} fill="#ffd27a" />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={680} y={590 + k * 52} width={560} height={7 + k * 5} fill="#f58a5c" />)}
      {[[360, 250, 1], [1330, 190, 1.2], [1720, 320, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 44 * wave(t, 1, i * 0.33)} ${y}) scale(${s})`} fill="#ff9fa0" opacity={0.55}><rect x={-150} y={0} width={300} height={22} rx={11} /><rect x={-90} y={-26} width={190} height={24} rx={12} /><rect x={-40} y={26} width={220} height={18} rx={9} /></g>)}
      {FAR.map((b, i) => bld(b, i, true))}{NR.map((b, i) => bld(b, i, false))}
      <rect y={G} width={W} height={H - G} fill="url(#w)" /><g clipPath="url(#wt)">{NR.map((b, i) => <g key={i} transform={`translate(${b.x} ${G}) scale(1 -0.5)`} opacity={0.3}><path d={shp(b)} fill={CL[b.c][0]} /></g>)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M-160 ${G + 18 + i * 23}${'q40 -9 80 0t80 0'.repeat(14)}`} transform={`translate(${(t * (1 + (i % 2)) * 160) % 160} 0)`} stroke={i % 2 ? '#ffd9b0' : '#ff9fb0'} strokeWidth={5} fill="none" opacity={0.4} />)}</g><path d={`M0 ${G}H${W}`} stroke="#fff" strokeWidth={7} opacity={0.85} />
    </svg>
  );
};
void TAU;
