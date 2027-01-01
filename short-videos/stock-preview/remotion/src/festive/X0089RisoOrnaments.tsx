import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const S = 240, CO = ['#f2b82e', '#2456b8', '#e4483a', '#f5ecd9', '#1d2f5c'];
const CE = rg(17, 45, (r, i) => ({i: i % 9, j: Math.floor(i / 9), a: Math.floor(r() * 5), b: Math.floor(r() * 4) + 1, k: Math.floor(r() * 5), q: Math.floor(r() * 4)})).map((c, n) => ({...c, a: (c.i * 2 + c.j * 3) % 5, b: (c.i * 2 + c.j * 3 + c.b) % 5, d: (n * 0.37) % 1}));
const GR = rg(6, 2400, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 2.4).toFixed(1)}`).join('');
export const X0089RisoOrnaments: React.FC = () => {
  const t = useT();

  const turn = (d: number) => { const p = mod(t * 2 + d) * 2; return (Math.floor(mod(t * 2 + d, 2) * 2 + 0) * 90 + ss(0.15, 0.7, p % 1) * 90) % 360; };
  return (
    <Svg bg="#f5ecd9">
      <defs><pattern id="d" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="4.6" fill="#1d2f5c" /></pattern><pattern id="l" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="15" height="5" fill="#e4483a" /></pattern></defs>
      {CE.map((c, n) => { const x = c.i * S - 120 + S / 2, y = c.j * S - 60 + S / 2, R = 92, A = CO[c.a], B = CO[c.b === c.a ? (c.b + 1) % 5 : c.b], F = CO[(c.a + 3) % 5] === A ? CO[(c.a + 4) % 5] : CO[(c.a + 3) % 5], an = turn(Math.floor(c.d * 4) / 4); return <g key={n}><rect x={x - S / 2} y={y - S / 2} width={S} height={S} fill={F} /><rect x={x - 15} y={y - R - 22} width={30} height={24} fill={A === '#f5ecd9' ? '#1d2f5c' : '#f5ecd9'} stroke="#1d2f5c" strokeWidth={0} /><circle cx={x + 7} cy={y + 9} r={R} fill={c.k % 2 ? 'url(#d)' : 'url(#l)'} opacity={0.75} /><circle cx={x} cy={y} r={R} fill={A} /><g transform={`translate(${x} ${y}) rotate(${an})`}>{c.k === 0 ? <><path d={`M${-R} 0A${R} ${R} 0 0 1 ${R} 0Z`} fill={B} /><path d={`M${-R / 2} 0A${R / 2} ${R / 2} 0 0 0 ${R / 2} 0Z`} fill={B} /></> : c.k === 1 ? [0, 90, 180, 270].map((q) => <path key={q} transform={`rotate(${q})`} d={`M0 0V${-R}A${R} ${R} 0 0 1 ${R * 0.707} ${-R * 0.707}Z`} fill={B} />) : c.k === 2 ? <><path d={`M0 ${-R}A${R} ${R} 0 0 1 0 ${R}ZM0 ${-R * 0.66}A${R * 0.66} ${R * 0.66} 0 0 0 0 ${R * 0.66}Z`} fill={B} /><path d={`M0 ${-R * 0.34}A${R * 0.34} ${R * 0.34} 0 0 1 0 ${R * 0.34}Z`} fill={A} /></> : c.k === 3 ? <><path d={`M${-R * 0.97} -22H${R * 0.97}V22H${-R * 0.97}Z`} fill={B} /><circle r={13} fill={A} /><circle cx={-46} r={13} fill={A} /><circle cx={46} r={13} fill={A} /></> : <><path d={star(0, 0, R * 0.9, R * 0.34, 4)} fill={B} /><circle r={16} fill={A} /></>}</g></g>; })}
      <path d={GR} stroke="#f5ecd9" strokeWidth={2} opacity={0.6} />
    </Svg>
  );
};
