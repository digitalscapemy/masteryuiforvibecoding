import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** nombor rumah logam 2028 di bawah lampu beranda: rama-rama malam mengelilingi lampu. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(820, 400, 170, 290, 76, 3, 0.47), D = dp(Y.flat());
const BR = rep(19 * 22, (i) => { const r = Math.floor(i / 22), k = ((i * 7919) % 97) / 97; return {x: (i % 22) * 92 - (r % 2) * 46 - 20, y: r * 60 - 10, k}; });

export const N0816PorchNumberYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#e9e6df'}}>
      <Cv d={(c) => {
c.fillStyle = '#b9b5ac'; c.fillRect(0, 0, W, H); for (const b of BR) { c.fillStyle = mix('#dedad1', '#f2efe8', b.k); c.fillRect(b.x, b.y, 87, 55); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(b.x, b.y, 87, 3); c.fillStyle = 'rgba(120,112,98,.28)'; c.fillRect(b.x, b.y + 51, 87, 4); c.fillStyle = 'rgba(120,112,98,.14)'; c.fillRect(b.x + ((b.k * 900) % 60), b.y + 14 + ((b.k * 500) % 24), 17, 4); }
const n = c.createLinearGradient(0, 0, 0, H); n.addColorStop(0, 'rgba(20,24,48,.42)'); n.addColorStop(0.5, 'rgba(20,24,48,.56)'); n.addColorStop(1, 'rgba(12,14,32,.84)'); c.fillStyle = n; c.fillRect(0, 0, W, H);
const f = 0.94 + 0.06 * Math.sin(TAU * t * 5) * Math.sin(TAU * t * 3); c.globalCompositeOperation = 'lighter'; c.save(); c.translate(820, 230); c.scale(1, 0.86); rg(c, 0, 210, 860, [[0, `rgba(255,190,96,${0.7 * f})`], [0.35, `rgba(255,170,80,${0.36 * f})`], [1, 'rgba(255,150,60,0)']]); c.restore(); c.globalCompositeOperation = 'source-over';
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="m" s="#3a3d44 #121317" /><LG id="b" s="#fff9df #ffd98a" /></defs>
<g fill="none" strokeLinecap="butt" strokeLinejoin="round">{rep(9, (i) => <path key={i} d={D} stroke="#2a1a10" strokeWidth={42} opacity={0.085} transform={`translate(${i * 0.6} ${16 + i * 7})`} />)}<path d={D} stroke="#0a0a0c" strokeWidth={42} transform="translate(0 9)" /><path d={D} stroke="url(#m)" strokeWidth={42} /><path d={D} stroke="#ffcf8a" strokeWidth={4} transform="translate(0 -18)" opacity={0.75} /></g>
<g transform="translate(820 190)"><rect x={-70} y={-96} width={140} height={34} rx={8} fill="url(#m)" /><path d="M-9 -66V-30H9V-66Z" fill="#1c1e23" /><path d="M-30 -34H30C44 -34 120 20 150 60H-150C-120 20 -44 -34 -30 -34Z" fill="url(#m)" /><path d="M-150 60H150V70H-150Z" fill="#4a4e57" /><path d="M-40 70H40C40 104 22 124 0 124S-40 104 -40 70Z" fill="url(#b)" /><Gw x={0} y={96} r={210} c="#fff0b8" o={0.9} /></g>
{[[1, 0, 210, 74, 1], [2, 0.3, 330, 120, 0.8], [1, 0.6, 150, 100, 0.7], [3, 0.15, 260, 60, 0.6]].map(([k, p, rx, ry, s], i) => { const a = TAU * (t * k * (i % 2 ? -1 : 1) + p), x = 820 + Math.cos(a) * rx, y = 320 + Math.sin(a * 2) * ry * 0.6 + Math.sin(a) * ry * 0.5, w = Math.abs(Math.sin(TAU * (t * 60 + p))) * 0.7 + 0.3, r = (Math.atan2(Math.cos(a * 2), -Math.sin(a)) * 180) / Math.PI; return <g key={i} transform={`translate(${x} ${y}) rotate(${r + 90}) scale(${s})`}>{[-1, 1].map((q) => <g key={q} transform={`scale(${q * w} 1)`}><path d="M0 -6C20 -44 64 -46 70 -22C74 0 40 10 0 6Z" fill="#e6d3ae" /><path d="M0 4C26 4 48 18 42 36C34 50 10 34 0 12Z" fill="#cdb488" /><circle cx={44} cy={-20} r={6} fill="#8a6a44" /></g>)}<ellipse rx={6} ry={21} fill="#8a6a44" /><path d="M-2 -20C-8 -34 -14 -38 -20 -40M2 -20C8 -34 14 -38 20 -40" stroke="#8a6a44" strokeWidth={3} fill="none" /></g>; })}
<g transform="translate(1620 1080)"><path d="M-150 0L-120 -210H120L150 0Z" fill="#2b2f38" /><path d="M-134 -220H134V-184H-134Z" fill="#3a3f4a" />{rep(15, (i) => <path key={i} d={`M0 -200C${(i - 7) * 20} ${-320 - (i % 3) * 30} ${(i - 7) * 36} ${-400 - (i % 4) * 26} ${(i - 7) * 47 + 12 * wave(t, 1, i * 0.08)} ${-430 + Math.abs(i - 7) * 26 - (i % 3) * 30}`} stroke={i % 2 ? '#2f5240' : '#3f6b52'} strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
