import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hirisan bendi sebagai bintang tebal 3D, berguling jatuh pada tiga lapis kedalaman latar pic. */
const star = (R: number, dent: number, n = 5) => 'M' + Array.from({length: 80}, (_, i) => { const a = (i / 80) * TAU - Math.PI / 2, r = R * (1 - dent * (0.5 - 0.5 * Math.cos(n * a + (n * Math.PI) / 2 + Math.PI)) ** 0.8); return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const OUT = star(100, 0.25), RIM = star(91, 0.25), FL = star(82, 0.25);
const PALS = [{o: '#2f8f3f', d: '#1c6330', r: '#8ed157', f: '#e9f7bd', c: '#fbfde6'}, {o: '#4aa543', d: '#28702f', r: '#b1e06b', f: '#f3fad0', c: '#ffffff'}, {o: '#a5264a', d: '#6d1230', r: '#e37896', f: '#fbe3d6', c: '#fff6ec'}];
type O = {x: number; p: number; n: number; s: number; z: number; ax: number; k: number; j: number; c: number};
const mk = (N: number, z: number, s0: number, s1: number, seed: number): O[] => { const r = mulberry32(seed); return Array.from({length: N}, (_, i) => ({x: ((i + 0.5) / N) * W + (r() - 0.5) * 90, p: (i * 0.618 + r() * 0.12) % 1, n: 1, s: s0 + r() * (s1 - s0), z, ax: r() * 180, k: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 2)), j: r() > 0.5 ? 1 : -1, c: r() > 0.8 ? 2 : r() > 0.45 ? 1 : 0})); };
const OBJ = [...mk(17, 0, 0.36, 0.5, 5), ...mk(11, 1, 0.78, 1.02, 15), ...mk(6, 2, 1.5, 1.9, 27)];
const Slice: React.FC<{o: O; t: number}> = ({o, t}) => {
  const P = PALS[o.c], a = TAU * (o.k * t + o.p), q = Math.cos(a), sq = Math.sign(q || 1) * Math.max(0.06, Math.abs(q)), th = 40 * Math.sin(a), spin = o.j * 72 * 2 * t + o.ax * 2, lit = 0.5 + 0.5 * q; // tebal terunjur sepanjang paksi pendek
  const layer = (v: number, d: string, f: string, x: React.SVGProps<SVGPathElement> = {}) => <g transform={`translate(0 ${v}) scale(1 ${sq})`}><path d={d} transform={`rotate(${spin})`} fill={f} {...x} /></g>;
  const N = 11, back = th > 0 ? 1 : -1;
  return (
    <g transform={`rotate(${o.ax})`}>
      {Array.from({length: N}, (_, i) => { const v = (-0.5 + i / (N - 1)) * Math.abs(th) * back * -1 * (q > 0 ? 1 : -1) * back; return <React.Fragment key={i}>{layer(v, OUT, i > N * 0.55 ? P.o : P.d)}</React.Fragment>; })}
      <g transform={`translate(0 ${0.5 * Math.abs(th) * (q > 0 ? 1 : -1) * -1})`}>
        {layer(0, OUT, P.o)}{layer(0, RIM, P.r)}{layer(0, FL, P.f)}
        <g transform={`scale(1 ${sq})`}><g transform={`rotate(${spin})`}>
          {Array.from({length: 5}, (_, i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 -14C-19 -26 -23 -48 -13 -65C-6 -72 6 -72 13 -65C23 -48 19 -26 0 -14Z" fill={P.r} opacity={0.6} /><path d="M0 -20C-13 -30 -16 -48 -9 -60C-4 -65 4 -65 9 -60C16 -48 13 -30 0 -20Z" fill={P.o} opacity={0.32} /><ellipse cy={-45} rx={10.5} ry={12.5} fill="#fffdf0" stroke="#c9b06a" strokeWidth={2} /><ellipse cx={-3} cy={-49} rx={3} ry={4} fill="#fff" /><path d="M0 -8L0 -88" stroke={P.c} strokeWidth={5} transform="rotate(36)" strokeLinecap="round" opacity={0.9} /></g>)}<circle r={11} fill={P.c} />
        </g><path d={OUT} transform={`rotate(${spin})`} fill={lit > 0.5 ? '#fff' : '#17401f'} opacity={lit > 0.5 ? (lit - 0.5) * 0.24 : (0.5 - lit) * 0.4} /></g>
      </g>
    </g>
  );
};
const conf = (() => { const r = mulberry32(44); return Array.from({length: 46}, () => ({x: r() * W, p: r(), s: 5 + r() * 9, a: r() * 360, c: r() > 0.5})); })();

export const F200OkraStars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffb48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.46" r="0.75"><stop offset="0" stopColor="#ffe3c2" /><stop offset="0.5" stopColor="#ffc49a" /><stop offset="1" stopColor="#f58f6b" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform={`translate(960 500) rotate(${t * 72})`}><path d={star(100, 0.25)} transform="scale(7.4)" fill="#fff" opacity={0.13} /><path d={star(100, 0.25)} transform={`scale(${5.4 + 0.2 * wave(t, 1)})`} fill="#fff" opacity={0.16} /><path d={star(100, 0.25)} transform={`scale(${3.5 + 0.16 * wave(t, 1, 0.2)})`} fill="#fff2dc" opacity={0.55} /></g>
        {conf.map((c, i) => { const y = (c.p + t) % 1; return <ellipse key={i} cx={c.x + wave(t, 1, c.p) * 30} cy={y * (H + 60) - 30} rx={c.s} ry={c.s * 1.25} transform={`rotate(${c.a + 360 * t} ${c.x + wave(t, 1, c.p) * 30} ${y * (H + 60) - 30})`} fill={c.c ? '#fffbe8' : '#ffd85e'} stroke="#e0a24a" strokeWidth={1.5} />; })}
        {OBJ.map((o, i) => { const y = ((o.p + t * o.n) % 1) * (H + 2 * 220 * o.s) - 220 * o.s, d = Math.abs(o.x - W / 2) / (W / 2), x = o.z === 0 ? o.x : W / 2 + Math.sign(o.x - W / 2 || 1) * (W / 2) * (o.z === 1 ? 0.36 + 0.66 * d : 0.62 + 0.42 * d); return (
          <g key={i} transform={`translate(${x + wave(t, 1, o.p) * 26} ${y}) scale(${o.s})`} opacity={o.z === 0 ? 0.6 : 1}>{o.z > 0 && <ellipse cx={34} cy={52} rx={92} ry={86} fill="#b2492f" opacity={0.17} />}<Slice o={o} t={t} /></g>
        ); })}
      </svg>
    </AbsoluteFill>
  );
};
