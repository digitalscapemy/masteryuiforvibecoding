import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Geometri rata pertengahan abad: bongkah kayu bil pelbagai saiz jatuh atas papan imbang; papan makin condong hingga semuanya menggelongsor jatuh. */
const PX = 1270, PY = 812, L = 500, r = mulberry32(132);
const DUST = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 4, p: r()}));
type B = {x: number; y: number; w: number; h: number; f: 'r' | 'a' | 't'; k: number; i: number; tilt: number};
const BL: B[] = [
  {x: -250, y: 0, w: 236, h: 128, f: 'r', k: 0, i: 0, tilt: -4}, {x: 30, y: 0, w: 262, h: 104, f: 'r', k: 1, i: 1, tilt: -3}, {x: 300, y: 0, w: 176, h: 206, f: 'r', k: 2, i: 2, tilt: 1.5},
  {x: -272, y: 128, w: 158, h: 138, f: 'a', k: 3, i: 3, tilt: -2}, {x: 22, y: 104, w: 196, h: 168, f: 'r', k: 4, i: 4, tilt: -1}, {x: 290, y: 206, w: 236, h: 92, f: 'r', k: 3, i: 5, tilt: 3},
  {x: 36, y: 272, w: 140, h: 118, f: 't', k: 0, i: 6, tilt: 4}, {x: 312, y: 298, w: 150, h: 150, f: 'a', k: 1, i: 7, tilt: 8},
];
const PAL = [['#e4572e', '#f58a62', '#b13c1a'], ['#f2b134', '#ffd57e', '#bd7f12'], ['#3fa7a0', '#7fd0c8', '#22736e'], ['#e9d8b4', '#fff2d6', '#b99c68'], ['#d98a9c', '#f3b9c4', '#a45a6e']];
const land = (n: number) => 0.07 + n * 0.082, SP = 0.745;
const cl = (v: number) => Math.min(1, Math.max(0, v)), ez = (v: number) => { const u = cl(v); return u * u * (3 - 2 * u); };

const Icon: React.FC<{i: number; c: string}> = ({i, c}) => {
  const s = {stroke: c, strokeWidth: 8, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (i) {
    case 0: return <path d="M0 -36C18 -10 26 2 26 14A26 24 0 0 1 -26 14C-26 2 -18 -10 0 -36Z" fill={c} />;
    case 1: return <path d="M10 -36L-24 6H-3L-10 36L24 -8H4Z" fill={c} />;
    case 2: return <g><path d="M-26 -40H26V40L13 30L0 40L-13 30L-26 40Z" fill={c} /><path d="M-13 -20H13M-13 -3H13M-13 13H3" stroke="#22736e" strokeWidth={6} strokeLinecap="round" /></g>;
    case 3: return <path d="M2 -36C24 -14 28 2 24 16A25 25 0 0 1 -24 16C-26 2 -14 -4 -12 -18C-4 -14 0 -22 2 -36Z" fill={c} />;
    case 4: return <path d="M-38 0L0 -34L38 0H27V34H9V12H-9V34H-27V0Z" fill={c} />;
    case 5: return <g transform="translate(0 4)"><path d="M-46 10V-4L-28 -10L-16 -28H16L30 -10L46 -4V10Z" fill={c} /><circle cx={-25} cy={12} r={11} fill={c} stroke="#e9d8b4" strokeWidth={5} /><circle cx={25} cy={12} r={11} fill={c} stroke="#e9d8b4" strokeWidth={5} /></g>;
    case 6: return <g transform="translate(0 14)"><path d="M-30 -14Q0 -40 30 -14M-17 2Q0 -13 17 2" {...s} /><circle cy={18} r={7} fill={c} /></g>;
    default: return <g transform="translate(0 6)"><rect x={-20} y={-36} width={40} height={72} rx={8} fill={c} /><rect x={-13} y={-25} width={26} height={43} fill="#bd7f12" /></g>;
  }
};
const shape = (b: B) => b.f === 'r' ? `M${-b.w / 2} 0V${-b.h}H${b.w / 2}V0Z` : b.f === 'a' ? `M${-b.w / 2} 0V${-b.h * 0.5}A${b.w / 2} ${b.h * 0.5} 0 0 1 ${b.w / 2} ${-b.h * 0.5}V0Z` : `M${-b.w / 2} 0L${-b.w * 0.36} ${-b.h}H${b.w * 0.36}L${b.w / 2} 0Z`;

export const W132BillBlocks: React.FC = () => {
  const t = useT();
  // sudut papan: tindak balas teredam bagi setiap pendaratan, kemudian tumpah dan kembali rata
  let th = 0; BL.forEach((b, n) => { const x = t - land(n); if (x > 0) th += (b.tilt - (n ? BL[n - 1].tilt : 0)) * (1 - Math.exp(-x * 34) * Math.cos(x * 90)); });
  th += 17 * ez((t - 0.7) / 0.12); const back = ez((t - 0.89) / 0.09); th = th * (1 - back) - 3 * Math.sin(Math.PI * cl((t - 0.95) / 0.05)) * Math.sin(Math.PI * cl((t - 0.95) / 0.05));
  return (
    <AbsoluteFill style={{background: '#12403a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a5148" /><stop offset="1" stopColor="#0d332e" /></linearGradient>
          <linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a066" /><stop offset="1" stopColor="#a86c38" /></linearGradient>
          {BL.map((b, i) => <clipPath key={i} id={`b${i}`}><path d={shape(b)} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={PX} cy={560} r={450 + wave(t, 1) * 8} fill="#1f6156" /><circle cx={PX} cy={560} r={322 + wave(t, 1, 0.2) * 8} fill="#287266" />
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 26} cy={d.y + wave(t, 1, d.p + 0.25) * 18} r={d.s} fill="#f2d9a0" opacity={0.16 + 0.12 * wave(t, 2, d.p)} />)}
        <rect y={960} width={W} height={120} fill="#0a2824" /><rect y={960} width={W} height={6} fill="#2f7d70" />
        <ellipse cx={PX} cy={966} rx={250} ry={15} fill="#041512" opacity={0.6} />
        {/* tapak */}
        <path d={`M${PX - 128} 962L${PX - 26} ${PY + 26}H${PX + 26}L${PX + 128} 962Z`} fill="#c65a32" /><path d={`M${PX} ${PY + 26}H${PX + 26}L${PX + 128} 962H${PX + 20}Z`} fill="#98401f" />
        <g transform={`translate(${PX} ${PY}) rotate(${th})`}>
          <rect x={-L} y={0} width={L * 2} height={34} rx={9} fill="url(#pk)" />{[0, 1, 2].map((k) => <path key={k} d={`M${-L + 24 + k * 60} ${9 + k * 8}Q${-100 + k * 90} ${3 + k * 9} ${L - 40 - k * 80} ${10 + k * 7}`} stroke="#7d4a20" strokeWidth={2.5} fill="none" opacity={0.5} />)}
          <rect x={-L} y={0} width={L * 2} height={5} rx={2.5} fill="#f4c994" />
          {BL.map((b, n) => {
            const lt = land(n), f = (t - (lt - 0.055)) / 0.055; if (f <= 0) return null;
            const drop = f < 1 ? 1000 * (1 - f * f) : 0, x = t - lt, hit = x > 0 ? Math.exp(-x * 60) * Math.sin(x * 190) : 0;
            const q = Math.max(0, (t - SP - ((L - b.x) / (2 * L)) * 0.035 - (b.y ? 0 : 0.006)) / 0.17), sx = 1750 * q * q, over = Math.max(0, b.x + sx - L);
            const fall = over * over * 0.0021, rot = Math.min(200, over * 0.16) * (n % 2 ? 1 : 0.7);
            if (b.x + sx > 1900) return null;
            const p = PAL[b.k];
            return <g key={n} transform={`translate(${b.x + sx} ${-b.y - drop + fall}) rotate(${(f < 1 ? (1 - f) * (n % 2 ? 9 : -9) : hit * 1.6) } 0 0) rotate(${rot} 0 ${-b.h / 2}) scale(${1 + hit * 0.02} ${1 - hit * 0.035})`}>
              <path d={shape(b)} fill={p[0]} />
              <g clipPath={`url(#b${n})`}><rect x={-b.w / 2} y={-b.h} width={b.w} height={11} fill={p[1]} opacity={b.f === 'a' ? 0 : 1} /><rect x={b.w / 2 - 20} y={-b.h} width={20} height={b.h} fill={p[2]} opacity={0.55} />{[0.24, 0.5, 0.78].map((v, k) => <path key={k} d={`M${-b.w / 2} ${-b.h * v}Q${-b.w * 0.1} ${-b.h * v - 14 + k * 9} ${b.w / 2} ${-b.h * v + 5}`} stroke={p[2]} strokeWidth={2.5} fill="none" opacity={0.35} />)}<rect x={-b.w / 2} y={-9} width={b.w} height={9} fill={p[2]} opacity={0.6} /></g>
              <g transform={`translate(${-6} ${-b.h * (b.f === 'a' ? 0.46 : 0.49)}) scale(${b.h < 110 ? 0.82 : 1})`}><Icon i={b.i} c={b.k === 3 ? '#7a4a22' : '#fff4dc'} /></g>
            </g>;
          })}
          {/* percik pendaratan */}
          {BL.map((b, n) => { const x = (t - land(n)) / 0.035; if (x <= 0 || x >= 1) return null; return <g key={n} stroke="#ffe7b8" strokeWidth={6 * (1 - x)} strokeLinecap="round">{[-1, 1].map((d) => [0, 1].map((k) => <path key={`${d}${k}`} d={`M${b.x + d * (b.w / 2 + 12 + x * 40)} ${-b.y - 8 - k * 18}l${d * 26} ${-6 - k * 16}`} />))}</g>; })}
        </g>
        <circle cx={PX} cy={PY + 20} r={21} fill="#f2b134" /><circle cx={PX} cy={PY + 20} r={8} fill="#8a5a10" />
      </svg>
    </AbsoluteFill>
  );
};
