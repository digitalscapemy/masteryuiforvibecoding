import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lejar gergasi di atas meja: halaman kertas berbelok satu demi satu, bar biru bertukar bar merah yang makin panjang. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const FI = many(4, 300, (r) => ({x: r() * W, y: r() * H, l: 6 + r() * 22, a: r() * 360, o: 0.08 + r() * 0.2}));
const BX = 1140, TOP = 170, BOT = 950, PW = 620, NP = 4;
const row = (p: number) => many(p + 40, 9, (r, i) => ({w: 90 + r() * 180, n: 60 + r() * 120, red: (i + p) % 3 !== 0, s: r()}));
const ROWS = seq(NP).map(row);
const torn = (seed: number, w: number, h: number) => { const r = mulberry32(seed); let s = 'M0 0'; for (let i = 1; i <= 20; i++) s += `L${w * i / 20} ${(r() - 0.5) * 7}`; for (let i = 1; i <= 20; i++) s += `L${w + (r() - 0.5) * 7} ${h * i / 20}`; for (let i = 19; i >= 0; i--) s += `L${w * i / 20} ${h + (r() - 0.5) * 7}`; for (let i = 19; i > 0; i--) s += `L${(r() - 0.5) * 7} ${h * i / 20}`; return s + 'Z'; };

export const W236LedgerFlip: React.FC = () => {
  const t = useT();
  const T = t * NP, cur = Math.floor(T), u = ss(0.12, 0.88, fr(T)), th = u * Math.PI, cs = Math.cos(th), lift = Math.sin(th);
  const pg = (i: number) => ROWS[((i % NP) + NP) % NP];
  const Page = ({d, side, sx, sh}: {d: ReturnType<typeof row>; side: number; sx: number; sh: number}) => { const X = (v: number) => BX + side * v * sx, Y = (v: number, y: number) => y - sh * Math.sin(Math.min(1, v / PW) * Math.PI * 0.5) * (1 - 0.35 * (y - TOP) / (BOT - TOP)); const q = (v0: number, v1: number, y0: number, y1: number, f: string, o = 1) => <path d={pth([[X(v0), Y(v0, y0)], [X((v0 + v1) / 2), Y((v0 + v1) / 2, y0)], [X(v1), Y(v1, y0)], [X(v1), Y(v1, y1)], [X((v0 + v1) / 2), Y((v0 + v1) / 2, y1)], [X(v0), Y(v0, y1)]])} fill={f} opacity={o} />;
    return <g>{seq(8).map((i) => <g key={i}>{q(i * PW / 8 - 1, (i + 1) * PW / 8 + 1, TOP, BOT, mix('#e9d9b6', '#fff8e6', side > 0 ? 0.35 + i * 0.09 : 1 - i * 0.07))}</g>)}{seq(13).map((i) => <g key={i}>{q(40, PW - 30, TOP + 84 + i * 53, TOP + 87 + i * 53, '#9fb8c9', 0.7)}</g>)}{[180, 420].map((v) => <g key={v}>{q(v, v + 4, TOP + 30, BOT - 30, '#d98a7a', 0.7)}</g>)}
      {d.map((r, i) => <g key={i}>{q(56, 56 + r.n * 0.6, TOP + 100 + i * 76, TOP + 122 + i * 76, '#3a4a5c', 0.8)}{q(200, 200 + r.w, TOP + 100 + i * 76, TOP + 124 + i * 76, r.red ? '#c9352b' : '#2f5f8f')}{q(440, 440 + r.n * 0.8, TOP + 100 + i * 76, TOP + 122 + i * 76, r.red ? '#e07a6a' : '#7fa4c4')}</g>)}{q(200, 560, TOP + 30, TOP + 56, '#3a4a5c', 0.85)}</g>; };
  return (
    <AbsoluteFill style={{background: '#b98a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('tb', 2, '#c79a68', '#a97a4c .6', '#8a5f38')}{L('sp', 0, '#3a2a1c 0 0', '#3a2a1c .5 .5', '#3a2a1c 1 0')}{G('vg', '#2a1a0c .55 0', '#2a1a0c 1 .55')}{G('sd', '#2a1608 0 .6', '#2a1608 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{FI.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} ${f.l / 3} ${f.l} 0`} stroke={i % 2 ? '#5f3d20' : '#f0cf9a'} strokeWidth={2} fill="none" opacity={f.o} />)}
        <g transform="translate(70 640) rotate(-9)"><path d={torn(3, 330, 260)} fill="#3a2410" opacity={0.3} transform="translate(10 14)" /><path d={torn(3, 330, 260)} fill="#2f5f8f" /><path d={torn(5, 280, 210)} fill="#e9d9b6" transform="translate(26 24)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 44} y={190 - (5 - i) * 24} width={30} height={(5 - i) * 24} fill={i > 2 ? '#c9352b' : '#2f5f8f'} />)}</g>
        <g transform={`translate(330 930) rotate(${-24 + wave(t, 1) * 1.2})`}><path d="M-10 14H300" stroke="#3a2410" strokeWidth={20} opacity={0.3} strokeLinecap="round" /><path d="M0 0H250" stroke="#c9352b" strokeWidth={24} strokeLinecap="round" /><path d="M0 -6H250" stroke="#f08a7a" strokeWidth={6} /><path d="M250 -12L304 0L250 12Z" fill="#e9d9b6" /><path d="M288 -4L304 0L288 4Z" fill="#2a1a0c" /></g>
        <rect x={BX - PW - 34} y={TOP - 20} width={PW * 2 + 68} height={BOT - TOP + 56} rx={16} fill="#2a1608" opacity={0.4} transform="translate(12 20)" /><rect x={BX - PW - 28} y={TOP - 22} width={PW * 2 + 56} height={BOT - TOP + 48} rx={14} fill="#7a2f28" /><rect x={BX - PW - 28} y={TOP - 22} width={PW * 2 + 56} height={BOT - TOP + 48} rx={14} fill="none" stroke="#d9a04a" strokeWidth={4} strokeDasharray="16 10" opacity={0.7} />
        {seq(5).map((i) => <rect key={i} x={BX - PW - 14 + i * 3} y={TOP + 14 - i * 3} width={PW * 2 + 28 - i * 6} height={BOT - TOP} fill={i % 2 ? '#d9c79e' : '#f3e6c8'} />)}
        <Page d={pg(cur * 1)} side={-1} sx={1} sh={14} /><Page d={pg(cur + 1)} side={1} sx={1} sh={14} />
        {cs > 0 && <ellipse cx={BX + PW * 0.5 * cs} cy={(TOP + BOT) / 2} rx={PW * 0.6} ry={420} fill="url(#sd)" opacity={lift * 0.6} />}
        <Page d={cs > 0 ? pg(cur) : pg(cur + 1)} side={cs > 0 ? 1 : -1} sx={Math.max(0.002, Math.abs(cs))} sh={14 + lift * 150} />
        <rect x={BX - 70} y={TOP - 14} width={140} height={BOT - TOP + 14} fill="url(#sp)" opacity={0.7} /><path d={`M${BX + 30} ${TOP - 20}V${BOT + 70}l-13 -20l-13 20V${TOP - 20}Z`} fill="#c9352b" />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
