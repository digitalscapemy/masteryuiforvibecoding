import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro sulaman benang emas: jahitan satin padat, jarum bergerak ikut jahitan, corak bergerak satu ulangan. */
const PW = 480, ROW = 640;
type S = {x: number; y: number; dx: number; dy: number; w: number; sh: number};
/** Isi satu bentuk (fungsi dalam) dengan jahitan satin serong. */
const satin = (inside: (x: number, y: number) => boolean, x0: number, x1: number, y0: number, y1: number, ang: number, seed: number): S[] => {
  const r = mulberry32(seed), out: S[] = [], c = Math.cos(ang), s = Math.sin(ang), R = 340;
  for (let v = -R; v < R; v += 7) {
    let st: number | null = null;
    for (let u = -R; u <= R; u += 5) {
      const x = (x0 + x1) / 2 + u * c - v * s, y = (y0 + y1) / 2 + u * s + v * c, ok = inside(x, y) && u < R - 5;
      if (ok && st === null) st = u;
      if (st !== null && (!ok || u - st > 74)) { const e = u; out.push({x: (x0 + x1) / 2 + st * c - v * s, y: (y0 + y1) / 2 + st * s + v * c, dx: (e - st) * c, dy: (e - st) * s, w: 6.6, sh: r()}); st = ok ? u : null; }
    }
  }
  return out;
};
const pol = (n: number, R: number, r: number) => (x: number, y: number) => { const a = Math.atan2(y, x), k = ((a / TAU * n) % 1 + 1) % 1, m = Math.abs(k - 0.5) * 2; return Math.hypot(x, y) < r + (R - r) * m; };
const star8 = pol(8, 196, 128), hole = pol(8, 104, 76), core = pol(8, 62, 34);
const A = [
  ...satin((x, y) => star8(x, y) && !hole(x, y), -200, 200, -200, 200, 0.62, 3),
  ...satin(core, -70, 70, -70, 70, -0.8, 5),
  ...satin((x, y) => { const X = Math.abs(x - 240), Y = Math.abs(y); return X / 40 + Y / 110 < 1; }, 190, 290, -120, 120, 0, 7),
  ...satin((x, y) => { const X = Math.abs(x - 240), Y = Math.abs(Math.abs(y) - 158); return X / 30 + Y / 34 < 1; }, 200, 280, -200, 200, 0.5, 8),
];
const GOLD = ['#a8742a', '#c8923b', '#e3b357', '#f6d484', '#fff0bd'];

const Thread: React.FC<{s: S; g: number}> = ({s, g}) => {
  const mx = s.x + s.dx / 2, my = s.y + s.dy / 2;
  return <g><path d={`M${s.x} ${s.y}L${s.x + s.dx} ${s.y + s.dy}`} stroke={GOLD[g]} strokeWidth={s.w} strokeLinecap="round" /><path d={`M${mx - s.dx * 0.22} ${my - s.dy * 0.22 - 1.4}L${mx + s.dx * 0.22} ${my + s.dy * 0.22 - 1.4}`} stroke="#fff6d6" strokeWidth={1.8} opacity={g > 1 ? 0.75 : 0.25} strokeLinecap="round" /></g>;
};

export const K104KiswahStitch: React.FC = () => {
  const t = useT(), pan = t * PW, k = 6; // enam jahitan satu kitaran
  const f = (t * k) % 1, down = 0.5 - 0.5 * Math.cos(TAU * f), nx = 1310, ny = ROW - 20, lift = 210 * (1 - down);
  return (
    <AbsoluteFill style={{background: '#121014'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="k4w" width="12" height="12" patternUnits="userSpaceOnUse" x={-pan % 12}><rect width="12" height="12" fill="#17151b" /><path d="M0 3H6M6 9H12" stroke="#2b2833" strokeWidth="4.4" /><path d="M3 6V12M9 0V6" stroke="#0a090c" strokeWidth="4" /></pattern>
          <linearGradient id="k4l" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.5" stopColor="#8a7fb0" stopOpacity="0.05" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="k4n" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7c8595" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="0.6" stopColor="#aab4c4" /><stop offset="1" stopColor="#4a5060" /></linearGradient>
          <linearGradient id="k4b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f5f1e" /><stop offset="0.4" stopColor="#ffe7a0" /><stop offset="1" stopColor="#7d5118" /></linearGradient>
          <radialGradient id="k4s"><stop offset="0" stopColor="#000" stopOpacity="0.75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#k4w)" />
        {/* birai tali emas berpilin */}
        {[392, 888].map((y) => <g key={y}><rect y={y + 6} width={W} height={24} fill="#000" opacity={0.6} /><rect y={y - 13} width={W} height={27} fill="url(#k4b)" />
          {Array.from({length: 84}, (_, i) => { const x = i * 24 - 24 - (pan % 24); return <path key={i} d={`M${x} ${y + 13}C${x + 6} ${y + 4} ${x + 16} ${y - 4} ${x + 22} ${y - 13}`} stroke="#6b4312" strokeWidth={3.4} fill="none" />; })}</g>)}
        {[-1, 0, 1, 2, 3, 4].map((c) => {
          const ox = c * PW - pan + 60;
          return <g key={c} transform={`translate(${ox} ${ROW})`}><ellipse cx={5} cy={9} rx={190} ry={180} fill="#000" opacity={0.35} />
            {A.map((s, i) => { const gx = (ox + s.x) / 900; const l = s.sh * 0.9 + 1.7 + 1.5 * Math.sin(Math.atan2(s.dy, s.dx) * 2 + gx * 3 - TAU * t * 0) ; return <Thread key={i} s={s} g={Math.max(0, Math.min(4, Math.round(l)))} />; })}
            {Array.from({length: 16}, (_, i) => { const a = i / 16 * TAU; return <g key={i} transform={`translate(${Math.cos(a) * 88} ${Math.sin(a) * 88})`}><circle r={7.5} cx={2} cy={3} fill="#000" opacity={0.6} /><circle r={7} fill="#d3dbe8" /><circle r={2.6} cx={-2} cy={-2.4} fill="#fff" /></g>; })}
          </g>;
        })}
        <rect width={W} height={H} fill="url(#k4l)" />
        {/* jarum dan benang */}
        <ellipse cx={nx + 50 * (1 - down) + 14} cy={ny + 24} rx={70} ry={20} fill="url(#k4s)" />
        <g transform={`translate(${nx} ${ny - lift})`}>
          <path d={`M118 -372C${240 + 30 * wave(t, k)} -300 ${330} ${-120 + lift * 0.4} ${250} ${lift - 10}C${200} ${lift + 60} ${90} ${lift + 24} ${46} ${lift + 6}`} stroke="#3a2406" strokeWidth={9} fill="none" opacity={0.4} transform="translate(8 14)" />
          <clipPath id="k4c"><rect x={-200} y={-700} width={900} height={700 + lift} /></clipPath>
          <g clipPath="url(#k4c)"><path d="M0 0L98 -400C102 -420 128 -414 124 -394L8 4Z" fill="url(#k4n)" /><path d="M106 -388L116 -386L110 -352L101 -354Z" fill="#1a171d" /></g>
          <path d={`M108 -370C${244 + 30 * wave(t, k)} -300 ${330} ${-120 + lift * 0.4} ${250} ${lift - 10}C${200} ${lift + 60} ${90} ${lift + 24} ${46} ${lift + 6}`} stroke="#d9a548" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M108 -371C${244 + 30 * wave(t, k)} -301 ${329} ${-121 + lift * 0.4} ${249} ${lift - 11}C${200} ${lift + 58} ${90} ${lift + 22} ${46} ${lift + 4}`} stroke="#fff0bd" strokeWidth={2.2} fill="none" strokeDasharray="9 7" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
