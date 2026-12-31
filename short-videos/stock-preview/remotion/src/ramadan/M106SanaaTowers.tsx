import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rumah menara Sana'a seperti roti halia berhias kapur putih: tingkap qamariya menyala dari bawah ke atas, bergilir setiap rumah. */
const ICE = '#fff4e2';
const GLASS = ['#ff5a4e', '#ffb52e', '#38c4a4', '#3f8dff', '#ff7fb0', '#ffe37a'];
type T = {x: number; w: number; h: number; f: number; col: string; dk: string; ph: number; b: number; k: number};
const FRONT: T[] = [
  {x: 60, w: 300, h: 560, f: 4, col: '#a5613a', dk: '#7a4026', ph: 0.05, b: 1090, k: 0}, {x: 346, w: 236, h: 760, f: 6, col: '#b87146', dk: '#8a4a2c', ph: 0.3, b: 1090, k: 1},
  {x: 1070, w: 270, h: 600, f: 5, col: '#b0683d', dk: '#834527', ph: 0.6, b: 1090, k: 2}, {x: 1326, w: 330, h: 850, f: 6, col: '#c07a4b', dk: '#8f4f2f', ph: 0.15, b: 1090, k: 0}, {x: 1640, w: 270, h: 640, f: 5, col: '#a5613a', dk: '#7a4026', ph: 0.45, b: 1090, k: 1},
];
const MID: T[] = [
  {x: -40, w: 170, h: 520, f: 5, col: '#7c4a45', dk: '#5f3639', ph: 0.7, b: 1000, k: 1}, {x: 560, w: 190, h: 480, f: 5, col: '#7c4a45', dk: '#5f3639', ph: 0.85, b: 1000, k: 0}, {x: 735, w: 160, h: 380, f: 4, col: '#874f46', dk: '#643839', ph: 0.2, b: 1000, k: 2}, {x: 880, w: 200, h: 540, f: 5, col: '#7c4a45', dk: '#5f3639', ph: 0.5, b: 1000, k: 1},
];
const r0 = mulberry32(8);
const FAR = Array.from({length: 22}, (_, i) => ({x: i * 92 - 30, w: 70 + r0() * 50, h: 180 + r0() * 240}));
const STARS = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * 520, r: 0.8 + r0() * 1.9, p: r0()}));

const zig = (x: number, w: number, y: number, k: number) => {
  const n = Math.round(w / 26), s = w / n;
  if (k === 0) return `M${x} ${y}` + Array.from({length: n}, (_, i) => `l${s / 2} -13l${s / 2} 13`).join('');
  if (k === 1) return Array.from({length: n}, (_, i) => `M${x + i * s + 3} ${y}l${s / 2 - 3} -9l${s / 2 - 3} 9l${-s / 2 + 3} 9Z`).join('');
  return `M${x} ${y}` + Array.from({length: n}, () => `q${s / 4} -14 ${s / 2} 0t${s / 2} 0`).join('');
};
const Tower: React.FC<{o: T; t: number; dim: number}> = ({o, t, dim}) => {
  const top = o.b - o.h, fh = (o.h - 70) / o.f, nw = Math.max(2, Math.round(o.w / 90)), cw = o.w / nw;
  return (
    <g>
      <path d={`M${o.x} ${o.b}L${o.x + 10} ${top}H${o.x + o.w - 10}L${o.x + o.w} ${o.b}Z`} fill={o.col} />
      <path d={`M${o.x} ${o.b}L${o.x + 10} ${top}H${o.x + o.w - 10}L${o.x + o.w} ${o.b}Z`} fill="url(#bk)" />
      <path d={`M${o.x + o.w * 0.7} ${o.b}L${o.x + o.w * 0.72} ${top}H${o.x + o.w - 10}L${o.x + o.w} ${o.b}Z`} fill={o.dk} opacity={0.55} />
      {/* mercu */}
      <path d={Array.from({length: nw * 2 + 1}, (_, i) => { const x = o.x + 10 + (i * (o.w - 20)) / (nw * 2) - 9; return `M${x} ${top}V${top - 15}L${x + 9} ${top - 27}L${x + 18} ${top - 15}V${top}Z`; }).join('')} fill={o.col} stroke={ICE} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${o.x + 8} ${top + 3}H${o.x + o.w - 8}`} stroke={ICE} strokeWidth={9} strokeLinecap="round" /><path d={zig(o.x + 14, o.w - 28, top + 27, o.k)} fill={o.k === 1 ? ICE : 'none'} stroke={ICE} strokeWidth={o.k === 1 ? 0 : 5} strokeLinejoin="round" strokeLinecap="round" />
      {Array.from({length: o.f}, (_, f) => {
        const y = top + 42 + f * fh, lvl = o.f - 1 - f;
        return (
          <g key={f}>
            {f > 0 && <><path d={`M${o.x + 5} ${y - 6}H${o.x + o.w - 5}`} stroke={ICE} strokeWidth={5} strokeLinecap="round" /><path d={zig(o.x + 12, o.w - 24, y + 12, (o.k + f) % 3)} fill={(o.k + f) % 3 === 1 ? ICE : 'none'} stroke={ICE} strokeWidth={(o.k + f) % 3 === 1 ? 0 : 4} strokeLinejoin="round" strokeLinecap="round" /></>}
            {Array.from({length: nw}, (_, i) => {
              const x = o.x + cw * (i + 0.5), ww = cw * 0.5, y0 = y + 26, wh = fh - 44, p = (((t - o.ph - lvl * 0.05 - i * 0.012) % 1) + 1) % 1;
              const on = Math.min(1, p / 0.035) * Math.min(1, Math.max(0, (0.78 - p) / 0.06)), fk = on * (0.93 + 0.07 * wave(t, 8, i * 0.31 + f * 0.17));
              if (wh < 24) return null;
              const ar = ww * 0.52, ay = y0 + ar;
              return (
                <g key={i}>
                  {on > 0.02 && <ellipse cx={x} cy={ay + 8} rx={ww * 1.7} ry={wh * 0.95} fill="url(#wg)" opacity={fk * 0.85 * dim} />}
                  <path d={`M${x - ar - 6} ${ay + 5}A${ar + 6} ${ar + 6} 0 0 1 ${x + ar + 6} ${ay + 5}Z`} fill={ICE} />
                  {[0, 1, 2, 3, 4].map((q) => { const a = Math.PI + (q * Math.PI) / 5, b = a + Math.PI / 5; return <path key={q} d={`M${x} ${ay}L${x + Math.cos(a) * ar} ${ay + Math.sin(a) * ar}A${ar} ${ar} 0 0 1 ${x + Math.cos(b) * ar} ${ay + Math.sin(b) * ar}Z`} fill={GLASS[(q + i + f) % 6]} fillOpacity={0.28 + 0.72 * fk} stroke="#3c1d1a" strokeWidth={2.4} />; })}
                  {wh > ar + 26 && <><rect x={x - ww / 2 - 4} y={ay + 9} width={ww + 8} height={wh - ar - 4} fill={ICE} rx={3} /><rect x={x - ww / 2} y={ay + 13} width={ww} height={wh - ar - 12} fill="#2b1720" /><rect x={x - ww / 2} y={ay + 13} width={ww} height={wh - ar - 12} fill="url(#wn)" opacity={fk} /><path d={`M${x} ${ay + 13}V${ay + wh - ar + 1}M${x - ww / 2} ${ay + 13 + (wh - ar - 12) / 2}H${x + ww / 2}`} stroke="#5a2f1f" strokeWidth={4} /></>}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

export const M106SanaaTowers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1b1d4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12143c" /><stop offset="0.45" stopColor="#3a2f6e" /><stop offset="0.75" stopColor="#a4557a" /><stop offset="1" stopColor="#f0906a" /></linearGradient>
          <radialGradient id="wg"><stop offset="0" stopColor="#ffc65e" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9a3e" stopOpacity="0" /></radialGradient>
          <linearGradient id="wn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="1" stopColor="#ff9f3a" /></linearGradient>
          <pattern id="bk" width="28" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H28M0 9H28M7 0V9M21 9V18" stroke="#4a2314" strokeWidth="1.5" opacity="0.32" /><path d="M1 1.5H27" stroke="#f3b27c" strokeWidth="1" opacity="0.3" /></pattern>
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e58a72" stopOpacity="0" /><stop offset="1" stopColor="#e58a72" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0d22" stopOpacity="0" /><stop offset="1" stopColor="#1a0d22" stopOpacity="0.75" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff3d6" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), s.p)} />)}
        <path d="M0 760C160 640 260 690 400 610C560 520 640 640 820 600C980 560 1080 470 1240 560C1400 640 1560 520 1720 600C1820 650 1880 610 1920 640V1080H0Z" fill="#6d4276" opacity={0.75} />
        {FAR.map((b, i) => <g key={i}><rect x={b.x} y={960 - b.h} width={b.w} height={b.h} fill={i % 2 ? '#6a3f5e' : '#744663'} /><path d={`M${b.x} ${962 - b.h}h${b.w}M${b.x} ${1000 - b.h}h${b.w}`} stroke="#d69a94" strokeWidth={3} opacity={0.6} />{[0, 1].map((k) => <rect key={k} x={b.x + 14 + k * 26} y={1016 - b.h} width={11} height={18} fill="#ffc46a" opacity={0.35 + 0.35 * wave(t, 1, i * 0.17 + k * 0.4)} />)}</g>)}
        <rect y={560} width={W} height={520} fill="url(#fog)" opacity={0.6} />
        {MID.map((o, i) => <Tower key={i} o={o} t={t} dim={0.7} />)}
        <rect y={600} width={W} height={480} fill="url(#fog)" opacity={0.4} />
        {FRONT.map((o, i) => <Tower key={i} o={o} t={t} dim={1} />)}
        <rect y={800} width={W} height={280} fill="url(#bot)" />
      </svg>
    </AbsoluteFill>
  );
};
