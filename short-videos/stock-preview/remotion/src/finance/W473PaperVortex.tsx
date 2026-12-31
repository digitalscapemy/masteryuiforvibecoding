import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Terowong papercut: lapisan kertas berombak berputar, wang kertas kosong berpusar disedut ke pusat gelap. */
const LN = 11;
const LAY = (() => { const r = mulberry32(3); return Array.from({length: LN}, (_, i) => { const R = 1060 * 0.785 ** i, n = 7 + (i % 3), pts = 140, d = Array.from({length: pts}, (_, k) => { const a = (k / pts) * TAU, q = R * (1 + 0.075 * Math.sin(a * n) + 0.03 * Math.sin(a * (n * 2) + 1)); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L'); return {R, n, d, f: r()}; }); })();
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
const BIG = 'M-2600 -2600H2600V2600H-2600Z';
const NT = (() => { const r = mulberry32(5); return Array.from({length: 17}, (_, i) => ({p: i / 17, a: r() * TAU, w: r(), k: r()})); })();
export const W473PaperVortex: React.FC = () => {
  const t = useT(), cx = 1080, cy = 540;
  const col = (i: number) => { const u = i / (LN - 1); return u < 0.5 ? mix([255, 206, 176], [226, 84, 70], u * 2) : mix([226, 84, 70], [58, 8, 24], (u - 0.5) * 2); };
  const notes = NT.map((q) => { const u = (t * 2 + q.p) % 1, e = u ** 1.35, r = 1020 * (1 - e) ** 1.25 + 14, a = q.a + e * TAU * 1.7, s = 0.12 + 1.05 * (1 - e) ** 0.9; return {...q, u, r, x: Math.cos(a) * r, y: Math.sin(a) * r * 0.9, s: s * Math.min(1, u * 6) * Math.min(1, (1 - u) * 6), rot: a * 57.3 + 90 + u * 260 * (q.k > 0.5 ? 1 : -1)}; });
  const between = (i: number) => notes.filter((q) => q.r <= (i ? LAY[i - 1].R : 9999) * 0.98 && q.r > LAY[i].R * 0.98 - (i === LN - 1 ? 99 : 0));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k"><stop offset="0" stopColor="#120208" /><stop offset="1" stopColor="#2c0412" /></radialGradient><pattern id="f" width="70" height="70" patternUnits="userSpaceOnUse">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${(i * 29) % 70} ${(i * 43) % 70}l${(i % 5) * 3 - 6} ${(i % 3) * 3}`} stroke={i % 2 ? '#fff' : '#6b2018'} strokeWidth={1} opacity={0.2} />)}</pattern></defs>
      <rect width={W} height={H} fill="#2c0412" /><g transform={`translate(${cx} ${cy})`}><circle r={200} fill="url(#k)" />
        {/* dari dalam ke luar: setiap lapisan = helaian besar berlubang */}
        {LAY.map((_, m) => { const i = LN - 1 - m, l = LAY[i], rot = (i % 2 ? -1 : 1) * (360 / l.n) * t * (i % 2 ? 1 : 1) + l.f * 40 + 3 * wave(t, 1, i * 0.1), hole = `${BIG}M${l.d}Z`; return <g key={i}>{between(i + 1 > LN - 1 ? LN - 1 : i + 1).map((q, n) => i + 1 > LN - 1 ? null : <N key={n} q={q} />)}{i === LN - 1 && notes.filter((q) => q.r <= l.R).map((q, n) => <N key={n} q={q} />)}<g transform={`rotate(${rot})`}><path d={hole} fillRule="evenodd" fill="#1a0208" opacity={0.2} transform={`rotate(${-rot}) translate(14 22) rotate(${rot})`} /><path d={hole} fillRule="evenodd" fill="#1a0208" opacity={0.28} transform={`rotate(${-rot}) translate(6 10) rotate(${rot})`} /><path d={hole} fillRule="evenodd" fill={col(i)} /><path d={`M${l.d}Z`} fill="none" stroke="#fff" strokeWidth={2.6} opacity={0.35} /></g></g>; })}
        {between(0).map((q, n) => <N key={n} q={q} />)}
      </g><rect width={W} height={H} fill="url(#f)" />
    </svg></AbsoluteFill>
  );
};
const N: React.FC<{q: {x: number; y: number; s: number; rot: number; u: number}}> = ({q}) => <g transform={`translate(${q.x} ${q.y}) rotate(${q.rot}) scale(${q.s * 0.8})`}><path d="M-120 -52Q-40 -70 40 -52T120 -56V52Q40 36 -40 54T-120 58Z" fill="#1a0208" opacity={0.3} transform="translate(9 14)" /><path d="M-120 -52Q-40 -70 40 -52T120 -56V52Q40 36 -40 54T-120 58Z" fill="#fff3e0" /><path d="M-104 -38Q-40 -54 36 -38T104 -42V38Q40 24 -40 40T-104 44Z" fill="none" stroke="#d9a78a" strokeWidth={5} /><circle r={24} fill="#f0b49a" /><circle r={13} fill="#fff3e0" /><path d="M-84 0H-50M50 0H84" stroke="#d9a78a" strokeWidth={8} strokeLinecap="round" /></g>;
