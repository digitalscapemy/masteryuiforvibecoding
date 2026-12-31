import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kompleks rumah kaca isometrik waktu senja: panel bumbung automatik membuka satu demi satu dalam gelombang, cahaya ambar keluar. */
const OX = 960, OY = 170, S = 1;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
type V = [number, number, number];
const L = (...a: V[]) => a.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L');
const LEN = 840, D = 176, GAPY = 214, WH = 74, RH = 78, NV = 7, NG = 4, X0 = 60, Y0 = -30;
const VW = LEN / NV;
const r0 = mulberry32(378), PEB = Array.from({length: 150}, () => ({x: -500 + r0() * 2000, y: -500 + r0() * 2000, r: 2 + r0() * 3}));
const Tree: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => { const [a, b] = P(x, y); return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse cx={14} cy={6} rx={42} ry={18} fill="#0b0c2a" opacity={0.5} /><path d="M-5 4V-30H5V4Z" fill="#3a2a4a" /><g transform={`rotate(${wave(t, 1, p) * 1.6})`}><ellipse cy={-62} rx={40} ry={46} fill="#22447a" /><ellipse cx={-10} cy={-74} rx={26} ry={30} fill="#3568a0" /><ellipse cx={14} cy={-48} rx={16} ry={20} fill="#e6924c" opacity={0.4} /></g></g>; };

export const F378RoofVents: React.FC = () => {
  const t = useT();
  const open = (g: number, i: number) => { const v = 0.5 + 0.5 * wave(t, 1, -(i / NV) * 0.55 - g * 0.17); return v * v * (3 - 2 * v); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c2f7a" /><stop offset="0.5" stopColor="#1c1d52" /><stop offset="1" stopColor="#0f0f33" /></linearGradient>
        <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf6e" /><stop offset="1" stopColor="#e87a34" /></linearGradient>
        <radialGradient id="lt"><stop offset="0" stopColor="#ffb95a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb95a" stopOpacity="0" /></radialGradient>
        <linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g stroke="#4a4fa8" strokeWidth={2} opacity={0.3}>{Array.from({length: 22}, (_, i) => <path key={i} d={`M${L([-900 + i * 140, -900, 0], [-900 + i * 140, 2100, 0])}M${L([-900, -900 + i * 140, 0], [2100, -900 + i * 140, 0])}`} />)}</g>
      {PEB.map((p, i) => { const [a, b] = P(p.x, p.y); return <ellipse key={i} cx={a} cy={b} rx={p.r} ry={p.r * 0.6} fill="#6468c0" opacity={0.35} />; })}
      <path d={`M${L([X0 - 60, Y0 - 50, 0], [X0 + LEN + 60, Y0 - 50, 0], [X0 + LEN + 60, Y0 + NG * GAPY + 10, 0], [X0 - 60, Y0 + NG * GAPY + 10, 0])}Z`} fill="#31337c" />
      <Tree x={-60} y={300} s={1.1} t={t} p={0.1} /><Tree x={-80} y={520} s={0.9} t={t} p={0.4} /><Tree x={560} y={-150} s={1} t={t} p={0.6} /><Tree x={800} y={-170} s={1.15} t={t} p={0.8} />
      {Array.from({length: NG}, (_, g) => {
        const y = Y0 + g * GAPY, y1 = y + D, ym = y + D / 2, X1 = X0 + LEN;
        const flick = 0.92 + 0.08 * wave(t, 2, g * 0.27);
        return (
          <g key={g}>
            <ellipse cx={P(X0 + LEN / 2, y1 + 30)[0]} cy={P(X0 + LEN / 2, y1 + 30)[1]} rx={480} ry={210} fill="url(#lt)" opacity={0.45} transform={`rotate(30 ${P(X0 + LEN / 2, y1 + 30).join(' ')})`} />
            {/* cerun belakang */}
            <path d={`M${L([X0, y, WH], [X1, y, WH], [X1, ym, WH + RH], [X0, ym, WH + RH])}Z`} fill="#7d5a9a" />
            {/* dinding depan panjang (+y) */}
            <path d={`M${L([X0, y1, 0], [X1, y1, 0], [X1, y1, WH], [X0, y1, WH])}Z`} fill="url(#wl)" opacity={flick} />
            {Array.from({length: 27}, (_, i) => { const x = X0 + 18 + i * 30.8, s = 0.75 + ((i * 7) % 5) * 0.09, [a, b] = P(x, y1, 4); return <path key={i} transform={`translate(${a} ${b}) scale(${s}) rotate(${wave(t, 2, i * 0.11 + g * 0.3) * 4})`} d="M0 0V-30M0 0C-16 -6 -22 -24 -20 -38C-6 -34 0 -18 0 0C0 -18 6 -34 20 -38C22 -24 16 -6 0 0ZM0 -18C-10 -30 -8 -46 0 -54C8 -46 10 -30 0 -18Z" fill="#7a3f24" stroke="#7a3f24" strokeWidth={2} opacity={0.75} />; })}
            {Array.from({length: NV * 2 + 1}, (_, i) => <path key={i} d={`M${L([X0 + (i * VW) / 2, y1, 0], [X0 + (i * VW) / 2, y1, WH])}`} stroke="#fff3d6" strokeWidth={i % 2 ? 3 : 5} />)}
            <path d={`M${L([X0, y1, 3], [X1, y1, 3])}M${L([X0, y1, WH], [X1, y1, WH])}`} stroke="#fff3d6" strokeWidth={6} />
            {/* dinding hujung (+x) */}
            <path d={`M${L([X1, y, 0], [X1, y1, 0], [X1, y1, WH], [X1, ym, WH + RH], [X1, y, WH])}Z`} fill="#d86a34" /><path d={`M${L([X1, y + 60, 0], [X1, y + 116, 0], [X1, y + 116, 58], [X1, y + 60, 58])}Z`} fill="#ffe3a0" stroke="#fff3d6" strokeWidth={4} />
            <path d={`M${L([X1, y, 0], [X1, y1, 0], [X1, y1, WH], [X1, ym, WH + RH], [X1, y, WH])}ZM${L([X1, y, WH], [X1, y1, WH])}M${L([X1, ym, WH], [X1, ym, WH + RH])}M${L([X1, y + 40, 0], [X1, y + 40, WH + 34])}M${L([X1, y1 - 40, 0], [X1, y1 - 40, WH + 34])}`} fill="none" stroke="#fff3d6" strokeWidth={5} strokeLinejoin="round" />
            {/* cerun depan: rangka + bahagian dalam terang + panel berengsel di rabung */}
            <path d={`M${L([X0, ym, WH + RH], [X1, ym, WH + RH], [X1, y1, WH], [X0, y1, WH])}Z`} fill="#ffc765" />
            {Array.from({length: NV}, (_, i) => {
              const x = X0 + i * VW + 5, x1 = X0 + (i + 1) * VW - 5, o = open(g, i), hy = ym + 6, hz = WH + RH - 5, sl = Math.hypot(D / 2, RH) * 0.94, a0 = Math.atan2(-RH, D / 2), a = a0 + o * 1.0, ey = hy + Math.cos(a) * sl, ez = hz + Math.sin(a) * sl, sh = o;
              const c = `rgb(${Math.round(96 + sh * 110)},${Math.round(118 + sh * 110)},${Math.round(196 + sh * 50)})`;
              return (
                <g key={i}>
                  {o > 0.05 && <path d={`M${L([x, y1 - 6, WH + 4], [x1, y1 - 6, WH + 4])}L${L([x1, y1 + 40, WH + 230], [x, y1 + 40, WH + 230])}Z`} fill="url(#bm)" opacity={o * 0.55} />}
                  <path d={`M${L([(x + x1) / 2, y1 - 22, WH + 18], [(x + x1) / 2, ey - 10, ez])}`} stroke="#8f97e0" strokeWidth={5} opacity={o} />
                  <path d={`M${L([x, hy, hz], [x1, hy, hz], [x1, ey, ez], [x, ey, ez])}Z`} fill={c} stroke="#f4f0ff" strokeWidth={4.5} strokeLinejoin="round" opacity={0.93} />
                  <path d={`M${L([(x + x1) / 2, hy, hz], [(x + x1) / 2, ey, ez])}M${L([x, (hy + ey) / 2, (hz + ez) / 2], [x1, (hy + ey) / 2, (hz + ez) / 2])}`} stroke="#f4f0ff" strokeWidth={2.6} />
                  <path d={`M${L([x + 8, hy + (ey - hy) * 0.12, hz + (ez - hz) * 0.12], [x + 46, hy + (ey - hy) * 0.12, hz + (ez - hz) * 0.12], [x + 22, hy + (ey - hy) * 0.44, hz + (ez - hz) * 0.44], [x + 8, hy + (ey - hy) * 0.44, hz + (ez - hz) * 0.44])}Z`} fill="#fff" opacity={0.3 + 0.3 * o} />
                </g>
              );
            })}
            <path d={`M${L([X0, ym, WH + RH], [X1, ym, WH + RH])}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      })}
      {/* tangki air + tiang penderia */}
      {(() => { const [a, b] = P(1030, 300); return <g transform={`translate(${a} ${b})`}><ellipse cx={10} cy={6} rx={78} ry={40} fill="#0b0c2a" opacity={0.5} /><path d="M-66 0V-120A66 33 0 0 1 66 -120V0A66 33 0 0 1 -66 0Z" fill="#4d7fd0" /><path d="M-66 0V-120A66 33 0 0 1 -20 -151V30A66 33 0 0 1 -66 0Z" fill="#8fb8f0" opacity={0.6} /><ellipse cy={-120} rx={66} ry={33} fill="#a8cdf7" /><ellipse cy={-118} rx={52} ry={24} fill="#2f63b8" />{[0, 1].map((k) => { const u = (t * 2 + k / 2) % 1; return <ellipse key={k} cy={-118} rx={52 * u} ry={24 * u} fill="none" stroke="#d5ebff" strokeWidth={3} opacity={1 - u} />; })}</g>; })()}
      <Tree x={420} y={960} s={1.2} t={t} p={0.3} /><Tree x={140} y={930} s={1} t={t} p={0.7} /><Tree x={1010} y={690} s={1.15} t={t} p={0.5} />
      <circle r={TAU * 0} />
    </svg>
  );
};
