import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Pokok paip semaian: dahan mendatar, serpihan karang bergantung tali nilon berayun, ikan melintas. */
const r = mulberry32(5), CR3 = (n: number) => { const q = mulberry32(50 + n); const s: string[] = []; const g = (x: number, y: number, a: number, L: number, d: number) => { const X = x + Math.cos(a) * L, Y = y + Math.sin(a) * L; s.push(`M${x.toFixed(1)} ${y.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}`); if (d < 3) { g(X, Y, a - 0.35 - q() * 0.35, L * 0.76, d + 1); g(X, Y, a + 0.35 + q() * 0.35, L * 0.76, d + 1); } }; g(0, 0, -Math.PI / 2 + Math.PI, 20, 0); return s.join(''); };
const FR2 = R(8, CR3), ARM = [[230, 300], [360, 380], [490, 430], [620, 390], [750, 300]];
const FS = R(22, (i) => ({p: r(), y: 200 + r() * 700, s: 0.5 + r() * 0.7, k: 1, d: r() > 0.5 ? 1 : -1, c: ['#ffd23c', '#ff8f5c', '#bff0ff'][i % 3]}));
export const G0705CoralNurseryTree: React.FC = () => {
  const t = useT();
  const CX = 720, sw = 2.2 * wave(t, 1), CL = ['#ff8fa8', '#ffab6b', '#e86fa0', '#ffd07f', '#c78ff0'];
  const Fish = (f: typeof FS[0], i: number) => { const u = fr(t * f.k + f.p), x = f.d > 0 ? -120 + 2160 * u : 2040 - 2160 * u, y = f.y + 26 * Math.sin(u * 9 + i), w = 11 * Math.sin(TAU * (t * 12 + f.p)); return <g key={i} transform={`translate(${x} ${y}) scale(${f.s * f.d} ${f.s})`}><path d={`M-36 0L-66 ${-20 + w}L-60 ${w * 0.5}L-66 ${20 + w}Z`} fill={f.c} /><path d="M-40 0Q0 -32 46 0Q0 32 -40 0Z" fill={f.c} /><path d="M6 -19Q-4 0 6 19L16 16Q8 0 16 -17Z" fill="#fff" opacity={0.6} /><circle cx={30} cy={-4} r={5} fill="#0a2c4a" /></g>; };
  return (
    <Sv bg="#0f6fae">
      <defs><G id="b" c={['#7fe0f2', '#2a9bd2 1 .35', '#0f5c9c 1 .75', '#0a3a70']} /><G id="ry" c={['#ffffff .4', '#ffffff 0']} /><G id="pv" h c={['#ffffff', '#dfe9ee', '#9fb4c0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(7, (i) => <path key={i} d={`M${100 + i * 290} -10L${-120 + i * 330 + 50 * wave(t, 1, i * 0.17)} 960h${150 + (i % 3) * 50}L${220 + i * 290} -10Z`} fill="url(#ry)" opacity={0.5 + 0.2 * wave(t, 2, i * 0.23)} />)}
      {FS.slice(0, 12).map((f, i) => <g key={i} opacity={0.5}>{Fish({...f, s: f.s * 0.6}, i + 30)}</g>)}
      <path d={wl(-10, W + 10, 60, (x) => 960 + 22 * Math.sin(x / 170) + 12 * Math.sin(x / 61)) + 'V1090H-10Z'} fill="#0d4a80" /><path d={wl(-10, W + 10, 60, (x) => 1020 + 14 * Math.sin(x / 130 + 2)) + 'V1090H-10Z'} fill="#e6d3a0" />
      {[[190, 0.9], [1180, 0.7], [1500, 1], [1760, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1030) scale(${s})`}><path d={CR3(70 + i)} transform="scale(5 -5)" stroke={CL[i]} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85} /></g>)}
      <g transform={`rotate(${sw} ${CX} 1000)`}>
        {/* tali ke pelampung */}
        <path d={`M${CX} 1040V960`} stroke="#dfe9ee" strokeWidth={7} /><path d={`M${CX - 44} 1040h88`} stroke="#8a97a0" strokeWidth={26} strokeLinecap="round" />
        <path d={`M${CX} 130V70`} stroke="#dfe9ee" strokeWidth={7} /><ellipse cx={CX} cy={46} rx={54} ry={42} fill="#ff8f3c" /><ellipse cx={CX - 16} cy={32} rx={17} ry={11} fill="#ffd9b0" />
        <rect x={CX - 15} y={130} width={30} height={836} rx={13} fill="url(#pv)" />
        {ARM.map(([y, L], j) => <g key={j}><rect x={CX - L} y={y - 10} width={L * 2} height={20} rx={10} fill="url(#pv)" /><rect x={CX - 24} y={y - 18} width={48} height={36} rx={9} fill="#c9d8e0" />
          {R(Math.round(L / 48) * 2, (i) => { const n = Math.round(L / 48) * 2, x = CX - L + 22 + (i * (L * 2 - 44)) / (n - 1); if (Math.abs(x - CX) < 34) return null; const a = 9 * wave(t, 1, j * 0.13 + i * 0.05) + 3 * wave(t, 3, i * 0.2), h = 30 + ((i * 7 + j * 3) % 4) * 7, c = CL[(i + j * 2) % 5]; return <g key={i} transform={`translate(${x} ${y + 9}) rotate(${a})`}><path d={`M0 0V${h}`} stroke="#f2fbff" strokeWidth={2.6} /><g transform={`translate(0 ${h}) scale(${0.92 + ((i + j) % 3) * 0.12})`}><path d={FR2[(i * 3 + j) % 8]} stroke={c} strokeWidth={11} strokeLinecap="round" fill="none" /><path d={FR2[(i * 3 + j) % 8]} stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.45} transform="translate(-2 -1)" /></g></g>; })}</g>)}</g>
      {FS.slice(12).map((f, i) => Fish(f, i))}
      {R(18, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.381); return <circle key={i} cx={100 + ((i * 311) % 1760) + 12 * Math.sin(u * 9)} cy={1060 - 1080 * u} r={4 + (i % 4) * 4} fill="none" stroke="#e6fbff" strokeWidth={3} opacity={0.7 * hp(u)} />; })}
    </Sv>
  );
};
