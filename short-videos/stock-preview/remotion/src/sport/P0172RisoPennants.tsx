import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plat biru dan jingga tersalah daftar berlangkah; panji berkibar; titik halftone pada bola dan langit. */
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

export const P0172RisoPennants: React.FC = () => {
  const t = useT();
  const dx = 9 + 4 * wave(t, 2), dy = 6 + 4 * wave(t, 3, 0.2), B = '#2b4fc4', O = '#ff6b4a', rows = [[150, 11, 0], [330, 11, 0.5]];
  return (
    <AbsoluteFill style={{background: '#f4efe2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f4efe2" /><g fill={O} transform={`translate(${dx} ${dy})`}>{A(17, (j) => A(41, (i) => { const x = i * 48 + (j % 2) * 24, y = 1040 - j * 36, s = 15 * (1 - j / 17) + 2 * wave(t, 1, i * 0.05); return s > 1 && <circle key={`${i}${j}`} cx={x} cy={y} r={s} opacity={0.5} />; }))}</g><g transform={`translate(${dx} ${dy})`}><circle cx={960} cy={720} r={286} fill={O} opacity={0.9} /></g>
        <g><circle cx={960} cy={720} r={286} fill="#f4efe2" /><circle cx={dx + 960} cy={dy + 720} r={280} fill={O} opacity={0.16} /><circle cx={960} cy={720} r={286} fill="none" stroke={B} strokeWidth={13} /><path d={dimples(280, t * TAU, 0.3, 190)} transform="translate(960 720)" fill={B} opacity={0.92} /><path d="M700 810A286 286 0 0 0 1232 800A330 300 0 0 1 700 810Z" fill={O} opacity={0.75} transform={`translate(${dx} ${dy})`} /></g>
        {rows.map(([y, n, o], j) => { const yy = (x: number) => y + 60 * Math.sin(((x + (j ? 200 : 0)) / 1920) * Math.PI * 2) * 0.5 + 8 * wave(t, 1, x / 1920); return <g key={j}><path d={`M${A(41, (i) => `${i * 48} ${yy(i * 48).toFixed(1)}`).join('L')}`} stroke={B} strokeWidth={8} fill="none" />{A(n + 1, (i) => { const x = (i + o - 0.5) * 180, k = (i + j) % 3, sw = 16 * wave(t, 2, i * 0.13 + j * 0.3), P = `M${x + 12} ${yy(x + 12)}H${x + 156}L${x + 84 + sw} ${yy(x) + 168}Z`; return <g key={i}>{k !== 1 && <path d={P} fill={O} transform={`translate(${dx} ${dy})`} opacity={0.92} />}{k !== 0 && <path d={P} fill={B} opacity={k === 2 ? 0.55 : 0.94} />}{k === 1 && A(3, (q) => <path key={q} d={`M${x + 34 + q * 17} ${yy(x) + 34 + q * 34}H${x + 134 - q * 17}`} stroke="#f4efe2" strokeWidth={9} />)}{k === 0 && A(9, (q) => <circle key={q} cx={x + 50 + (q % 4) * 22 + Math.floor(q / 4) * 12} cy={yy(x) + 30 + Math.floor(q / 4) * 28} r={6} fill={B} />)}</g>; })}</g>; })}
        <path d="M0 1010Q480 960 960 1000T1920 990V1080H0Z" fill={B} opacity={0.94} />{A(60, (i) => <path key={i} d={`M${i * 33 + 6} ${1006 + (i % 3) * 4}l${6 + 5 * wave(t, 2, i * 0.07)} ${-34 - (i % 4) * 9}l10 36Z`} fill={B} />)}{A(150, (i) => { const r = mulberry32(i + 11); return <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 3} fill={i % 2 ? '#f4efe2' : B} opacity={i % 2 ? 0.9 : 0.2} />; })}
      </svg>
    </AbsoluteFill>
  );
};
