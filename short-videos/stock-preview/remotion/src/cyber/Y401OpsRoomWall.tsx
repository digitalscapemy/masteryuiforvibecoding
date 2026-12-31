import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Bilik operasi: dinding skrin melengkung, kandungan dipetakan ke permukaan, dua baris meja dengan kerusi kosong. */
const P = (u: number, v: number): [number, number] => {
  const hh = 168 + 112 * u * u;
  return [960 + u * 905 * (1 + 0.1 * u * u), 470 + 14 * u * u + (v - 0.5) * 2 * hh];
};
const poly = (pts: [number, number][], close = false) => 'M' + pts.map(([u, v]) => P(u, v).map((n) => n.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : '');
const quad = (u0: number, v0: number, u1: number, v1: number) => {
  const p: [number, number][] = [], n = 6;
  for (let i = 0; i <= n; i++) p.push([u0 + ((u1 - u0) * i) / n, v0]);
  for (let i = n; i >= 0; i--) p.push([u0 + ((u1 - u0) * i) / n, v1]);
  return poly(p, true);
};
const COLS = [-1, -0.7, -0.42, -0.16, 0.16, 0.42, 0.7, 1];
const SCREENS = COLS.slice(0, -1).flatMap((c, i) => (i === 3 ? [{u0: c, u1: COLS[i + 1], v0: 0, v1: 1, k: 9}] : [0, 1].map((r) => ({u0: c, u1: COLS[i + 1], v0: r * 0.5, v1: r * 0.5 + 0.5, k: (i * 2 + r * 3) % 5}))));
const ALERT = 8;

const Screen: React.FC<{s: (typeof SCREENS)[number]; i: number; t: number}> = ({s, i, t}) => {
  const g = 0.012, U = (x: number) => s.u0 + g + (s.u1 - s.u0 - 2 * g) * x, V = (y: number) => s.v0 + 0.02 + (s.v1 - s.v0 - 0.04) * y;
  const r = mulberry32(i * 77 + 5), hot = i === ALERT, a = hot ? '#ff5a4d' : i % 3 ? '#4fd8e0' : '#7fb4ff', b = hot ? '#ffb3a3' : '#c9f6ff';
  const pt = (x: number, y: number) => P(U(x), V(y)), line = (f: (x: number) => number, n = 40) => poly(Array.from({length: n + 1}, (_, k) => [U(0.06 + (0.88 * k) / n), V(f(k / n))]));
  return (
    <g>
      <path d={quad(U(0), V(0), U(1), V(1))} fill={hot ? 'url(#scrHot)' : 'url(#scr)'} stroke={a} strokeOpacity={0.5} strokeWidth={2} />
      {hot && <path d={quad(U(0), V(0), U(1), V(1))} fill="#ff4438" opacity={0.18 + 0.3 * (0.5 + 0.5 * wave(t, 5))} />}
      <path d={quad(U(0.05), V(0.07), U(0.34), V(0.115))} fill={b} opacity={0.75} />
      <path d={quad(U(0.82), V(0.07), U(0.94), V(0.115))} fill={a} opacity={0.5 + 0.4 * wave(t, 3, i * 0.17)} />
      {s.k === 0 && <>
        {[0.35, 0.55, 0.75].map((y) => <path key={y} d={line(() => y, 6)} stroke={a} strokeOpacity={0.2} strokeWidth={1.5} fill="none" />)}
        <path d={line((x) => 0.6 - 0.14 * wave(t, 2, -x * 2) - 0.09 * wave(t, 5, -x * 5 + i) - 0.05 * wave(t, 8, -x * 9))} stroke={b} strokeWidth={3} fill="none" />
        <path d={line((x) => 0.72 - 0.1 * wave(t, 3, -x * 3 + 0.3))} stroke={a} strokeWidth={2.5} fill="none" opacity={0.7} />
      </>}
      {s.k === 1 && Array.from({length: 11}, (_, k) => { const p = r(), h = 0.2 + 0.24 * (1 + wave(t, 1 + Math.floor(r() * 3), p)); return <path key={k} d={quad(U(0.07 + k * 0.08), V(0.9 - h), U(0.07 + k * 0.08 + 0.05), V(0.9))} fill={k % 4 === 2 ? b : a} opacity={0.75} />; })}
      {s.k === 2 && [0.17, 0.12, 0.07].map((q, k) => { const [cx, cy] = pt(0.36, 0.56), R = q * 400, n = TAU * R; return <g key={k}><circle cx={cx} cy={cy} r={R} stroke={a} strokeOpacity={0.2} strokeWidth={9} fill="none" /><circle cx={cx} cy={cy} r={R} stroke={k ? a : b} strokeWidth={9} fill="none" strokeDasharray={`${n * (0.5 + 0.2 * wave(t, 1, k * 0.3))} ${n}`} transform={`rotate(${360 * t * (k % 2 ? -1 : 1)} ${cx} ${cy})`} /></g>; })}
      {s.k === 2 && [0.35, 0.5, 0.65, 0.8].map((y, k) => <path key={y} d={quad(U(0.68), V(y), U(0.78 + 0.08 * (1 + wave(t, 2, k * 0.21))), V(y + 0.05))} fill={a} opacity={0.7} />)}
      {s.k === 3 && Array.from({length: 9}, (_, k) => { const y = 0.24 + (((k / 9 + t * 2) % 1) * 0.68), w = 0.25 + ((k * 37) % 50) / 90; return <path key={k} d={quad(U(0.07), V(y), U(0.07 + w), V(y + 0.035))} fill={k === 4 ? b : a} opacity={0.75 * Math.min(1, (y - 0.24) * 14, (0.92 - y) * 14)} />; })}
      {s.k === 4 && (() => { const n = Array.from({length: 9}, () => pt(0.12 + r() * 0.76, 0.28 + r() * 0.6)); return <>{n.map((p, k) => k > 0 && <path key={k} d={`M${p}L${n[(k * 3) % k || 0]}`} stroke={a} strokeOpacity={0.5} strokeWidth={2} />)}{n.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={6 + 4 * pulse(t * 2, k / 9, 0.12)} fill={k % 3 ? a : b} />)}</>; })()}
      {s.k === 9 && (() => {
        const [cx, cy] = pt(0.5, 0.52);
        return <g>
          {Array.from({length: 11}, (_, k) => { const la = -75 + k * 15, y = cy + 118 * Math.sin((la * Math.PI) / 180), rx = 118 * Math.cos((la * Math.PI) / 180); return <ellipse key={k} cx={cx} cy={y} rx={rx} ry={rx * 0.16} stroke="#3aa7c2" strokeOpacity={0.45} strokeWidth={1.4} fill="none" />; })}
          {Array.from({length: 8}, (_, k) => { const an = Math.PI * (k / 8 + t); return <ellipse key={k} cx={cx} cy={cy} rx={Math.abs(118 * Math.cos(an))} ry={118} stroke="#6fe0ee" strokeOpacity={0.5} strokeWidth={1.6} fill="none" />; })}
          {Array.from({length: 26}, () => { const la = (r() - 0.5) * 2.4, lo = TAU * (r() + t), z = Math.cos(la) * Math.cos(lo), red = r() > 0.75; return z > 0 && <circle key={lo - TAU * t} cx={cx + 118 * Math.cos(la) * Math.sin(lo)} cy={cy + 118 * Math.sin(la)} r={2 + 4 * z} fill={red ? '#ff6a58' : '#d8fbff'} opacity={z} />; })}
          <circle cx={cx} cy={cy} r={138} stroke="#4fd8e0" strokeWidth={3} strokeDasharray="46 12.2" fill="none" transform={`rotate(${120 * t} ${cx} ${cy})`} strokeOpacity={0.7} />
        </g>;
      })()}
    </g>
  );
};

const Chair: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
    <path d="M-8 60L-10 128H10L8 60Z" fill="#05090f" /><path d="M-58 136C-40 118 40 118 58 136L52 142C30 130 -30 130 -52 142Z" fill="#05090f" />
    <path d="M-62 34C-64 60 -40 70 0 70C40 70 64 60 62 34Z" fill="#0b1522" />
    <path d="M-72 -4H-60V34H-66ZM72 -4H60V34H66Z" fill="#0a121d" /><path d="M-82 -6H-56M82 -6H56" stroke="#4aa0b5" strokeWidth={8} strokeLinecap="round" />
    <path d="M-56 -78L-46 44H46L56 -78Q0 -92 -56 -78Z" fill="#0d3040" fillOpacity={0.55} stroke="#0b1522" strokeWidth={13} strokeLinejoin="round" />
    {[-58, -38, -18, 2, 22].map((v) => <path key={v} d={`M${-50 + (v + 58) * 0.09} ${v}H${50 - (v + 58) * 0.09}`} stroke="#050a12" strokeWidth={7} />)}
    <path d="M-59 -80Q0 -96 59 -80" stroke="#69c9dc" strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);
const Monitor: React.FC<{x: number; y: number; s: number; k: number; t: number}> = ({x, y, s, k, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8 0V22H8V0Z" fill="#04070c" /><rect x={-70} y={-78} width={140} height={80} rx={5} fill="#04070c" /><rect x={-64} y={-72} width={128} height={68} fill="#0d3a52" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-56} y={-64 + i * 12} width={28 + 32 * (1 + wave(t, 1 + ((i + k) % 3), k * 0.21 + i * 0.13))} height={5} fill={(i + k) % 4 ? '#5fd3e6' : '#ffd08a'} opacity={0.85} />)}
  </g>
);

export const Y401OpsRoomWall: React.FC = () => {
  const t = useT(), red = 0.5 + 0.5 * wave(t, 5);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#050a13'}}>
      <defs>
        <linearGradient id="ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060b15" /><stop offset="1" stopColor="#0e2334" /></linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123348" /><stop offset="0.4" stopColor="#0a1826" /><stop offset="1" stopColor="#04070d" /></linearGradient>
        <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c3047" /><stop offset="1" stopColor="#071b2c" /></linearGradient>
        <linearGradient id="scrHot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1418" /><stop offset="1" stopColor="#2c0a10" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#58d7ea" stopOpacity="0.42" /><stop offset="1" stopColor="#58d7ea" stopOpacity="0" /></radialGradient>
        <radialGradient id="rglow"><stop offset="0" stopColor="#ff4b3e" stopOpacity="0.6" /><stop offset="1" stopColor="#ff4b3e" stopOpacity="0" /></radialGradient>
        <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a5a70" /><stop offset="0.12" stopColor="#10283a" /><stop offset="1" stopColor="#060d17" /></linearGradient>
      </defs>
      <rect width={W} height={720} fill="url(#ceil)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 - i * 60} ${46 + i * 52}Q960 ${176 + i * 26} ${W + 60 + i * 60} ${46 + i * 52}`} stroke="#3c7d95" strokeOpacity={0.5 - i * 0.12} strokeWidth={5 - i} fill="none" />)}
      {Array.from({length: 9}, (_, i) => { const x = 160 + i * 200, y = 96 + 62 * (1 - ((x - 960) / 960) ** 2); return <g key={i}><ellipse cx={x} cy={y} rx={34} ry={6} fill="#bff3ff" opacity={0.75} /></g>; })}
      <ellipse cx={960} cy={470} rx={1150} ry={430} fill="url(#glow)" />
      <path d={quad(-1.02, -0.04, 1.02, 1.04)} fill="#03070d" />
      {SCREENS.map((s, i) => <Screen key={i} s={s} i={i} t={t} />)}
      <path d={`M0 760Q960 640 1920 760V1080H0Z`} fill="url(#floor)" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 110} 690L${960 + (i - 6) * 330} 1080`} stroke="#5cc7dd" strokeOpacity={0.09} strokeWidth={2} />)}
      <ellipse cx={960} cy={740} rx={760} ry={90} fill="url(#glow)" />
      <ellipse cx={1290} cy={760} rx={330} ry={110} fill="url(#rglow)" opacity={0.25 + 0.6 * red} />
      <path d="M330 772Q960 716 1590 772L1610 838Q960 776 310 838Z" fill="url(#desk)" />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <Monitor key={i} x={960 + i * 136} y={744 + i * i * 2.2} s={0.72} k={i + 4} t={t} />)}
      {[-3, -1, 1, 3].map((i) => <Chair key={i} x={960 + i * 170} y={838 + i * i * 2.6} s={0.72} a={wave(t, 1, i * 0.2) * 1.4} />)}
      <path d="M-40 960Q960 862 1960 960L1990 1080H-70Z" fill="url(#desk)" />
      {[-6, -5, -3, -2, 0, 1, 3, 4, 6].map((i, k) => <Monitor key={i} x={960 + i * 162} y={906 + i * i * 1.9} s={1.06} k={k} t={t} />)}
      {[-2, -0.75, 0.9, 2.05].map((i, k) => <Chair key={k} x={960 + i * 380} y={1012 + i * i * 8} s={1.25} a={wave(t, 1, k * 0.3 + 0.1) * 1.6} />)}
    </svg>
  );
};
