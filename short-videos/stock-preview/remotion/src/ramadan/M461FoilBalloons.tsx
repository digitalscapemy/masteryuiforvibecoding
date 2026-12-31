import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Belon foil sabit dan bintang menggelembung, terapung pada reben dari kotak pemberat; belon lateks naik di belakang. */
const CRES = 'M70 -236A236 236 0 1 0 214 118A190 190 0 1 1 70 -236Z';
const starD = (R: number, r: number) => { const p = Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }); return p.map((v, i) => { const n = p[(i + 1) % 10], m = [(v[0] + n[0]) / 2, (v[1] + n[1]) / 2]; return `${i ? 'Q' : `M${(p[9][0] + v[0]) / 2} ${(p[9][1] + v[1]) / 2}Q`}${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }).join('') + 'Z'; };
const STAR = starD(172, 92);
type Pal = [string, string, string, string];
const ROSE: Pal = ['#7e3345', '#d77b86', '#f5b5b4', '#fff0ec'], GOLD: Pal = ['#87551f', '#d79f4c', '#f6d68c', '#fffbe6'], PEARL: Pal = ['#9a8397', '#dccbd8', '#f5ebf2', '#ffffff'];
const Foil: React.FC<{id: string; d: string; c: Pal; w: number; t: number; ph: number}> = ({id, d, c, w, t, ph}) => {
  const s = wave(t, 1, ph) * 26, r = mulberry32(id.length * 7 + Math.round(ph * 100));
  return (
    <g>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={c[2]} />
      <g clipPath={`url(#${id})`} fill="none" strokeLinejoin="round">
        {[1, 0.82, 0.64, 0.46, 0.3, 0.16].map((q, i) => <path key={i} d={d} stroke={i < 3 ? c[1] : c[0]} strokeWidth={w * q} opacity={[0.22, 0.24, 0.3, 0.22, 0.3, 0.55][i]} />)}
        <g transform={`translate(${-w * 0.12} ${-w * 0.16})`}><path d={d} stroke={c[3]} strokeWidth={w * 0.34} opacity={0} /></g>
        <g transform={`translate(${s - 40} -30)`}><ellipse cx={-70} cy={-96} rx={34} ry={120} transform="rotate(38)" fill={c[3]} opacity={0.5} /><ellipse cx={-120} cy={60} rx={18} ry={90} transform="rotate(16)" fill={c[3]} opacity={0.55} /><ellipse cx={120} cy={70} rx={16} ry={86} transform="rotate(-60 120 70)" fill={c[3]} opacity={0.35} /></g>
        {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, R0 = 60 + r() * 60; return <path key={i} d={`M${Math.cos(a) * 300} ${Math.sin(a) * 300}L${Math.cos(a + 0.05) * R0} ${Math.sin(a + 0.05) * R0}`} stroke={i % 2 ? c[3] : c[0]} strokeWidth={5} opacity={0.12} />; })}
      </g>
      <path d={d} fill="none" stroke={c[0]} strokeWidth={9} opacity={0.35} /><path d={d} fill="none" stroke={c[3]} strokeWidth={3} strokeDasharray="7 6" opacity={0.8} />
    </g>
  );
};
const LAT = (() => { const r = mulberry32(44); return Array.from({length: 9}, (_, i) => ({x: [150, 330, 520, 760, 1010, 1240, 1450, 1640, 1810][i], p: r(), s: 0.42 + r() * 0.5, c: ['#f3b3ae', '#f7d7c4', '#e9c1d3', '#f2cf9b'][Math.floor(r() * 4)], q: r()})); })();
const GX = 960, GY = 940;
const B = [
  {id: 'fa', x: 960, y: 372, s: 1.12, d: CRES, c: ROSE, w: 170, r: -14, ph: 0, k: [-4, 250]}, {id: 'fbb', x: 482, y: 330, s: 0.86, d: STAR, c: GOLD, w: 170, r: -12, ph: 0.3, k: [0, 128]},
  {id: 'fccc', x: 1452, y: 300, s: 0.95, d: STAR, c: PEARL, w: 170, r: 14, ph: 0.55, k: [0, 128]}, {id: 'fdddd', x: 1298, y: 640, s: 0.52, d: STAR, c: ROSE, w: 170, r: 20, ph: 0.8, k: [0, 128]}, {id: 'feeeee', x: 640, y: 660, s: 0.5, d: STAR, c: PEARL, w: 170, r: -18, ph: 0.15, k: [0, 128]},
];

export const M461FoilBalloons: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f9dcd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".38" r=".8"><stop offset="0" stopColor="#fff5f0" /><stop offset=".5" stopColor="#fbdcd5" /><stop offset="1" stopColor="#e9afa9" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c3bb" /><stop offset="1" stopColor="#fbe3dc" /></linearGradient>
          <radialGradient id="lt" cx=".34" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".3" stopColor="#fff" stopOpacity=".2" /><stop offset="1" stopColor="#7b2c3a" stopOpacity=".32" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8a3c44" stopOpacity=".42" /><stop offset="1" stopColor="#8a3c44" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 890Q960 850 1920 890V1080H0Z" fill="url(#fl)" />
        {LAT.map((b, i) => { const u = (t + b.p) % 1, y = 1260 - u * 1520, x = b.x + 26 * wave(t, 2, b.q); return <g key={i} transform={`translate(${x} ${y}) scale(${b.s}) rotate(${5 * wave(t, 2, b.q + 0.2)})`} opacity={0.62}><path d={`M0 118Q${20 * wave(t, 3, b.q)} 200 0 300`} stroke="#c98b85" strokeWidth={3} fill="none" /><path d="M0 108C-70 70 -92 10 -88 -28C-82 -86 -40 -112 0 -112C40 -112 82 -86 88 -28C92 10 70 70 0 108Z" fill={b.c} /><path d="M0 108C-70 70 -92 10 -88 -28C-82 -86 -40 -112 0 -112C40 -112 82 -86 88 -28C92 10 70 70 0 108Z" fill="url(#lt)" /><path d="M-10 118L0 104L10 118Z" fill={b.c} /></g>; })}
        <ellipse cx={GX} cy={GY + 78} rx={330} ry={34} fill="url(#sh)" />
        {B.map((b, i) => { const x = b.x + 16 * wave(t, 1, b.ph), y = b.y + 20 * wave(t, 2, b.ph + 0.1), a = ((b.r + 6 * wave(t, 1, b.ph + 0.2)) * Math.PI) / 180, kx = x + (b.k[0] * Math.cos(a) - b.k[1] * Math.sin(a)) * b.s, ky = y + (b.k[0] * Math.sin(a) + b.k[1] * Math.cos(a)) * b.s; return <g key={i} fill="none"><path d={`M${kx} ${ky}C${kx + 30 * wave(t, 2, b.ph)} ${ky + 150} ${GX + (x - GX) * 0.25 - 24 * wave(t, 2, b.ph)} ${GY - 160} ${GX} ${GY - 58}`} stroke="#c9736f" strokeWidth={4} /><path d={`M${kx} ${ky}C${kx + 30 * wave(t, 2, b.ph)} ${ky + 150} ${GX + (x - GX) * 0.25 - 24 * wave(t, 2, b.ph)} ${GY - 160} ${GX} ${GY - 58}`} stroke="#fff" strokeWidth={1.4} opacity={0.7} transform="translate(-1 0)" /></g>; })}
        {B.slice().reverse().map((b) => <g key={b.id} transform={`translate(${b.x + 16 * wave(t, 1, b.ph)} ${b.y + 20 * wave(t, 2, b.ph + 0.1)}) rotate(${b.r + 6 * wave(t, 1, b.ph + 0.2)}) scale(${b.s * (0.93 + 0.07 * wave(t, 1, b.ph + 0.45))} ${b.s})`}><Foil {...b} t={t} /><path transform={`translate(${b.k[0]} ${b.k[1]})`} d="M-11 16L-6 -22H6L11 16Z" fill={b.c[1]} /></g>)}
        <g transform={`translate(${GX} ${GY})`}><rect x={-74} y={-54} width={148} height={128} rx={8} fill="#c9646a" /><rect x={10} y={-54} width={64} height={128} fill="#8f3442" opacity={0.3} /><rect x={-14} y={-54} width={28} height={128} fill="#f6d68c" /><rect x={-84} y={-66} width={168} height={34} rx={7} fill="#dc7e80" /><rect x={-14} y={-66} width={28} height={34} fill="#fbe6ae" /><path d="M0 -66C-20 -112 -84 -110 -74 -78C-68 -60 -24 -62 0 -66C20 -112 84 -110 74 -78C68 -60 24 -62 0 -66Z" fill="#f3cf82" stroke="#b9803a" strokeWidth={3} /></g>
      </svg>
    </AbsoluteFill>
  );
};
