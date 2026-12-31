import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Daerah kewangan di tepi sungai: gelombang gelap memadamkan tingkap menara demi menara, pantulan bergetar di air. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const BD = (() => { const r = mulberry32(17), o: {x: number; w: number; h: number; k: number; c: number; r: number; on: boolean[]; d: number}[] = []; let x = -20; while (x < 1920) { const w = 84 + Math.floor(r() * 5) * 14, ce = Math.exp(-(((x - 1100) / 520) ** 2)), h = 170 + ce * 400 * (0.5 + r() * 0.6) + r() * 90; const c = Math.floor((w - 16) / 14), rw = Math.floor((h - 30) / 20); o.push({x, w, h, k: Math.floor(r() * 4), c, r: rw, on: Array.from({length: c * rw}, () => r() > 0.36), d: x / 1920 * 0.42 + r() * 0.06}); x += w + 6 + r() * 14; } return o; })();
const BK = many(6, 30, (r, i) => ({x: i * 66 - 10, w: 60, h: 150 + r() * 260}));
const ST = many(3, 90, (r) => ({x: r() * W, y: r() * 420, s: 0.7 + r() * 1.6, p: r()}));
const BASE = 760;
const winPath = (b: typeof BD[number]) => { let s = ''; b.on.forEach((v, i) => { if (v) s += `M${(b.x + 9 + (i % b.c) * 14).toFixed(0)} ${(BASE - b.h + 20 + Math.floor(i / b.c) * 20).toFixed(0)}h8v11h-8z`; }); return s; };
const WP = BD.map(winPath);

export const W242DistrictBlackout: React.FC = () => {
  const t = useT();
  const li = (d: number) => { const a = 0.12 + d, b = 0.6 + d * 0.7, f = t > a && t < a + 0.03 ? (Math.sin(t * 1500 + d * 90) > 0 ? 0.9 : 0.2) : 0; return Math.max(1 - ss(a, a + 0.012, t) + ss(b, b + 0.05, t), f); };
  const tot = BD.reduce((a, b) => a + li(b.d), 0) / BD.length;
  return (
    <AbsoluteFill style={{background: '#081024'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#050a1c', '#0f2146 .6', '#2a4470')}{L('gw', 1, '#ffb45a 0 0', '#ffb45a 1 .5')}{L('wt', 1, '#0d1c3a', '#040814')}{L('b0', 0, '#1a2c50', '#0c1730')}{L('b1', 0, '#22365e', '#101d3a')}{G('mo', '#eaf2ff', '#cfdcf5 .3 .9', '#8fa9d9 .34 .35', '#8fa9d9 1 0')}
        </defs>
        <rect width={W} height={BASE} fill="url(#sk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#dfe9ff" opacity={(0.35 + 0.3 * wave(t, 2, s.p)) * (1.3 - tot * 0.8)} />)}<circle cx={330} cy={190} r={170} fill="url(#mo)" />
        <rect y={360} width={W} height={400} fill="url(#gw)" opacity={0.1 + tot * 0.55} />
        {BK.map((b, i) => <rect key={i} x={b.x} y={BASE - b.h} width={b.w} height={b.h} fill="#15264a" />)}
        {BD.map((b, i) => { const l = li(b.d), y = BASE - b.h; return <g key={i}>
          <rect x={b.x} y={y} width={b.w} height={b.h} fill={`url(#b${i % 2})`} />{b.k === 1 && <path d={`M${b.x} ${y}L${b.x + b.w * 0.5} ${y - 50}L${b.x + b.w} ${y}Z`} fill="#22365e" />}{b.k === 2 && <path d={`M${b.x + 18} ${y}v-28h${b.w - 36}v28zM${b.x + b.w / 2 - 2} ${y - 28}v-70h4v70z`} fill="#1a2c50" />}{b.k === 3 && <path d={`M${b.x} ${y}V${y - 40}L${b.x + b.w} ${y}Z`} fill="#22365e" />}<path d={`M${b.x + b.w - 3} ${y}V${BASE}`} stroke="#3a5488" strokeWidth={2} opacity={0.5} />
          <path d={WP[i]} fill={mix('#101c38', i % 4 === 2 ? '#bfe3ff' : '#ffc46a', l)} />
          {b.k === 2 && <circle cx={b.x + b.w / 2} cy={y - 98} r={5} fill="#ff4a4a" opacity={0.5 + 0.5 * wave(t, 5, i * 0.2)} />}</g>; })}
        <rect y={BASE - 6} width={W} height={20} fill="#0a1326" />{seq(33).map((i) => <circle key={i} cx={20 + i * 60} cy={BASE - 8} r={3.5} fill={mix('#1a2c50', '#ffe0a0', li(i / 33 * 0.42))} />)}
        <rect y={BASE + 12} width={W} height={330} fill="url(#wt)" />
        {BD.map((b, i) => { const l = li(b.d); return seq(9).map((q) => { const y = BASE + 24 + q * 32, wd = b.w * (0.75 - q * 0.04) * (0.7 + 0.3 * wave(t, 3, q * 0.21 + i * 0.13)); return <rect key={`${i}-${q}`} x={b.x + b.w / 2 - wd / 2 + wave(t, 2, q * 0.17 + i * 0.1) * 9} y={y} width={wd} height={8 + (i + q) % 3 * 3} rx={5} fill={i % 4 === 2 ? '#bfe3ff' : '#ffc46a'} opacity={l * (0.34 - q * 0.03) * Math.min(1, b.h / 420)} />; }); })}
        {seq(24).map((i) => <path key={i} d={`M${(i * 197) % 1920 + wave(t, 1, i * 0.13) * 50} ${BASE + 40 + (i * 53) % 270}h${80 + (i % 5) * 50}`} stroke="#5f80b8" strokeWidth={2.5} opacity={0.25} strokeLinecap="round" />)}
        <g transform={`translate(${380 + wave(t, 1) * 14} ${934 + wave(t, 2) * 4})`}><path d="M-120 0H130L96 38H-92Z" fill="#050912" /><path d="M-50 0V-34H56L72 0Z" fill="#0c1730" /><rect x={-34} y={-24} width={22} height={14} fill="#ffc46a" /><rect x={0} y={-24} width={22} height={14} fill="#ffc46a" /><path d="M10 -34V-76" stroke="#0c1730" strokeWidth={5} /><circle cx={10} cy={-78} r={5} fill="#ff4a4a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
