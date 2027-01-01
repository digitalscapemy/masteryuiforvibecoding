import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Minimal langit: helang pandangan bawah, kepala kekal di satu titik, sayap menggeletar, ekor kipas membetulkan. */
export const G0774KestrelHover: React.FC = () => {
  const t = useT();
  const f = wave(t, 20), gl = ss(0.42, 0.5, fr(t)) * (1 - ss(0.6, 0.68, fr(t))), a = f * (1 - gl), bx = 6 * wave(t, 2), by = 5 * wave(t, 3), tf = 1 + 0.16 * wave(t, 2, 0.2);
  const Wing = ({s}: {s: number}) => { const e = a * 30, FT = R(10, (i) => i); return <g transform={`scale(${s} 1)`}><g transform={`rotate(${-9 - a * 11})`}>
    {FT.map((i) => { const u = i / 9, x = 250 - 34 * i * 0.5, ang = mix(-30, 72, u) - a * 8, L = mix(330, 180, u ** 0.8); return <g key={i} transform={`translate(${x} ${-54 + i * 5 - e * 0.5}) rotate(${ang + 20 - a * 6 * (1 - u)})`}><path d={`M0 -12C${L * 0.5} -24 ${L * 0.9} -17 ${L} 0C${L * 0.9} 17 ${L * 0.5} 21 0 13Z`} fill={i % 2 ? '#f9ead2' : '#f2dcbc'} stroke="#7a5236" strokeWidth={4} /><path d={`M${L * 0.93} -11C${L} -4 ${L} 4 ${L * 0.93} 11L${L * 0.74} 15L${L * 0.74} -17Z`} fill="#4a3022" />{[0.24, 0.4, 0.56].map((q) => <path key={q} d={`M${L * q} -13v24`} stroke="#a8764e" strokeWidth={7} />)}</g>; })}
    {R(8, (i) => <g key={`s${i}`} transform={`translate(${196 - i * 24} ${-34 + i * 5}) rotate(${84 + i * 1.5})`}><path d="M0 -15C70 -19 130 -14 146 0C130 14 70 17 0 15Z" fill={i % 2 ? '#f9ead2' : '#f2dcbc'} stroke="#7a5236" strokeWidth={3.5} />{[46, 78, 108].map((q) => <path key={q} d={`M${q} -13v26`} stroke="#a8764e" strokeWidth={7} />)}</g>)}
    <path d={`M0 -46C70 -100 170 ${-112 - e} 262 ${-74 - e * 0.7}C250 -30 190 0 110 20C60 34 20 40 0 40Z`} fill="#fff3de" stroke="#7a5236" strokeWidth={4} />{R(26, (i) => <path key={i} d={`M${24 + (i * 37) % 210} ${-62 + ((i * 23) % 74) - ((i * 37) % 210) * 0.1}l5 15`} stroke="#8a5a38" strokeWidth={7} strokeLinecap="round" />)}</g></g>; };
  return (
    <Sv bg="#7fc4ee">
      <defs><G id="b" c={['#4fa3e0', '#8fcdf2 1 .55', '#dff2fb 1 .88', '#f2f7e0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(5, (i) => { const x = fr(i / 5 - t + 1) * 2700 - 400, y = [860, 170, 640, 320, 930][i], s = [1.2, 0.7, 0.9, 0.6, 1][i]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={0.7}><rect x={-230} y={-26} width={460} height={52} rx={26} /><rect x={-120} y={-66} width={250} height={60} rx={30} /><rect x={-320} y={14} width={420} height={40} rx={20} /></g>; })}
      <path d={wl(-10, W + 10, 60, (x) => 1020 - 15 * Math.sin(x / 260)) + 'V1090H-10Z'} fill="#9cc46a" /><path d={wl(-10, W + 10, 60, (x) => 1050 - 12 * Math.sin(x / 190 + 1)) + 'V1090H-10Z'} fill="#7aa84f" />
      <g transform={`translate(${1260 + bx} ${480 + by}) rotate(${5 * wave(t, 1)}) scale(0.98)`}>
        {/* ekor kipas */}
        {R(9, (i) => { const q = (i - 4) * 10.5 * tf; return <g key={i} transform={`translate(0 120) rotate(${q + 90})`}><path d="M0 -14C100 -25 210 -28 262 0C210 28 100 25 0 14Z" fill={i % 2 ? '#f2dcbc' : '#f9ead2'} stroke="#7a5236" strokeWidth={4} /><path d="M206 -25C240 -19 254 -9 256 0C254 9 240 19 206 25Z" fill="#3a241a" />{[70, 112, 154].map((z) => <path key={z} d={`M${z} -19v38`} stroke="#b07a4c" strokeWidth={8} />)}</g>; })}
        <Wing s={1} /><Wing s={-1} />
        <path d="M-66 -40C-76 40 -46 130 0 176C46 130 76 40 66 -40C60 -96 -60 -96 -66 -40Z" fill="#fbe6c4" stroke="#7a5236" strokeWidth={5} />{R(24, (i) => <path key={i} d={`M${-46 + (i * 29) % 92} ${-30 + (i * 17) % 130}v17`} stroke="#8a5230" strokeWidth={8} strokeLinecap="round" />)}{[-24, 24].map((x) => <g key={x}><path d={`M${x} 108v34`} stroke="#f2b02c" strokeWidth={13} strokeLinecap="round" /><path d={`M${x - 11} 150l4 15M${x} 150v17M${x + 11} 150l-4 15`} stroke="#3a241a" strokeWidth={6} strokeLinecap="round" /></g>)}
        {/* kepala stabil */}
        <g transform={`translate(${-bx * 0.9} ${-by * 0.9 - 104})`}><ellipse rx={54} ry={58} fill="#a8b6c4" stroke="#6a5a52" strokeWidth={5} /><path d="M-34 -14C-30 20 -24 46 -12 56C-4 30 -8 0 -14 -16ZM34 -14C30 20 24 46 12 56C4 30 8 0 14 -16Z" fill="#4a3a34" /><path d="M-16 -22Q0 -40 16 -22L8 14Q0 30 -8 14Z" fill="#fff3de" /><path d="M-13 -14Q0 -28 13 -14L4 15Q0 22 -4 15Z" fill="#f2b02c" /><path d="M-5 8L0 24L5 8Z" fill="#2c1f1a" />{[-30, 30].map((x) => <g key={x}><circle cx={x} cy={-18} r={15} fill="#f2c94a" /><circle cx={x} cy={-17} r={11} fill="#1a120e" /><circle cx={x - 3} cy={-21} r={4} fill="#fff" /></g>)}</g>
      </g>
    </Sv>
  );
};
