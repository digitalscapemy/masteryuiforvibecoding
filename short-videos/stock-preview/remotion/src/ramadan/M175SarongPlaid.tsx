import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tenunan sarung pelekat dari dekat: benang pakan menyusup satu demi satu, kain maju sebaris setiap kali. */
const S = 62, NX = 46, PER = 12;
const WC = ['#1f5d4c', '#1f5d4c', '#1f5d4c', '#f0e4c4', '#1f5d4c', '#7d3b8c', '#7d3b8c', '#1f5d4c', '#f0e4c4', '#1f5d4c', '#1f5d4c', '#c9a03c'];
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const m = (a: number, b: number) => ((a % b) + b) % b;
const shade = (c: string, k: number) => { const n = parseInt(c.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)} ${f((n >> 8) & 255)} ${f(n & 255)})`; };
const U = [...new Set(WC)];

export const M175SarongPlaid: React.FC = () => {
  const t = useT(), k = t * PER, n = Math.floor(k + 1e-6), u = k - n, slide = sm(u / 0.6), adv = sm((u - 0.62) / 0.36), left = n % 2 === 0;
  const base = -((n) * 0) , FY = 560; // garis tenun
  const Wl = NX * S, xs = -14 * S, over = (i: number, j: number) => m(i + j, 2) === 0;
  const Weft: React.FC<{j: number; y: number; dx?: number; fresh?: boolean}> = ({j, y, dx = 0}) => { const c = m(j, PER); return (
    <g transform={`translate(${dx} 0)`}><rect x={xs} y={y - 27} width={Wl} height={54} rx={20} fill={`url(#h${U.indexOf(WC[c])})`} />
      <path d={`M${xs} ${y - 8}H${xs + Wl}M${xs} ${y + 9}H${xs + Wl}`} stroke={shade(WC[c], -0.45)} strokeWidth={2.6} strokeDasharray="20 9" opacity={0.55} /></g>); };
  const Warps: React.FC<{j: number; y: number; from?: number; to?: number}> = ({j, y, from = -1e9, to = 1e9}) => <>{Array.from({length: NX}, (_, i) => over(i, j) && xs + i * S > from && xs + i * S < to ? <g key={i} transform={`translate(${xs + i * S} ${y})`}><rect x={2} y={-39} width={S - 4} height={78} rx={25} fill="#04110d" opacity={0.42} transform="translate(4 7)" /><rect x={4} y={-39} width={S - 8} height={78} rx={25} fill={`url(#v${U.indexOf(WC[m(i, PER)])})`} /><path d={`M${S * 0.36} -26L${S * 0.46} 26M${S * 0.58} -26L${S * 0.68} 26`} stroke={shade(WC[m(i, PER)], -0.4)} strokeWidth={2.4} opacity={0.5} /></g> : null)}</>;
  const rows = Array.from({length: 13}, (_, r) => ({j: n - 1 - r, y: FY - (r + 1) * S - adv * S + base}));
  const cur = {j: n, y: FY - adv * S};
  return (
    <AbsoluteFill style={{background: '#0d2a22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {U.map((c, i) => <React.Fragment key={i}><linearGradient id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shade(c, -0.25)} /><stop offset="0.35" stopColor={shade(c, 0.28)} /><stop offset="1" stopColor={shade(c, -0.55)} /></linearGradient><linearGradient id={`v${i}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={shade(c, -0.3)} /><stop offset="0.35" stopColor={shade(c, 0.32)} /><stop offset="1" stopColor={shade(c, -0.55)} /></linearGradient></React.Fragment>)}
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3ead2" /><stop offset="0.22" stopColor="#f3ead2" stopOpacity="0.92" /><stop offset="0.46" stopColor="#f3ead2" stopOpacity="0" /></linearGradient>
          <radialGradient id="vg" cx="0.5" cy="0.6" r="0.8"><stop offset="0.5" stopColor="#04110d" stopOpacity="0" /><stop offset="1" stopColor="#04110d" stopOpacity="0.6" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7bb" /><stop offset="0.5" stopColor="#c98a48" /><stop offset="1" stopColor="#6d3f19" /></linearGradient>
        </defs>
        <g transform="translate(960 600) rotate(-14) skewX(-10) translate(-960 -560)">
          <rect x={-900} y={-600} width={3800} height={2400} fill="#081a15" />
          {/* loseng belum ditenun */}
          {Array.from({length: NX}, (_, i) => { const up = over(i, n) ? 1 : -1, op = Math.sin(Math.PI * Math.min(1, u / 0.62)); return <g key={i} transform={`translate(${xs + i * S} ${up * op * -9})`}><rect x={4} y={FY - 60} width={S - 8} height={1100} fill="#04110d" opacity={0.4} transform="translate(8 14)" /><rect x={4 + (up < 0 ? 3 * op : 0)} y={FY - 60} width={S - 8 - (up < 0 ? 6 * op : 0)} height={1100} fill={`url(#v${U.indexOf(WC[m(i, PER)])})`} opacity={1} />{up < 0 && <rect x={4} y={FY - 60} width={S - 8} height={1100} fill="#04110d" opacity={0.4 * op} />}</g>; })}
          {rows.slice().reverse().map((r) => <g key={r.j}><Weft j={r.j} y={r.y} /><Warps j={r.j} y={r.y} /></g>)}
          {/* benang pakan baru + jarum tenun */}
          <Weft j={cur.j} y={cur.y + (1 - adv) * 26 * (1 - sm((u - 0.5) / 0.2))} dx={(left ? -1 : 1) * (1 - slide) * (Wl + 260)} />
          <g opacity={1}><Warps j={cur.j} y={cur.y + (1 - adv) * 26 * (1 - sm((u - 0.5) / 0.2))} from={left ? -1e9 : xs + (1 - slide) * (Wl + 260) - 40} to={left ? xs + Wl - (1 - slide) * (Wl + 260) : 1e9} /></g>
          {(() => { const x = left ? xs + Wl - (1 - slide) * (Wl + 260) : xs + (1 - slide) * (Wl + 260), y = cur.y + 26; return u < 0.6 ? <g transform={`translate(${x + (left ? 1 : -1) * 420 * slide} ${y}) scale(${left ? 1 : -1} 1)`}><path d="M-190 -20H60C130 -20 180 -8 220 4C180 18 130 26 60 26H-190Z" fill="#04110d" opacity={0.45} transform="translate(8 26)" /><path d="M-190 -24H60C130 -24 180 -12 220 0C180 14 130 24 60 24H-190Z" fill="url(#nd)" /><ellipse cx={-120} cy={0} rx={34} ry={8} fill="#3a1f0c" /><path d="M-170 -15H70" stroke="#fff3d6" strokeWidth={5} opacity={0.7} strokeLinecap="round" /></g> : null; })()}
        </g>
        <rect width={W} height={H} fill="url(#vg)" /><rect width={W} height={H} fill="url(#fade)" /><path d={`M0 0H${W}`} stroke="#fff" strokeWidth={wave(t, 1)} opacity={0} />
      </svg>
    </AbsoluteFill>
  );
};
