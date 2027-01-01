import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Poster 1930-an: pesawat merah terapung, jejak butir jadi kristal dalam awan, hujan jatuh ke petak ladang. */
const r = mulberry32(38), CR2 = R(40, () => ({p: r(), y: r(), s: 9 + r() * 13, a: r() * 60}));
export const G0638CloudSeeding: React.FC = () => {
  const t = useT();
  const bob = 12 * wave(t, 1), PX = 1290, PY = 250 + bob;
  const Cloud = (y: number, sp: number, c: string, c2: string, s: number, n: number) => <g>{R(n, (i) => { const per = W + 700, x = fr(i / n - t * sp) * per - 350; return <g key={i} transform={`translate(${x} ${y + 22 * Math.sin(i * 2.4)}) scale(${s})`}><path d="M-230 60Q-270 10 -210 -16Q-200 -80 -124 -74Q-90 -140 -10 -116Q50 -160 110 -106Q190 -116 200 -46Q270 -30 240 60Z" fill={c} /><path d="M-230 60Q-240 20 -180 22Q-130 -10 -80 24Q-10 -6 50 26Q120 0 170 30Q220 20 240 60Z" fill={c2} /></g>; })}</g>;
  return (
    <Sv bg="#f3e3c0">
      <defs><G id="sk" c={['#2f6f80', '#7fb3ac 1 .4', '#f5e3b5 1 .72']} /><G id="rd" c={['#f0604a', '#c5352c 1 .55', '#8a1f22']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{R(18, (i) => <path key={i} d={`M1700 -60L${1700 + Math.cos(1.6 + i * 0.09) * 2400} ${-60 + Math.sin(1.6 + i * 0.09) * 2400}L${1700 + Math.cos(1.645 + i * 0.09) * 2400} ${-60 + Math.sin(1.645 + i * 0.09) * 2400}Z`} fill="#fff6d8" opacity={0.14} />)}
      {/* ladang bergulir */}
      <clipPath id="f"><path d={wl(-10, W + 10, 30, (x) => 850 - 26 * Math.sin(x / 400 + 1)) + 'V1090H-10Z'} /></clipPath><g clipPath="url(#f)"><rect y={780} width={W} height={320} fill="#c9a24c" />{R(3, (j) => { const y0 = [820, 890, 980][j], y1 = [890, 980, 1100][j], k0 = [0.6, 0.8, 1.05][j], k1 = [0.8, 1.05, 1.4][j]; return R(22, (i) => { const o = (i - 11 + fr(t) * 4 * 1) * 150; return <path key={`${j}${i}`} d={pa([[960 + o * k0, y0], [960 + (o + 150) * k0, y0], [960 + (o + 150) * k1, y1], [960 + o * k1, y1]])} fill={['#8a9a3f', '#d9b75a', '#5f7f3c', '#e9cf82'][(i + j * 2) % 4]} stroke="#f3e3c0" strokeWidth={5} />; }); })}</g>
      {/* hujan dari awan tengah */}
      {R(60, (i) => { const u = fr(t * 5 + i * 0.381), x = 90 + ((i * 83) % 1030); return <path key={i} d={`M${x - 46 * u} ${640 + 330 * u}l-8 44`} stroke={i % 2 ? '#f7f0da' : '#2f6f80'} strokeWidth={6} strokeLinecap="round" opacity={0.9 * hp(u)} />; })}
      {Cloud(620, 1, '#e9dcc0', '#b9c2b4', 0.85, 4)}
      {/* jejak benih */}
      {R(46, (i) => { const u = fr(t * 3 + i / 46), x = PX - 150 - 1050 * u, y = PY + 60 + 300 * u ** 1.3 + 22 * Math.sin(i * 1.9) * u; return <circle key={i} cx={x} cy={y} r={5 + 12 * u} fill={i % 3 ? '#fffaf0' : '#f5b44a'} opacity={(1 - u) * 0.9} />; })}
      {CR2.map((c, i) => { const u = fr(t * 2 + c.p), x = PX - 420 - 760 * c.y - 60 * u, y = 430 + 130 * u + 90 * c.y; return <g key={i} transform={`translate(${x} ${y}) rotate(${c.a + 60 * u}) scale(${hp(u)})`} stroke="#fffdf4" strokeWidth={4.5} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d={`M${-c.s} 0H${c.s}M${c.s * 0.5} -5l5 5l-5 5M${-c.s * 0.5} -5l-5 5l5 5`} fill="none" transform={`rotate(${a})`} />)}</g>; })}
      {Cloud(742, 2, '#fbf1da', '#d9d3bd', 1.02, 4)}
      {/* pesawat menghala kanan */}
      <g transform={`translate(${PX} ${PY}) rotate(${-4 + 2 * wave(t, 1, 0.2)}) scale(1.2)`}>
        <path d="M-60 -2L-170 -92H-120L60 -8Z" fill="#8a1f22" stroke="#2b1a18" strokeWidth={5} strokeLinejoin="round" />
        <path d="M-300 -84L-246 -84L-200 -14L-290 -6Z" fill="url(#rd)" stroke="#2b1a18" strokeWidth={6} strokeLinejoin="round" /><path d="M-300 -8C-180 -46 40 -66 150 -44C196 -34 206 -8 200 12C186 44 60 54 -20 44C-130 32 -240 14 -300 -8Z" fill="url(#rd)" stroke="#2b1a18" strokeWidth={6} /><path d="M-270 -4C-130 14 60 22 196 6" stroke="#f7e3bf" strokeWidth={12} fill="none" />
        <path d="M0 -58Q24 -100 76 -94Q112 -88 112 -52Z" fill="#bfe3e6" stroke="#2b1a18" strokeWidth={6} /><path d="M46 -96L50 -56" stroke="#2b1a18" strokeWidth={5} /><path d="M150 -44C196 -34 206 -8 200 12C196 26 176 34 150 38Z" fill="#f5b44a" stroke="#2b1a18" strokeWidth={6} />
        <path d="M60 10L-96 128L-156 132L-70 8Z" fill="#f0604a" stroke="#2b1a18" strokeWidth={6} strokeLinejoin="round" /><path d="M-78 112L-136 116" stroke="#f7e3bf" strokeWidth={12} /><rect x={-132} y={104} width={70} height={18} rx={9} fill="#2b1a18" /><circle cx={-136} cy={113} r={8 + 4 * wave(t, 20)} fill="#f5b44a" />
        <path d="M-290 -4L-350 24L-310 28L-236 6Z" fill="#8a1f22" stroke="#2b1a18" strokeWidth={5} />
        <ellipse cx={210} cy={-4} rx={9} ry={92} fill="#f7e3bf" opacity={0.5} />{[0, 1].map((i) => { const a = Math.cos(TAU * (t * 20 + i * 0.25)); return <path key={i} d={`M202 -4L${206} ${-4 - 92 * a}L216 -4Z`} fill="#2b1a18" opacity={0.75} />; })}<path d="M198 -20L232 -4L198 12Z" fill="#2b1a18" /></g>
      <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke="#f3e3c0" strokeWidth={16} />
    </Sv>
  );
};
