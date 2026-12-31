import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(152), S = 62, NX = 33, NY = 13, TOP = 330;
// laluan tertutup (elips berpusar) supaya cacing boleh berpusing selama-lamanya
const path = (u: number): [number, number] => { const a = TAU * u; return [960 + 690 * Math.cos(a) + 60 * Math.cos(3 * a), 730 + 235 * Math.sin(a) + 58 * Math.sin(2 * a + 0.6)]; };
const PTS = Array.from({length: 240}, (_, i) => path(i / 240));
const BL = Array.from({length: NX * NY}, (_, n) => { const x = (n % NX) * S - 40, y = TOP + Math.floor(n / NX) * S; let b = 1e9, k = 0; PTS.forEach((p, i) => { const d = Math.hypot(p[0] - x - S / 2, p[1] - y - S / 2); if (d < b) { b = d; k = i / 240; } }); return {x, y, d: b, u: k, c: Math.floor(r() * 5), i: r()}; });
const COL = ['#5a3fb0', '#6b4cc7', '#4a3399', '#7c5bdb', '#3f2b85'];
/** Keratan rentas timbunan blok data: cacing beruas mengorek terowong, blok hilang di laluan dan tumbuh semula di belakang. */
export const Y052WormTunnel: React.FC = () => {
  const t = useT(), N = 26, LEN = 0.38, amp = (i: number) => 1 + 0.12 * wave(t, 6, -i * 0.09);
  const seg = Array.from({length: N}, (_, i) => { const u = t - (i / N) * LEN, [x, y] = path(u); return {x, y, i, q: (i === 0 ? 50 : 46 - (i / N) ** 2 * 26) * amp(i)}; }).reverse();
  const [hx, hy] = path(t), [h2x, h2y] = path(t + 0.01), ha = (Math.atan2(h2y - hy, h2x - hx) * 180) / Math.PI, bite = Math.abs(wave(t, 8));
  return (
    <AbsoluteFill style={{background: '#160c33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1a66" /><stop offset="1" stopColor="#5a3fb0" /></linearGradient>
          <radialGradient id="wb" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#eaffa0" /><stop offset="0.4" stopColor="#8fe02e" /><stop offset="1" stopColor="#2c6b12" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#a8ff3a" stopOpacity="0.55" /><stop offset="1" stopColor="#7dff2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="dp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0620" stopOpacity="0" /><stop offset="1" stopColor="#0c0620" stopOpacity="0.7" /></linearGradient>
        </defs>
        <rect width={W} height={TOP} fill="url(#sk)" />
        {/* deretan pelayan kecil di permukaan */}
        {[180, 420, 1480, 1700].map((x, i) => <g key={x} transform={`translate(${x} ${TOP})`}><rect x={-60} y={-130} width={120} height={130} rx={8} fill="#2a1a66" stroke="#9b7bf0" strokeWidth={5} />{[0, 1, 2].map((k) => <g key={k}><rect x={-46} y={-116 + k * 38} width={92} height={26} rx={5} fill="#160c33" /><circle cx={-32} cy={-103 + k * 38} r={5} fill={wave(t, 4 + k, i * 0.2 + k * 0.3) > 0 ? '#a8ff3a' : '#5a3fb0'} /><rect x={-18} y={-106 + k * 38} width={50} height={6} rx={3} fill="#7c5bdb" /></g>)}</g>)}
        <rect y={TOP} width={W} height={H - TOP} fill="#0c0620" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={TOP + 30 + ((i * 131) % 700)} r={2 + (i % 3)} fill="#5a3fb0" opacity={0.6} />)}
        {BL.map((b, i) => {
          // masa sejak kepala melepasi blok ini (dalam laluan)
          const s = (((t - b.u) % 1) + 1) % 1, inT = b.d < 74, k = !inT ? 1 : s > 0.96 ? (1 - s) / 0.04 * 1 : s < 0.62 ? 0 : s < 0.76 ? (s - 0.62) / 0.14 : 1;
          if (k <= 0.01) return null; const e = k * k * (3 - 2 * k), sh = inT && s > 0.93 ? wave(t, 24, b.i) * 4 : 0;
          return <g key={i} transform={`translate(${b.x + S / 2 + sh} ${b.y + S / 2}) scale(${e})`}><rect x={-S / 2 + 2} y={-S / 2 + 2} width={S - 4} height={S - 4} rx={7} fill={COL[b.c]} /><path d={`M${-S / 2 + 5} ${S / 2 - 6}V${-S / 2 + 6}H${S / 2 - 6}`} stroke="#b79bff" strokeWidth={3.5} fill="none" opacity={0.5} />{b.i > 0.55 && <g fill="#cdbbff" opacity={0.65}><rect x={-16} y={-10} width={b.i * 30} height={6} rx={3} /><rect x={-16} y={4} width={18} height={6} rx={3} /></g>}{b.i < 0.12 && <circle r={9} fill="#ffcf5a" />}</g>;
        })}
        <rect y={TOP} width={W} height={H - TOP} fill="url(#dp)" />
        <circle cx={hx} cy={hy} r={300} fill="url(#gw)" />
        {seg.map((s) => <g key={s.i}><circle cx={s.x + 4} cy={s.y + 8} r={s.q} fill="#0c0620" opacity={0.5} /><circle cx={s.x} cy={s.y} r={s.q} fill="url(#wb)" stroke="#1c4a0a" strokeWidth={4} />{s.i % 2 === 1 && <circle cx={s.x} cy={s.y} r={s.q * 0.3} fill="#2c6b12" opacity={0.75} />}</g>)}
        <g transform={`translate(${hx} ${hy}) rotate(${ha}) scale(1 ${Math.abs(ha) > 90 ? -1 : 1})`}><path d={`M14 0L62 ${-10 - 24 * bite}L50 ${-30 - 8 * bite}Z`} fill="#fff" stroke="#1c4a0a" strokeWidth={4} strokeLinejoin="round" /><path d={`M14 0L62 ${10 + 24 * bite}L50 ${30 + 8 * bite}Z`} fill="#fff" stroke="#1c4a0a" strokeWidth={4} strokeLinejoin="round" /><circle cx={2} cy={-24} r={13} fill="#1a0508" /><circle cx={4} cy={-25} r={8} fill="#ff3b4a" /><circle cx={6} cy={-28} r={3} fill="#fff" /><path d={`M-14 -44Q-20 -80 ${-6 + 8 * wave(t, 5)} -96`} stroke="#1c4a0a" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={-6 + 8 * wave(t, 5)} cy={-98} r={9} fill="#ff3b4a" /></g>
        {Array.from({length: 14}, (_, i) => { const v = (t * 10 + i / 14) % 1, a = (ha * Math.PI) / 180 + Math.PI + (i - 7) * 0.24; return <rect key={i} x={hx + Math.cos(a) * (40 + 120 * v) - 6} y={hy + Math.sin(a) * (40 + 120 * v) + 60 * v * v - 6} width={12 * (1 - v)} height={12 * (1 - v)} fill={COL[i % 5]} stroke="#cdbbff" strokeWidth={1.5} />; })}
        <rect y={TOP - 7} width={W} height={12} fill="#9b7bf0" />
      </svg>
    </AbsoluteFill>
  );
};
