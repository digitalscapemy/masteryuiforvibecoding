import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukil kayu: komet dengan ekor garis pahat mengalir di atas kubah berusuk Samarkand. */
const K = '#17120f', R = '#c9321f', C = '#f4e6c8', O = '#eaa13a';
const HX = 520, HY = 400, AN = -0.33;
const rn = mulberry32(39);
const STREAK = Array.from({length: 120}, () => ({v: (rn() - 0.5), l: 60 + rn() * 260, w: 2 + rn() * 7, p: rn(), k: 1 + Math.floor(rn() * 2), c: rn()}));
const GOUGE = Array.from({length: 460}, () => ({x: rn() * W, y: rn() * 760, l: 16 + rn() * 46, w: 2 + rn() * 4, p: rn()}));
const STAR = Array.from({length: 34}, () => ({x: rn() * W, y: rn() * 560, s: 6 + rn() * 15, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const ribs = (cx: number, y: number, r: number, h: number) => { const f = (u: number) => `M${cx + u * r} ${y}C${cx + u * r * 1.28} ${y - h * 0.45} ${cx + u * r * 0.6} ${y - h * 0.78} ${cx} ${y - h}`; return f; };
const Dome: React.FC<{x: number; y: number; r: number; h: number; c: string}> = ({x, y, r, h, c}) => { const f = ribs(x, y, r, h); return <g><path d={`${f(-1)}${f(1).replace(/^M.*?C/, (m) => 'M' + m.slice(1))}`} fill="none" /><path d={`M${x - r} ${y}C${x - r * 1.28} ${y - h * 0.45} ${x - r * 0.6} ${y - h * 0.78} ${x} ${y - h}C${x + r * 0.6} ${y - h * 0.78} ${x + r * 1.28} ${y - h * 0.45} ${x + r} ${y}Z`} fill={c} stroke={K} strokeWidth={8} />{[-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map((u) => <path key={u} d={f(u)} fill="none" stroke={K} strokeWidth={u > 0 ? 9 : 4.5} />)}{[-0.62, -0.36, -0.12].map((u) => <path key={u} d={f(u)} fill="none" stroke={C} strokeWidth={5} strokeDasharray="26 12" />)}<path d={`M${x} ${y - h}v-46`} stroke={K} strokeWidth={7} /><circle cx={x} cy={y - h - 18} r={9} fill={O} stroke={K} strokeWidth={4} /><path transform={`translate(${x} ${y - h - 62})`} d="M7 -17A19 19 0 1 0 7 17A15 15 0 1 1 7 -17Z" fill={O} stroke={K} strokeWidth={3} /></g>; };

export const M278CometWoodcut: React.FC = () => {
  const t = useT();
  const ca = Math.cos(AN), sa = Math.sin(AN);
  return (
    <AbsoluteFill style={{background: K}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="hz" width="40" height="16" patternUnits="userSpaceOnUse"><path d="M0 8Q10 3 20 8T40 8" stroke={C} strokeWidth="3.4" fill="none" /></pattern><pattern id="br" width="46" height="26" patternUnits="userSpaceOnUse"><path d="M0 2H46M0 15H46M12 2V15M35 15V28" stroke={K} strokeWidth="3" /></pattern><pattern id="di" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 2L28 15L15 28L2 15Z" fill={K} /><circle cx="15" cy="15" r="4" fill={O} /></pattern></defs>
        <rect width={W} height={H} fill={K} />
        {/* pahatan langit mengikut arah sekeliling kepala komet */}
        {GOUGE.map((g, i) => { const dx = g.x - HX, dy = g.y - HY, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180) / Math.PI + 90, on = Math.max(0, 1 - Math.abs(((d / 90 - t * 2 + 20) % 2) - 1)); return d < 150 ? null : <path key={i} transform={`translate(${g.x} ${g.y}) rotate(${a})`} d={`M${-g.l / 2} 0Q0 ${-g.w} ${g.l / 2} 0Q0 ${g.w} ${-g.l / 2} 0Z`} fill={C} opacity={0.1 + 0.42 * on * Math.max(0.2, 1 - d / 1700)} />; })}
        {STAR.map((s, i) => Math.hypot(s.x - HX, s.y - HY) > 190 && <path key={i} transform={`translate(${s.x} ${s.y}) scale(${0.75 + 0.3 * wave(t, s.k, s.p)})`} d={`M0 ${-s.s}L${s.s * 0.24} ${-s.s * 0.24}L${s.s} 0L${s.s * 0.24} ${s.s * 0.24}L0 ${s.s}L${-s.s * 0.24} ${s.s * 0.24}L${-s.s} 0L${-s.s * 0.24} ${-s.s * 0.24}Z`} fill={i % 4 ? C : O} />)}
        {/* ekor */}
        <g>
          <path d={(() => { let a = '', b = ''; for (let i = 0; i <= 40; i++) { const s = i / 40 * 1500, w = 56 + s * 0.15 + 12 * Math.sin(TAU * (s / 500 - 2 * t)), y0 = 36 * Math.sin(TAU * (s / 1500 - t)) * (s / 1500), f = (n: number) => `${(HX + s * ca - (y0 + n) * -sa * -1).toFixed(1)} ${(HY + s * sa + (y0 + n) * ca).toFixed(1)}`; a += `${i ? 'L' : 'M'}${f(-w)}`; b = `L${f(w)}` + b; } return a + b + 'Z'; })()} fill={R} />
          {STREAK.map((q, i) => { const u = (t * q.k + q.p) % 1, s = 20 + u * 1500, wv = 36 * Math.sin(TAU * (s / 1500 - t)) * (s / 1500), n = q.v * (90 + s * 0.29) + wv, x = HX + s * ca + n * -sa, y = HY + s * sa + n * ca, f = Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.03)); return <path key={i} transform={`translate(${x} ${y}) rotate(${(AN * 180) / Math.PI + q.v * 9})`} d={`M0 0Q${q.l * 0.3} ${-q.w} ${q.l * f} 0Q${q.l * 0.3} ${q.w} 0 0Z`} fill={q.c > 0.62 ? O : q.c > 0.2 ? C : K} />; })}
        </g>
        {/* kepala komet */}
        <g transform={`translate(${HX} ${HY})`}><circle r={118} fill={K} />{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 30})`} d={`M-8 -76L0 ${-(i % 2 ? 104 : 128) - 8 * wave(t, 2, i / 6)}L8 -76Z`} fill={i % 2 ? O : C} />)}<circle r={74} fill={R} stroke={K} strokeWidth={7} /><circle r={52} fill={O} /><circle r={30} fill={C} />{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-3 -36L0 -50L3 -36Z" fill={K} />)}</g>
        {/* bukit dan bandar */}
        <path d="M0 800C240 730 420 770 640 790C900 812 1200 740 1920 790V1080H0Z" fill={R} /><path d="M0 800C240 730 420 770 640 790C900 812 1200 740 1920 790V1080H0Z" fill="url(#hz)" opacity={0.75} />
        {[[150, 210, 130], [330, 170, 100], [1840, 230, 150], [1690, 150, 90]].map(([x, h, w], i) => <g key={i}><path d={`M${x - w / 2} 940V${940 - h}H${x + w / 2}V940Z`} fill={C} stroke={K} strokeWidth={7} /><path d={`M${x + w * 0.1} 940V${940 - h}H${x + w / 2}V940Z`} fill="url(#br)" /><Dome x={x} y={940 - h} r={w * 0.42} h={w * 0.75} c={O} /></g>)}
        {/* tiga portal */}
        {[860, 1500, 1180].map((x, i) => { const b = i === 2, w = b ? 170 : 132, h = b ? 330 : 250; return <g key={x}>{[-1, 1].map((s) => <g key={s}><path d={`M${x + s * (w + 34) - 26} 960L${x + s * (w + 34) - 20} ${960 - h - 90}H${x + s * (w + 34) + 20}L${x + s * (w + 34) + 26} 960Z`} fill={C} stroke={K} strokeWidth={7} /><path d={`M${x + s * (w + 34) - 22} ${960 - h * 0.4}h44v60h-44ZM${x + s * (w + 34) - 20} ${960 - h * 0.85}h40v60h-40Z`} fill="url(#di)" /><path d={`M${x + s * (w + 34) - 30} ${960 - h - 90}h60l-10 -24h-40Z`} fill={R} stroke={K} strokeWidth={6} /></g>)}
          {!b && <Dome x={x} y={960 - h} r={86} h={150} c={R} />}{b && <Dome x={x} y={960 - h} r={112} h={196} c={R} />}
          <path d={`M${x - w} 960V${960 - h}H${x + w}V960Z`} fill={C} stroke={K} strokeWidth={8} /><path d={`M${x - w + 14} ${960 - h + 14}H${x + w - 14}V${960 - h + 40}H${x - w + 14}ZM${x - w + 14} ${960 - h + 46}H${x - w + 40}V956H${x - w + 14}ZM${x + w - 40} ${960 - h + 46}H${x + w - 14}V956H${x + w - 40}Z`} fill="url(#di)" />
          <path d={`M${x - w * 0.6} 960V${960 - h * 0.42}C${x - w * 0.6} ${960 - h * 0.66} ${x - w * 0.16} ${960 - h * 0.7} ${x} ${960 - h * 0.82}C${x + w * 0.16} ${960 - h * 0.7} ${x + w * 0.6} ${960 - h * 0.66} ${x + w * 0.6} ${960 - h * 0.42}V960Z`} fill={K} stroke={R} strokeWidth={8} />{[0.42, 0.24].map((q, j) => <path key={q} d={`M${x - w * q} 960V${960 - h * 0.4}C${x - w * q} ${960 - h * 0.56} ${x - w * 0.1} ${960 - h * 0.6} ${x} ${960 - h * (0.7 - j * 0.1)}C${x + w * 0.1} ${960 - h * 0.6} ${x + w * q} ${960 - h * 0.56} ${x + w * q} ${960 - h * 0.4}V960`} fill={j ? O : 'none'} stroke={C} strokeWidth={4} opacity={j ? 0.8 + 0.2 * wave(t, 2, i * 0.3) : 1} />)}</g>; })}
        <path d="M0 952H1920V1080H0Z" fill={K} />{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 97) % 1900} ${976 + (i % 5) * 20}q${40 + (i % 4) * 20} -9 ${90 + (i % 4) * 40} 0q-50 7 ${-90 - (i % 4) * 40} 0Z`} fill={i % 7 ? C : R} opacity={0.85} />)}
        <path d="M18 14L700 20L1300 12L1904 18L1900 560L1906 1064L1100 1068L400 1062L14 1066L20 500Z" fill="none" stroke={C} strokeWidth={10} />
      </svg>
    </AbsoluteFill>
  );
};
