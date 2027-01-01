import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tatal sisi satu period: papan penaja kosong berulang, pagar hijau, pokok parallax; kereta golf kekal di tengah. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const PER = 960;

export const P0044SponsorHedge: React.FC = () => {
  const t = useT();
  const sc = (k: number) => -fr(t) * PER * k;
  return (
    <AbsoluteFill style={{background: '#cdeefa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#8fd6f2', '#e9f8f5']} /><LG id="h" c={['#4fae6a', '#2a7d50']} /><LG id="bd" c={['#ffffff', '#eef3f2']} /><LG id="g" c={['#86d07a', '#58b065']} /><LG id="p" c={['#e9ecee', '#c9d0d4']} /></defs><rect width={W} height={H} fill="url(#s)" />
        {[0, 1].map((k) => <path key={k} transform={`translate(${fr(t + k / 2) * 2400 - 240} ${170 + k * 110})`} d="M-130 24A34 34 0 0 1 -116 -40A54 54 0 0 1 -20 -62A50 50 0 0 1 70 -38A36 36 0 0 1 126 24Z" fill="#fff" />)}
        <g transform={`translate(${sc(1) * 1} 0)`}>{A(13, (i) => <g key={i}>{((i) => { const x = i * 240; const q = i % 4; return <g><rect x={x - 9} y={430} width={18} height={220} fill="#7a8f74" /><path d={q % 2 ? `M${x} 210Q${x + 78} 330 ${x + 62} 520Q${x} 560 ${x - 62} 520Q${x - 78} 330 ${x} 210Z` : blob(q + 3, x, 400, 110, 130, 9, 0.2)} fill={['#8ccf9f', '#79c293', '#97d6a8', '#6fba8a'][q]} /></g>; })(i)}</g>)}</g>
        <g transform={`translate(${sc(2)} 0)`}>{A(5, (b) => <g key={b} transform={`translate(${b * PER} 0)`}><path d={`M-4 640V560${A(12, () => 'q40 -44 80 0').join('')}V780H-4Z`} fill="url(#h)" />{A(60, (i) => <ellipse key={i} cx={(i * 67) % 960} cy={572 + ((i * 41) % 190)} rx={15} ry={8} transform={`rotate(${i * 37} ${(i * 67) % 960} ${572 + ((i * 41) % 190)})`} fill={i % 2 ? '#74c987' : '#237048'} opacity={0.6} />)}
          <ellipse cx={440} cy={846} rx={380} ry={16} fill="#1f6a46" opacity={0.3} /><path d="M110 560H770V820H110Z" fill="#c9d6d4" /><path d="M100 548H760V808H100Z" fill="url(#bd)" stroke="#2f8f6a" strokeWidth={9} /><path d="M104 552H330L170 804H104Z" fill="#fff" opacity={0.7} />{[190, 670].map((x) => <path key={x} d={`M${x - 11} 808h22v36h-22Z`} fill="#5c6b70" />)}
          <g transform="translate(866 842)"><path d="M-52 -86H52L40 0H-40Z" fill="#f4f6f4" /><path d="M-58 -98H58V-78H-58Z" fill="#dfe6e2" /><path d={blob(5, 0, -138, 62, 56, 9, 0.2)} fill="#3f9a5c" />{A(11, (i) => <circle key={i} cx={Math.cos(i * 2.4) * (12 + i * 3.8)} cy={-142 + Math.sin(i * 2.4) * (10 + i * 3.4)} r={11} fill={['#ff7f6b', '#ffd25a', '#fff'][i % 3]} />)}</g></g>)}</g>
        <rect y={844} width={W} height={236} fill="url(#g)" /><g transform={`translate(${sc(2)} 0)`}>{A(30, (i) => <path key={i} d={`M${i * 160} 844H${i * 160 + 80}L${i * 160 + 50} 900H${i * 160 - 30}Z`} fill="#fff" opacity={0.13} />)}</g><path d="M0 900H1920V1010H0Z" fill="url(#p)" /><path d="M0 900H1920V910H0Z" fill="#fff" /><g transform={`translate(${sc(3)} 0)`}>{A(30, (i) => <rect key={i} x={i * 160 + 30} y={952} width={84} height={9} rx={4} fill="#fff" />)}</g>
        <g transform={`translate(1010 ${966 + 3 * wave(t, 8)})`}><ellipse cx={0} cy={26} rx={210} ry={14} fill="#5d6a70" opacity={0.35} /><path d="M-164 -12V-66Q-164 -84 -144 -84H-70L-56 -36H46L66 -84H112Q160 -76 166 -34V-12Z" fill="#fff" /><path d="M-164 -12V-34H166V-12Z" fill="#2f8f6a" /><path d="M-140 -84V-206M104 -82L70 -206" stroke="#5c6b70" strokeWidth={9} /><path d="M-170 -222Q-170 -234 -156 -234H88Q104 -234 104 -218V-206H-170Z" fill="#2f8f6a" /><path d="M-78 -84V-126Q-78 -136 -66 -136H-56V-62H18V-38H-66Z" fill="#d8b98a" /><path d="M62 -84L36 -110M26 -120l22 18" stroke="#3a464b" strokeWidth={8} strokeLinecap="round" /><path d="M-196 -44H-158V-132H-188Z" fill="#c94f42" />{[-186, -176, -166].map((x, i) => <path key={x} d={`M${x} -130l${-8 + i * 3} -66`} stroke="#8d99a0" strokeWidth={5} />)}<circle cx={152} cy={-50} r={9} fill="#ffe38a" />{[-106, 108].map((x) => <g key={x} transform={`translate(${x} -6) rotate(${t * 360 * 14})`}><circle r={34} fill="#3a464b" /><circle r={18} fill="#dfe6e2" />{A(5, (i) => <path key={i} d="M0 0V-16" stroke="#3a464b" strokeWidth={5} transform={`rotate(${i * 72})`} />)}</g>)}</g>
        <g transform={`translate(${sc(4)} 0)`}>{A(7, (b) => <path key={b} d={blades(4, 60, b * 960, b * 960 + 960, 1092, 70, 0, 0, 5)} fill="#2f8a52" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
