import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Green pulau isometrik: air beriak bercincin, bot kecil mengelilingi, jambatan kayu. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
const iso = (S: number, ox: number, oy: number) => (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * S * 0.866, oy + (x + y) * S * 0.5 - z * S];
const pg = (P: (x: number, y: number, z?: number) => number[], ...q: number[][]) => 'M' + q.map((v) => { const o = P(v[0], v[1], v[2] ?? 0); return `${o[0].toFixed(1)} ${o[1].toFixed(1)}`; }).join('L') + 'Z';
const Bx: React.FC<{P: (x: number, y: number, z?: number) => number[]; x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({P, x, y, z = 0, w, d, h, c}) => <g><path d={pg(P, [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={pg(P, [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={pg(P, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const P = iso(80, 1080, -70);
const ell = (x: number, y: number, r: number, z = 0) => A(40, (i) => P(x + Math.cos((i / 40) * TAU) * r, y + Math.sin((i / 40) * TAU) * r, z));
const poly = (q: number[][]) => 'M' + q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
const land = (k: number, z: number) => spl(A(14, (i) => { const a = (i / 14) * TAU, r = (3.4 + 0.5 * Math.sin(a * 2 + 1) + 0.3 * Math.cos(a * 3)) * k; return P(7.4 + Math.cos(a) * r, 7.4 + Math.sin(a) * r, z); }), true);
const Palm: React.FC<{x: number; y: number; h: number; t: number; p: number}> = ({x, y, h, t, p}) => { const [a, b] = P(x, y, 0.5), s = 8 * wave(t, 1, p); return <g><ellipse cx={a + 24} cy={b + 8} rx={46} ry={14} fill="#1c6a3a" opacity={0.4} /><path d={`M${a - 7} ${b}Q${a + 8} ${b - h * 0.5} ${a + 16 + s} ${b - h}l8 2Q${a + 20} ${b - h * 0.5} ${a + 8} ${b}Z`} fill="#b98a5a" />{A(8, (i) => { const g = (i / 8) * TAU + 0.3, X = a + 20 + s, Y = b - h, ex = Math.cos(g) * 78, ey = Math.sin(g) * 34 + 26; return <path key={i} d={`M${X} ${Y}Q${X + ex * 0.5} ${Y + ey * 0.4 - 40} ${X + ex + s * 0.6} ${Y + ey}Q${X + ex * 0.5} ${Y + ey * 0.4 - 16} ${X} ${Y}Z`} fill={i % 2 ? '#2f9a55' : '#43b566'} />; })}</g>; };

export const P0004IslandGreen: React.FC = () => {
  const t = useT();
  const ba = TAU * t, bx = 7.4 + Math.cos(ba) * 6.2, by = 7.4 + Math.sin(ba) * 6.2, b = P(bx, by, 0), hd = P(bx - Math.sin(ba), by + Math.cos(ba)), dx = hd[0] - b[0], dy = hd[1] - b[1];
  return (
    <AbsoluteFill style={{background: '#1f9fb0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="w" c={['#54cfd3', '#1a97ad', '#0d6a8a']} /><LG id="cl" c={['#c79a63', '#7c5530']} /><LG id="gr" x={1} c={['#b5ec84', '#6cc65a']} /></defs>
        <rect width={W} height={H} fill="url(#w)" />{A(120, (i) => { const x = (i * 331) % W, y = (i * 197) % H; return <path key={i} d={`M${x - 34} ${y}q17 -8 34 0t34 0`} stroke="#c9f6f2" strokeWidth={3} fill="none" opacity={Math.max(0, 0.45 * wave(t, 1 + (i % 2), i * 0.13))} />; })}
        {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <path key={i} d={land(1.06 + u * 0.3, 0)} fill="none" stroke="#e6fffb" strokeWidth={7 * (1 - u)} opacity={0.9 * Math.sin(Math.PI * u)} />; })}
        <path d={land(1.04, -0.1)} fill="#0c5870" opacity={0.5} transform="translate(0 26)" /><path d={land(1, 0)} fill="url(#cl)" />{A(7, (i) => <path key={i} d={land(1, i * 0.07)} fill={i % 2 ? '#8b6238' : '#a97a49'} />)}<path d={land(1, 0.5)} fill="#3ea453" /><path d={land(0.9, 0.5)} fill="#55b85a" /><path d={land(0.68, 0.52)} fill="#3ea453" /><path d={land(0.64, 0.56)} fill="url(#gr)" />
        <path d={spl(ell(5.4, 9.2, 0.75, 0.52).filter((_, i) => i % 5 === 0), true)} fill="#3a8f49" /><path d={spl(ell(5.4, 9.2, 0.66, 0.5).filter((_, i) => i % 5 === 0), true)} fill="#fbe8b8" /><path d={spl(ell(9.9, 6.6, 0.55, 0.52).filter((_, i) => i % 5 === 0), true)} fill="#3a8f49" /><path d={spl(ell(9.9, 6.6, 0.47, 0.5).filter((_, i) => i % 5 === 0), true)} fill="#fbe8b8" />
        {A(22, (i) => { const y = 10.9 + i * 0.32; return <g key={i}>{i % 4 === 0 && <><path d={`M${P(7.0, y, 0.5).join(' ')}L${P(7.0, y, -0.3).join(' ')}`} stroke="#5d3d20" strokeWidth={11} /><path d={`M${P(8.1, y, 0.5).join(' ')}L${P(8.1, y, -0.3).join(' ')}`} stroke="#6e4a28" strokeWidth={11} /></>}<Bx P={P} x={7} y={y} z={0.42} w={1.1} d={0.28} h={0.12} c={i % 2 ? ['#e0b077', '#a8763f', '#8c5f31'] : ['#d3a067', '#a06d38', '#85582c']} /></g>; })}
        {[7, 8.1].map((x) => <g key={x}>{A(6, (i) => <path key={i} d={`M${P(x, 10.9 + i * 1.28, 0.5).join(' ')}L${P(x, 10.9 + i * 1.28, 1.15).join(' ')}`} stroke="#7a5129" strokeWidth={9} />)}<path d={`M${P(x, 10.9, 1.12).join(' ')}L${P(x, 17.7, 1.12).join(' ')}`} stroke="#f0c68e" strokeWidth={9} /></g>)}
        <Palm x={4.9} y={6} h={210} t={t} p={0} /><Palm x={5.5} y={5} h={170} t={t} p={0.3} /><Palm x={9.3} y={4.9} h={190} t={t} p={0.6} />
        {(() => { const [x, y] = P(7.5, 7.3, 0.56); return <g><ellipse cx={x} cy={y} rx={15} ry={7} fill="#184a25" /><path d={`M${x} ${y}l96 30`} stroke="#3a9148" strokeWidth={7} opacity={0.6} /><rect x={x - 3.5} y={y - 210} width={7} height={210} fill="#fff" /><path d={flagD(104, 58, t, 2, 10)} transform={`translate(${x + 3} ${y - 208})`} fill="#ff4f5e" /></g>; })()}
        {(() => { const [x, y] = P(6.3, 7.9, 0.56); return <g><ellipse cx={x + 9} cy={y + 2} rx={16} ry={6} fill="#3a9148" opacity={0.7} /><circle cx={x} cy={y - 9} r={11} fill="#fff" /></g>; })()}
        {A(5, (i) => { const g = ba - 0.1 - i * 0.09, q = P(7.4 + Math.cos(g) * 6.2, 7.4 + Math.sin(g) * 6.2); return <ellipse key={i} cx={q[0]} cy={q[1]} rx={20 + i * 11} ry={9 + i * 5} fill="none" stroke="#e9fffc" strokeWidth={4} opacity={0.6 - i * 0.11} />; })}
        <g transform={`translate(${b[0]} ${b[1] + 3 * wave(t, 4)})`}><path d={`M${-dx * 0.7 - dy * 0.3} ${-dy * 0.7 + dx * 0.1}L${dx * 0.9} ${dy * 0.9}L${-dx * 0.7 + dy * 0.3} ${-dy * 0.7 - dx * 0.1}Z`} fill="#8a2f3b" transform="translate(0 9)" /><path d={`M${-dx * 0.7 - dy * 0.3} ${-dy * 0.7 + dx * 0.1}L${dx * 0.9} ${dy * 0.9}L${-dx * 0.7 + dy * 0.3} ${-dy * 0.7 - dx * 0.1}Z`} fill="#fff3e2" /><path d="M0 0V-74" stroke="#734a24" strokeWidth={5} /><path d={`M3 -72Q${36 + 6 * wave(t, 2)} -44 3 -14Z`} fill="#ffb53c" /></g>
      </svg>
    </AbsoluteFill>
  );
};
