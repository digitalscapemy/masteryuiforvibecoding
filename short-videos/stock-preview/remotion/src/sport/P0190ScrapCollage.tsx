import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Potongan kertas koyak bertepi putih bergoyang berlangkah (8 kali sesaat); pita, petak grid dan titik. */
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
const torn = (s: number, x: number, y: number, rx: number, ry: number, n = 46, j = 0.07) => { const r = mulberry32(s); return 'M' + A(n, (i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * j; return `${(x + Math.cos(a) * rx * k).toFixed(1)} ${(y + Math.sin(a) * ry * k).toFixed(1)}`; }).join('L') + 'Z'; };
const tr = (s: number, w: number, h: number) => { const r = mulberry32(s), p: string[] = [], n = 16, m = 10; for (let i = 0; i <= n; i++) p.push(`${((i / n - 0.5) * w).toFixed(0)} ${(-h / 2 + (r() - 0.5) * 12).toFixed(0)}`); for (let i = 1; i <= m; i++) p.push(`${(w / 2 + (r() - 0.5) * 12).toFixed(0)} ${((i / m - 0.5) * h).toFixed(0)}`); for (let i = 1; i <= n; i++) p.push(`${((0.5 - i / n) * w).toFixed(0)} ${(h / 2 + (r() - 0.5) * 12).toFixed(0)}`); for (let i = 1; i < m; i++) p.push(`${(-w / 2 + (r() - 0.5) * 12).toFixed(0)} ${((0.5 - i / m) * h).toFixed(0)}`); return `M${p.join('L')}Z`; };
const Pc: React.FC<{x: number; y: number; a: number; d: string; c: string; children?: React.ReactNode}> = ({x, y, a, d, c, children}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(2)})`}><path d={d} fill="#3a2410" opacity={0.28} transform="translate(9 13)" /><path d={d} fill="#fffdf6" stroke="#fffdf6" strokeWidth={13} strokeLinejoin="round" /><path d={d} fill={c} />{children}</g>;
const Tp: React.FC<{x: number; y: number; a: number; c: string}> = ({x, y, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-70 -20L-64 -10L-70 0L-64 10L-70 20H70L64 10L70 0L64 -10L70 -20Z" fill={c} opacity={0.82} />{A(6, (i) => <path key={i} d={`M${-50 + i * 20} -20l-10 40`} stroke="#fff" strokeWidth={5} opacity={0.45} />)}</g>;

export const P0190ScrapCollage: React.FC = () => {
  const t = useT();
  const st = Math.floor(t * 80) % 80, j = (k: number, m = 1) => { const r = mulberry32((st % 4) * 17 + k * 5); return (r() - 0.5) * 2 * m; }, T = st / 80;
  return (
    <AbsoluteFill style={{background: '#cda877'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#cda877" />{A(90, (i) => <path key={i} d={`M${(i * 383) % W} ${(i * 239) % H}l${14 + (i % 5) * 7} ${(i % 3) * 4 - 4}`} stroke={i % 2 ? '#a8804f' : '#e6c99a'} strokeWidth={3} opacity={0.5} />)}<Pc x={420 + j(1, 2)} y={330 + j(2, 2)} a={-7 + j(3)} d={tr(4, 640, 440)} c="#f4ecd8">{A(11, (i) => <path key={i} d={`M${-290 + i * 58} -210V210`} stroke="#a9c4d6" strokeWidth={2.500} />)}{A(8, (i) => <path key={i} d={`M-312 ${-190 + i * 54}H312`} stroke="#a9c4d6" strokeWidth={2.500} />)}</Pc><Pc x={930 + j(4, 2)} y={720 + j(5, 2)} a={5 + j(6)} d={tr(9, 720, 380)} c="#2f5f7a">{A(40, (i) => <circle key={i} cx={-320 + (i % 10) * 70} cy={-140 + Math.floor(i / 10) * 90} r={9} fill="#f4ecd8" opacity={0.5} />)}</Pc><Pc x={1010 + j(7, 2)} y={300 + j(8, 2)} a={9 + j(9)} d={torn(5, 0, 0, 190, 190)} c="#f2b53a" />
        <Pc x={560 + j(10, 3)} y={880 + j(11, 2)} a={-2 + j(12)} d={tr(14, 1240, 330)} c="#4f9a58">{A(54, (i) => <path key={i} d={`M${-600 + i * 22.6} ${130 - (i % 4) * 30}q${4 + j(i) * 3} -40 ${12 + 7 * Math.sin(TAU * (2 * T + i * 0.06))} -${74 + (i % 3) * 16}`} stroke={i % 2 ? '#2f7a42' : '#86c46a'} strokeWidth={9} fill="none" strokeLinecap="round" />)}</Pc>
        <g transform={`rotate(${1.5 * j(13)} 830 800)`}><Pc x={834} y={500} a={2} d={tr(21, 30, 640)} c="#8a5a34" /><Pc x={980 + j(14, 2)} y={280 + 10 * Math.sin(TAU * 2 * T)} a={4 + 4 * Math.sin(TAU * 2 * T)} d="M-130 -100L-60 -84L10 -70L80 -40L150 -8L90 24L20 52L-60 84L-132 106L-126 50L-134 0L-126 -50Z" c="#d9402f">{A(5, (i) => <path key={i} d={`M-120 ${-60 + i * 30}L${60 - Math.abs(i - 2) * 50} ${-42 + i * 21}`} stroke="#fffdf6" strokeWidth={5} opacity={0.4} />)}</Pc></g><Pc x={390 + j(16, 2)} y={800 + j(17, 2)} a={j(18)} d="M-84 -70H84Q80 -36 24 -16L12 150L0 190L-12 150L-24 -16Q-80 -36 -84 -70Z" c="#f4d9a0" /><Pc x={390 + j(19, 2)} y={570 + j(20, 2) - 16 * Math.abs(Math.sin(TAU * 2 * T))} a={T * 360} d={torn(8, 0, 0, 158, 158, 60, 0.03)} c="#eef1ee"><path d={dimples(150, 0.3, 0.2, 120)} fill="#8f9f9a" opacity={0.6} /><path d="M-60 140A152 152 0 0 0 140 -60A190 190 0 0 1 -60 140Z" fill="#6f827c" opacity={0.3} transform={`rotate(${-T * 360})`} /></Pc>
        <Tp x={170} y={170} a={-38} c="#ff8f6a" /><Tp x={690} y={120 + j(22, 1)} a={24} c="#8fd0c0" /><Tp x={1250} y={570} a={40} c="#ffd76a" /><Pc x={1270 + j(23, 2)} y={900 + j(24, 2)} a={-12 + j(25)} d={tr(31, 200, 130)} c="#e9dcc0"><path d="M-70 -20H60M-70 10H30M-70 36H46" stroke="#8a7a5a" strokeWidth={7} strokeLinecap="round" /></Pc>{A(7, (i) => <Pc key={i} x={[90, 1180, 700, 1330, 130, 1240, 640][i] + j(30 + i, 3)} y={[560, 120, 330, 700, 1000, 380, 560][i] + j(40 + i, 3)} a={i * 40 + 6 * j(50 + i)} d={torn(50 + i, 0, 0, 30, 26, 14, 0.3)} c={['#d9402f', '#2f5f7a', '#4f9a58', '#f2b53a'][i % 4]} />)}
      </svg>
    </AbsoluteFill>
  );
};
