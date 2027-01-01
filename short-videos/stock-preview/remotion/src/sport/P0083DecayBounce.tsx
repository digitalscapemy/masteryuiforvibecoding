import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Riso dua dakwat: kedudukan strobo bola sepanjang lantunan semakin rendah; jejak bertindih melintas berterusan. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const PK = '#ff5c8a', GN = '#1f9d6b', SEG = [[0, 0.24, 520], [0.24, 0.43, 340], [0.43, 0.58, 214], [0.58, 0.69, 128], [0.69, 0.77, 70], [0.77, 0.83, 34], [0.83, 1.02, 0]];
const pos = (u: number): [number, number] => { const s = SEG.find((q) => u < q[1]) ?? SEG[6], k = (u - s[0]) / (s[1] - s[0]); return [60 + 1900 * u, 842 - 4 * s[2] * (s[0] === 0 ? (k * 0.5 + 0.5) * (0.5 - k * 0.5) : k * (1 - k)) * 1]; };

export const P0083DecayBounce: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.72), N = 30;
  return (
    <AbsoluteFill style={{background: '#f7f1e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="h1" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={4.2} fill={PK} /></pattern><pattern id="h2" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={6.5} cy={6.5} r={3.4} fill={GN} /></pattern><pattern id="h3" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(70)"><circle cx={6} cy={6} r={2} fill={PK} /></pattern><filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={5} /><feColorMatrix values="0 0 0 0 0.97  0 0 0 0 0.945  0 0 0 0 0.89  0 0 0 2.5 -1.38" /></filter></defs>
        <rect width={W} height={H} fill="#f7f1e3" /><circle cx={1430} cy={360} r={250} fill="url(#h1)" /><circle cx={1422} cy={352} r={250} fill="none" stroke={PK} strokeWidth={6} /><path d="M0 0H1920V90Q1100 190 0 60Z" fill="url(#h3)" opacity={0.7} /><path d="M0 880H1920V1080H0Z" fill={GN} /><path d="M0 892H1920V1080H0Z" fill="url(#h1)" opacity={0.45} transform="translate(6 5)" />{A(25, (i) => <path key={i} d={`M${i * 84 - 30} 880L${i * 84 + 14} 838V880Z`} fill={GN} transform={`skewX(${5 * wave(t, 2, i * 0.08)})`} style={{transformOrigin: `${i * 84}px 880px`}} />)}
        <path d={'M' + A(150, (i) => pos(i / 149).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={GN} strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" fill="none" />
        {A(N, (i) => { const v = (i + 0.5) / N, d = fr(u - v), [x, y] = pos(v), o = Math.exp(-d * 4.2); return <g key={i} opacity={0.14 + 0.86 * o}><circle cx={x + 6} cy={y + 5} r={40} fill="url(#h1)" opacity={o} /><circle cx={x} cy={y} r={40} fill="none" stroke={GN} strokeWidth={4} /></g>; })}
        {A(6, (i) => { const s = SEG[i], q = (u - s[1]) / 0.13; const x = 60 + 1900 * s[1]; return q > 0 && q < 1 && <g key={i}>{[-1, 1].map((k) => <path key={k} d={`M${x + k * (44 + 66 * q)} 876l${k * 40} -${34 - i * 4}M${x + k * (34 + 40 * q)} 866l${k * 16} -${50 - i * 6}`} stroke={PK} strokeWidth={9} strokeLinecap="round" opacity={1 - q} />)}</g>; })}
        {(() => { const [x, y] = pos(u), e = Math.min(1, u * 14, (1 - u) * 14); return <g opacity={e}><ellipse cx={x} cy={886} rx={44 - (842 - y) * 0.05} ry={9} fill={PK} opacity={0.8} /><circle cx={x + 7} cy={y + 6} r={46} fill={PK} /><circle cx={x} cy={y} r={46} fill="#fffdf4" stroke={GN} strokeWidth={6} /><path d={dimples(46, u * 34, 0, 70)} transform={`translate(${x} ${y})`} fill={GN} opacity={0.55} /></g>; })()}<rect width={W} height={H} filter="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
