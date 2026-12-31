import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Telefon dengan grid app: jangkitan merah merebak antara app, kemudian imbasan hijau membersihkannya. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const COLS = ['#ffb84d', '#4fc3f7', '#7ee0a1', '#f48fb1', '#9fa8ff', '#ffd54f', '#80deea', '#ce93d8'];
const S = 92, GX = 112, GY = 128;
const tiles = Array.from({length: 24}, (_, i) => ({i, c: i % 4, r: Math.floor(i / 4), x: 56 + (i % 4) * GX, y: 120 + Math.floor(i / 4) * GY}));
const SRC = {c: 1, r: 3};
const delay = (c: number, r: number) => Math.hypot(c - SRC.c, r - SRC.r) / 4.2;

const Glyph: React.FC<{k: number}> = ({k}) => {
  const p = {fill: 'none', stroke: '#fff', strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (k % 12) {
    case 0: return <path d="M-20 -14H20V12H-4L-14 22V12H-20Z" {...p} />;
    case 1: return <><rect x={-22} y={-14} width={44} height={30} rx={7} {...p} /><circle r={8} cy={1} {...p} /></>;
    case 2: return <path d="M-22 -12H22V14H-22ZM-22 -12L0 6L22 -12" {...p} />;
    case 3: return <><circle r={20} {...p} /><path d="M0 -11V0L8 7" {...p} /></>;
    case 4: return <path d="M-16 18V-14L16 -20V12M-16 18a7 6 0 1 1 -1 -1M16 12a7 6 0 1 1 -1 -1" {...p} />;
    case 5: return <path d="M0 22C-24 -4 -14 -22 0 -22S24 -4 0 22ZM-5 -6a5 5 0 1 1 1 3" {...p} />;
    case 6: return <path d="M-20 18V2M-7 18V-10M7 18V-2M20 18V-18" {...p} />;
    case 7: return <path d="M0 18C-30 -2 -18 -22 0 -8C18 -22 30 -2 0 18Z" {...p} />;
    case 8: return <path d="M-20 -6L0 -22L20 -6V18H-20ZM-6 18V4H6V18" {...p} />;
    case 9: return <path d="M-18 12A14 14 0 0 1 -12 -12A16 16 0 0 1 16 -8A11 11 0 0 1 18 12Z" {...p} />;
    case 10: return <path d="M-14 -18L18 0L-14 18Z" {...p} />;
    default: return <path d="M-20 -14H-8L-3 -8H20V16H-20Z" {...p} />;
  }
};
const Bug: React.FC = () => (
  <g stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none">
    <path d="M-14 -4L-27 -12M-14 6H-29M-13 14L-26 24M14 -4L27 -12M14 6H29M13 14L26 24M-7 -17L-13 -27M7 -17L13 -27" />
    <ellipse cy={5} rx={14} ry={19} fill="#fff" stroke="none" /><path d="M0 -8V22" stroke="#c4123a" strokeWidth={4} /><circle cy={-15} r={9} fill="#fff" stroke="none" />
  </g>
);

export const Y301PhoneInfection: React.FC = () => {
  const t = useT(), r = mulberry32(9);
  const scan = ss(0.66, 0.9, t), scanY = 60 + 860 * (1 - scan);
  const inf = (c: number, rr: number) => { const d = delay(c, rr) * 0.5, y = 120 + rr * GY; return ss(0.05 + d, 0.13 + d, t) * (1 - ss(y + 70, y - 10, scanY) * (scan > 0 ? 1 : 0)); };
  const total = tiles.reduce((s, q) => s + inf(q.c, q.r), 0) / 24;
  return (
    <AbsoluteFill style={{background: '#2b1750'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.7" cy="0.45" r="0.85"><stop offset="0" stopColor="#7a4fd0" /><stop offset="0.5" stopColor="#4a2a92" /><stop offset="1" stopColor="#22103f" /></radialGradient>
          <radialGradient id="red"><stop offset="0" stopColor="#ff2f5b" stopOpacity="0.75" /><stop offset="1" stopColor="#ff2f5b" stopOpacity="0" /></radialGradient>
          <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22264d" /><stop offset="1" stopColor="#12132c" /></linearGradient>
          <linearGradient id="body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6f2ff" /><stop offset="0.5" stopColor="#b9aee0" /><stop offset="1" stopColor="#6d5ca8" /></linearGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5dffb1" stopOpacity="0.9" /><stop offset="1" stopColor="#5dffb1" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0d0522" stopOpacity="0.7" /><stop offset="1" stopColor="#0d0522" stopOpacity="0" /></radialGradient>
          <clipPath id="cp"><rect x={22} y={22} width={516} height={896} rx={54} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[620, 500, 380].map((q, i) => <circle key={q} cx={1330} cy={520} r={q + wave(t, 1, i * 0.2) * 14} fill="#b48cff" opacity={0.07} />)}
        {Array.from({length: 22}, (_, i) => { const x = 60 + r() * 1800, y = 60 + r() * 960, s = 8 + r() * 22, p = r(); return <rect key={i} x={-s} y={-s} width={2 * s} height={2 * s} rx={s * 0.4} fill={COLS[i % 8]} opacity={0.16} transform={`translate(${x} ${y + wave(t, 1, p) * 26}) rotate(${wave(t, 1, p + 0.3) * 24})`} />; })}
        <circle cx={1330} cy={540} r={700} fill="url(#red)" opacity={total * (0.55 + 0.15 * wave(t, 6))} />
        <ellipse cx={1330} cy={1030} rx={430} ry={46} fill="url(#sh)" />
        <g transform={`translate(1330 ${536 + wave(t, 1) * 8}) rotate(7) translate(-280 -470)`}>
          <rect x={14} y={18} width={560} height={940} rx={74} fill="#1a0c38" opacity={0.55} />
          <rect width={560} height={940} rx={74} fill="url(#body)" /><rect x={10} y={10} width={540} height={920} rx={66} fill="#0b0a1c" />
          <g clipPath="url(#cp)">
            <rect x={22} y={22} width={516} height={896} fill="url(#scr)" />
            <path d="M22 640C200 560 360 720 538 600V918H22Z" fill="#3b3f86" opacity={0.35} />
            {/* urat jangkitan */}
            {tiles.map((q) => [[1, 0], [0, 1]].map(([dc, dr]) => {
              const c2 = q.c + dc, r2 = q.r + dr; if (c2 > 3 || r2 > 5) return null;
              const a = Math.min(inf(q.c, q.r), inf(c2, r2)), k = (q.i % 3 - 1) * 16;
              const x = q.x + S / 2, y = q.y + S / 2, x2 = x + dc * GX, y2 = y + dr * GY;
              return <g key={`${q.i}-${dc}`} opacity={a}><path d={`M${x} ${y}Q${(x + x2) / 2 + dr * k} ${(y + y2) / 2 + dc * k} ${x2} ${y2}`} stroke="#ff2f5b" strokeWidth={11} fill="none" /><path d={`M${x} ${y}Q${(x + x2) / 2 + dr * k} ${(y + y2) / 2 + dc * k} ${x2} ${y2}`} stroke="#ffd0d8" strokeWidth={4} fill="none" strokeDasharray="10 20" strokeDashoffset={-t * 600} /></g>;
            }))}
            {tiles.map((q) => {
              const a = inf(q.c, q.r), pop = 1 + 0.16 * Math.sin(Math.PI * a) + a * 0.05 * wave(t, 8, q.i * 0.13);
              return (
                <g key={q.i} transform={`translate(${q.x + S / 2} ${q.y + S / 2}) scale(${pop}) rotate(${a * wave(t, 10, q.i * 0.3) * 4})`}>
                  <rect x={-S / 2} y={-S / 2} width={S} height={S} rx={25} fill={COLS[(q.i * 5 + q.r) % 8]} /><path d={`M${-S / 2} 0V-21A25 25 0 0 1 -21 ${-S / 2}H21A25 25 0 0 1 ${S / 2} -21V0Q0 22 ${-S / 2} 0Z`} fill="#fff" opacity={0.2} />
                  <g opacity={1 - a}><Glyph k={q.i} /></g>
                  <g opacity={a}><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={25} fill="#d3143f" /><rect x={-S / 2 + 4} y={-S / 2 + 4} width={S - 8} height={S - 8} rx={22} fill="none" stroke="#ff8a9f" strokeWidth={3} /><g transform={`translate(0 -2) rotate(${wave(t, 6, q.i * 0.2) * 9})`}><Bug /></g></g>
                </g>
              );
            })}
            {scan > 0.001 && scan < 0.999 && <g opacity={Math.min(1, Math.sin(Math.PI * scan) * 4)}><rect x={22} y={scanY} width={516} height={150} fill="url(#sc)" opacity={0.55} /><rect x={22} y={scanY - 4} width={516} height={8} fill="#c9ffe4" /></g>}
            <rect x={210} y={40} width={140} height={34} rx={17} fill="#05050f" />
            <path d="M22 22H330L120 918H22Z" fill="#fff" opacity={0.045} />
          </g>
          <rect x={-6} y={210} width={8} height={90} rx={4} fill="#d9d0f5" /><rect x={558} y={250} width={8} height={130} rx={4} fill="#57468f" />
        </g>
        {/* spora keluar dari app punca */}
        {Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU + 0.4, k = (t * 2 + i / 18 * 5) % 1, d = 300 + k * 330; return <circle key={i} cx={1330 + Math.cos(a) * d} cy={540 + Math.sin(a) * d * 0.95} r={(4 + (i % 3) * 3) * Math.sin(Math.PI * k)} fill="#ff5c7d" opacity={total * 0.9} />; })}
        <circle cx={1330} cy={540} r={440 + 160 * ((t * 3) % 1)} fill="none" stroke="#5dffb1" strokeWidth={5} opacity={pulse(t, 0.93, 0.05) * (1 - ((t * 3) % 1))} />
      </svg>
    </AbsoluteFill>
  );
};
