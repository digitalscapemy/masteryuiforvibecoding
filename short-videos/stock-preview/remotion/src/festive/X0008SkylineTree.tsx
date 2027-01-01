import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960;
const B = (() => { const r = mulberry32(41); const o: {x: number; w: number; y: number; c: string; top: number}[] = []; let x = -20; while (x < W) { const w = 92 + Math.floor(r() * 4) * 24, m = x + w / 2, d = Math.abs(m - CX); o.push({x, w: w - 6, y: Math.min(820, 250 + d * 0.44 + r() * 90 - 40), c: ['#171a3e', '#1b1f49', '#131636', '#20245a'][Math.floor(r() * 4)], top: Math.floor(r() * 4)}); x += w; } return o; })();
const inTree = (x: number, y: number) => { if (y > 950) return y < 1010 && Math.abs(x - CX) < 40; if (y < 300) return false; const u = (y - 300) / 650, s = (u * 3.999) % 1, k = Math.floor(u * 3.999); return Math.abs(x - CX) < 40 + k * 92 + s * 150; };
const NB = 16, bins: Record<string, string[]> = {};
B.forEach((b) => { const nx = Math.floor((b.w - 14) / 20), ox = b.x + (b.w - nx * 20 + 8) / 2; for (let i = 0; i < nx; i++) for (let y = b.y + 22; y < 1060; y += 26) { const x = ox + i * 20, h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, q = h - Math.floor(h); const tr = inTree(x + 6, y + 8); const key = tr ? (q > 0.86 ? 'r' : q > 0.7 ? 'y' : 'g') + Math.floor(mod((y - 300) / 400 + q * 0.25) * NB) : (q > 0.9 ? 'd' : 'o') + Math.floor(q * 997) % 4; (bins[key] ??= []).push(`M${x.toFixed(1)} ${y.toFixed(1)}h12v16h-12z`); } });
const KEYS = Object.keys(bins).map((k) => ({k, d: bins[k].join('')}));
const C: Record<string, string> = {r: '#ff5f63', y: '#ffe28a', g: '#4fe39a', d: '#ffce8a', o: '#2b2f6b'};
export const X0008SkylineTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0a0b24">
      <defs><LG id="s" c={['#070822', '#1b1a52 .5', '#5a3478 .85', '#8d4a82']} /><RG id="g" c={['#66ffb4 0 .32', '#3fbf9a .5 .1', '#3fbf9a 1 0']} /><RG id="st" c={['#fff3c0 0 1', '#ffd36a .2 .6', '#ffd36a 1 0']} /><LG id="m" c={['#0a0b24 0 0', '#0a0b24 1 .75']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {rg(2, 130, (r, i) => <circle key={i} cx={r() * W} cy={r() ** 1.4 * 620} r={0.8 + r() * 1.7} fill="#fff" opacity={0.2 + 0.6 * (0.5 + 0.5 * wave(t, 2 + (i % 3), r()))} />)}
      {seq(26).map((i) => { const h = 150 + 120 * Math.abs(Math.sin(i * 2.3)); return <rect key={i} x={i * 76 - 10} y={880 - h} width={70} height={h + 220} fill="#2c2160" opacity={0.75} />; })}
      <ellipse cx={CX} cy={640} rx={760} ry={560} fill="url(#g)" opacity={0.85 + 0.15 * wave(t, 2)} />
      {B.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={b.w} height={H - b.y} fill={b.c} /><rect x={b.x} y={b.y} width={5} height={H - b.y} fill="#4a4a9a" opacity={0.4} />{b.top === 1 && <rect x={b.x + b.w * 0.3} y={b.y - 22} width={b.w * 0.4} height={22} fill={b.c} />}{b.top === 2 && <path d={`M${b.x + b.w / 2} ${b.y - 70}v70`} stroke={b.c} strokeWidth={5} />}{b.top === 2 && <circle cx={b.x + b.w / 2} cy={b.y - 72} r={4.5} fill="#ff6a6a" opacity={pulse(t * 5, 0.5, 0.2)} />}</g>)}
      {KEYS.map(({k, d}) => { const n = +k.slice(1), tr = 'ryg'.includes(k[0]); return <path key={k} d={d} fill={C[k[0]]} opacity={tr ? 0.42 + 0.58 * (0.5 + 0.5 * wave(t, 3, -n / NB)) : k[0] === 'd' ? 0.35 : 0.6} />; })}
      <circle cx={CX} cy={196} r={200} fill="url(#st)" opacity={0.6 + 0.2 * wave(t, 3)} /><path d={star(CX, 196, 54, 21)} fill="#fff1b8" />
      <rect y={820} width={W} height={260} fill="url(#m)" />
    </Svg>
  );
};
