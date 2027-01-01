import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pas berayun seperti bandul; permukaan hologram bertukar warna ikut sudut ayunan, kilau menyapu kad. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};

export const P0152LanyardPass: React.FC = () => {
  const t = useT();
  const a = 7 * wave(t, 2), tw = 0.9 + 0.1 * Math.cos(TAU * 2 * t + 1), h = t * 720, sw = fr(t * 2 + 0.2) * 1500 - 420;
  return (
    <AbsoluteFill style={{background: '#dfeee6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.85} c={['#ffffff', '#dcefe5', '#9fc9b5']} /><LG id="l" x={1} y={0} c={['#0f5a40', '#2f9a70', '#14704f']} /><LG id="c" c={['#ffffff', '#f2f6f6', '#d3dedd']} /><LG id="hd" c={['#1f8a62', '#0f5a40']} /><linearGradient id="ho" x1="0" y1="0" x2="1" y2="1">{A(7, (i) => <stop key={i} offset={i / 6} stopColor={`hsl(${h + i * 60} 78% 76%)`} />)}</linearGradient><LG id="m" x={1} y={0} c={['#7f8f94', '#ffffff', '#a9b8bc', '#6b7a7f']} /><LG id="sh" x={1} y={0} c={['#ffffff00', '#ffffffcc', '#ffffff00']} /><clipPath id="k"><rect x={-235} y={300} width={470} height={640} rx={34} /></clipPath><clipPath id="hc"><circle cx={0} cy={574} r={142} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />{A(7, (i) => <circle key={i} cx={960} cy={560} r={250 + i * 130 + 12 * wave(t, 1, i * 0.1)} fill="none" stroke="#fff" strokeWidth={26} opacity={0.34 - i * 0.04} />)}
        <g transform={`translate(${1000 - a * 9} 50) rotate(${a * 1.02} 0 -500) scale(${tw} 1)`}><rect x={-225} y={310} width={470} height={640} rx={34} fill="#2f5f4c" opacity={0.16} /></g>
        <g transform={`translate(960 20) rotate(${a} 0 -500) scale(${tw} 1)`}><path d="M-150 -160L-22 210H22L-90 -160Z" fill="#0f5a40" /><path d="M150 -160L22 210H-22L90 -160Z" fill="url(#l)" />{A(6, (i) => <g key={i} transform={`translate(${112 - i * 16} ${-90 + i * 46}) rotate(19)`}><path d="M-3 12V-14L12 -8L-3 -2" stroke="#d7f5e6" strokeWidth={4} fill="none" /></g>)}<path d="M-26 200H26V244H-26Z" fill="url(#m)" /><path d="M0 244V268" stroke="#7f8f94" strokeWidth={14} /><path d="M-16 262Q-26 320 0 326Q26 320 16 262" stroke="#9fb0b5" strokeWidth={11} fill="none" />
          <rect x={-235} y={300} width={470} height={640} rx={34} fill="url(#c)" /><g clipPath="url(#k)"><path d="M-235 300H235V412H-235Z" fill="url(#hd)" /><path d="M-235 412H235V422H-235Z" fill="url(#ho)" /><circle cx={0} cy={574} r={142} fill="url(#ho)" /><g clipPath="url(#hc)">{A(12, (i) => <path key={i} d={`M${-320 + i * 50 + 50 * fr(t * 4)} 730L${-120 + i * 50 + 50 * fr(t * 4)} 420`} stroke="#fff" strokeWidth={9} opacity={0.35} />)}<path d={dimples(142, 0.3 + 0.2 * wave(t, 1), 0.2, 150)} transform="translate(0 574)" fill="#fff" opacity={0.55} /></g><circle cx={0} cy={574} r={142} fill="none" stroke="#fff" strokeWidth={9} /><path d="M-8 660V490H6V660Z" fill="#0f5a40" /><path d="M6 490L84 520L6 552Z" fill="#0f5a40" /><ellipse cx={0} cy={662} rx={54} ry={9} fill="#0f5a40" /><rect x={-170} y={758} width={340} height={72} rx={12} fill="#fff" stroke="#c3d3ce" strokeWidth={4} /><path d="M-235 866H235V940H-235Z" fill="url(#ho)" opacity={0.9} />{A(15, (i) => <path key={i} d={`M${-150 + i * 21} 884v38`} stroke="#0f5a40" strokeWidth={4 + (i * 7) % 9} />)}<path d={`M${sw - 200} 300h130l-190 640h-130Z`} fill="url(#sh)" opacity={0.7} /></g><rect x={-44} y={322} width={88} height={18} rx={9} fill="#dfeee6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
