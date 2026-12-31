import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Minimal: jalur palang abstrak tergantung rapi, kemudian jatuh meregang menjadi hujan garis; beberapa jalur merah. */
const B = (() => { const r = mulberry32(14), o: {x: number; w: number; c: number; p: number; d: number}[] = []; let x = 150; while (x < 1180) { const w = [6, 6, 12, 12, 18, 26][Math.floor(r() * 6)]; o.push({x, w, c: r() > 0.88 ? 1 : 0, p: r(), d: r()}); x += w + [7, 7, 13, 20][Math.floor(r() * 4)]; } return o; })();
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
export const W491BarcodeFall: React.FC = () => {
  const t = useT(), Y0 = 220, HH = 560;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e4e6ea" /></linearGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1c22" /><stop offset="1" stopColor="#3a3c46" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3d2e" /><stop offset="1" stopColor="#c81f1a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={930} width={W} height={150} fill="#d5d8de" /><rect y={930} width={W} height={5} fill="#fff" />
      {B.map((b, i) => { const st = 0.06 + ((b.x - 150) / 1030) * 0.3 + b.p * 0.1, u = (t - st) / 0.26, back = (t - 0.78 - b.d * 0.08) / 0.12; let y = Y0, h = HH, o = 1; if (u > 0) { const f = Math.min(1, u), top = f < 0.35 ? 0 : ((f - 0.35) / 0.65) ** 2, bot = f * f; y = Y0 + top * (1080 - Y0 + 40); h = Y0 + HH + bot * (1080 - Y0 - HH + 260) - y; } if (back > 0) { const k = ez(back); y = Y0; h = HH * k; o = 1; } else if (u >= 1) return null; if (h < 1) return null; const wd = u > 0 && back <= 0 ? b.w * (1 - 0.55 * Math.min(1, u)) : b.w, sw = u <= 0 || back >= 1 ? wave(t, 2, b.x / 900) * 3 : 0; return <g key={i}><rect x={b.x + 9 + (b.w - wd) / 2} y={y + 12} width={wd} height={Math.min(h, 1080)} fill="#9aa0ad" opacity={0.22 * o} rx={2} /><rect x={b.x + (b.w - wd) / 2} y={y - sw} width={wd} height={h + sw * 2} fill={b.c ? 'url(#r)' : 'url(#k)'} rx={2} opacity={o} /></g>; })}
      {/* percikan bila mencecah lantai */}
      {B.map((b, i) => { const st = 0.06 + ((b.x - 150) / 1030) * 0.3 + b.p * 0.1 + 0.26 * 0.78, v = (t - st) / 0.1; if (v < 0 || v > 1) return null; return <g key={i} opacity={1 - v}>{[-1, 0, 1].map((k) => <rect key={k} x={b.x + b.w / 2 + k * (14 + 60 * v) - 4} y={924 - Math.sin(v * Math.PI) * (40 + 26 * (1 - Math.abs(k)))} width={8} height={8} fill={b.c ? '#e2291f' : '#1b1c22'} transform={`rotate(${v * 160} ${b.x + b.w / 2 + k * (14 + 60 * v)} ${924 - Math.sin(v * Math.PI) * 50})`} />)}</g>; })}
      <path d={`M130 ${Y0 - 16}H1210`} stroke="#1b1c22" strokeWidth={7} strokeLinecap="round" /><circle cx={130} cy={Y0 - 16} r={11} fill="#e2291f" /><circle cx={1210} cy={Y0 - 16} r={11} fill="#e2291f" />
      {(() => { const v = (t * 2) % 1, x = 140 + 1060 * v; return <g opacity={Math.sin(Math.PI * v) * 0.8}><rect x={x - 3} y={Y0 - 60} width={6} height={HH + 110} fill="#ff3d2e" /><rect x={x - 34} y={Y0 - 60} width={68} height={HH + 110} fill="#ff3d2e" opacity={0.1} /></g>; })()}
    </svg></AbsoluteFill>
  );
};
