import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view aksonometri: kotak dalam kotak dalam kotak; terbuka menegak, syiling kecil di teras, tertutup semula. */
const C = 0.866, OX = 1230, OY = 640;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const P = (x: number, y: number, z: number) => `${(OX + (x - y) * C).toFixed(1)},${(OY + (x + y) * 0.5 - z).toFixed(1)}`;
const pg = (...q: number[][]) => q.map((a) => P(a[0], a[1], a[2])).join(' ');
type Col = [string, string, string, string];
const V: Col = ['#ff6a4d', '#e8402a', '#bd2b1a', '#7d1a10'], WH: Col = ['#ffffff', '#e6e9ef', '#c9ced9', '#9aa2b3'];
/** Bekas terbuka atas: dinding dalam dahulu, kemudian dinding luar. */
const Tray: React.FC<{s: number; h: number; z: number; c: Col}> = ({s, h, z, c}) => { const w = 9, a = s - w; return <g strokeLinejoin="round"><polygon points={pg([-s, -s, z], [s, -s, z], [s, s, z], [-s, s, z])} fill={c[3]} /><polygon points={pg([-a, -a, z + 6], [a, -a, z + 6], [a, -a, z + h], [-a, -a, z + h])} fill={c[2]} /><polygon points={pg([-a, -a, z + 6], [-a, a, z + 6], [-a, a, z + h], [-a, -a, z + h])} fill={c[3]} opacity={0.75} /><polygon points={pg([-a, -a, z + 6], [a, -a, z + 6], [a, a, z + 6], [-a, a, z + 6])} fill={c[2]} opacity={0.85} /><polygon points={pg([-s, s, z + h], [-s, -s, z + h], [s, -s, z + h], [a, -a, z + h], [-a, -a, z + h], [-a, a, z + h])} fill={c[0]} /></g>; };
const Front: React.FC<{s: number; h: number; z: number; c: Col}> = ({s, h, z, c}) => { const a = s - 9; return <g strokeLinejoin="round"><polygon points={pg([-s, s, z], [s, s, z], [s, s, z + h], [-s, s, z + h])} fill={c[1]} /><polygon points={pg([s, -s, z], [s, s, z], [s, s, z + h], [s, -s, z + h])} fill={c[2]} /><polygon points={pg([-s, s, z + h], [s, s, z + h], [s, -s, z + h], [a, -a, z + h], [a, a, z + h], [-a, a, z + h])} fill={c[0]} /><polygon points={pg([-s * 0.34, s + 0.5, z + h * 0.32], [s * 0.34, s + 0.5, z + h * 0.32], [s * 0.34, s + 0.5, z + h * 0.62], [-s * 0.34, s + 0.5, z + h * 0.62])} fill={c[0]} opacity={0.8} /></g>; };
const Lid: React.FC<{s: number; z: number; c: Col}> = ({s, z, c}) => { const q = s + 7, h = 34; return <g strokeLinejoin="round"><polygon points={pg([-q, q, z], [q, q, z], [q, q, z + h], [-q, q, z + h])} fill={c[1]} /><polygon points={pg([q, -q, z], [q, q, z], [q, q, z + h], [q, -q, z + h])} fill={c[2]} /><polygon points={pg([-q, -q, z + h], [q, -q, z + h], [q, q, z + h], [-q, q, z + h])} fill={c[0]} /><polygon points={pg([-q, -14, z + h], [q, -14, z + h], [q, 14, z + h], [-q, 14, z + h])} fill={c[3]} opacity={0.3} /><polygon points={pg([q, -14, z], [q, 14, z], [q, 14, z + h], [q, -14, z + h])} fill={c[3]} opacity={0.4} /></g>; };
const B = [{s: 190, h: 230, c: V}, {s: 148, h: 178, c: WH}, {s: 108, h: 130, c: V}, {s: 70, h: 86, c: WH}];

export const W128NestedLoanBoxes: React.FC = () => {
  const t = (useT() + 0.45) % 1, e = [0, 1, 2, 3].map((i) => ss(0.04 + i * 0.075, 0.24 + i * 0.075, t) * (1 - ss(0.98 - 0.2 - i * 0.06, 0.98 - i * 0.06, t))), F = -330;
  // kedudukan z: kotak i naik dari kotak i-1
  const zb: number[] = [F]; for (let i = 1; i < 4; i++) zb[i] = zb[i - 1] + 7 + e[i] * (i === 1 ? 175 : i === 2 ? 140 : 108);
  const coinZ = zb[3] + 34 + e[3] * 92, lids = B.map((b, i) => zb[i] + b.h), top = coinZ + 60;
  const lz = B.map((_, i) => { const up = i === 3 ? top + 40 : i === 2 ? top + 105 : i === 1 ? top + 175 : top + 250; return lids[i] + Math.max(0, (up - lids[i])) * e[Math.min(3, i)]; });
  for (let i = 2; i >= 0; i--) lz[i] = Math.max(lz[i], lz[i + 1] + 38);
  const sc = Math.cos(TAU * t * 2);
  return (
    <AbsoluteFill style={{background: '#f3f4f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".64" cy=".5" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#eceef3" /><stop offset="1" stopColor="#ccd1dc" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a2018" stopOpacity=".45" /><stop offset="1" stopColor="#5a2018" stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0ae" /><stop offset=".5" stopColor="#f2b431" /><stop offset="1" stopColor="#b37310" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 15}, (_, i) => <polygon key={i} points={pg([-1500, -1000 + i * 150, F - 4], [1500, -1000 + i * 150, F - 4], [1500, -998 + i * 150, F - 4], [-1500, -998 + i * 150, F - 4])} fill="#b9c0cf" opacity={0.35} />)}
        <g transform="translate(1230 590) scale(.77) translate(-1230 -590)">
          <ellipse cx={OX + 30} cy={OY - F + 40} rx={440} ry={190} fill="url(#sh)" />
          <path d={`M${P(0, 0, F)}L${P(0, 0, lz[0] + 80)}`} stroke="#e8402a" strokeWidth={4} strokeDasharray="16 14" opacity={e[0] * 0.55} strokeDashoffset={-t * 120} />
          
          {/* susun: belakang luar → dalam → depan; bila terbuka setiap kotak berada di atas kotak luar */}
          
          {(() => { const n: React.ReactNode[] = []; const nest = (i: number): React.ReactNode => i > 3 ? <g transform={`translate(${OX} ${OY - coinZ})`}><g transform={`scale(${Math.max(0.07, Math.abs(sc))} 1)`}><circle r={44} fill="#8a560b" transform="translate(5 0)" /><circle r={44} fill="url(#gd)" stroke="#a66a10" strokeWidth={3} /><circle r={31} fill="none" stroke="#a66a10" strokeWidth={4} /><path d="M0 -20L6 -6L20 -6L9 3L13 17L0 8L-13 17L-9 3L-20 -6L-6 -6Z" fill="#a66a10" /></g><g opacity={e[3]}>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d="M0 -62V-76" stroke="#f2b431" strokeWidth={6} strokeLinecap="round" transform={`rotate(${k * 45 + t * 90})`} />)}</g></g> : <g key={i}><Tray s={B[i].s} h={B[i].h} z={zb[i]} c={B[i].c} />{nest(i + 1)}<Lid s={B[i].s} z={lz[i]} c={B[i].c} /><Front s={B[i].s} h={B[i].h} z={zb[i]} c={B[i].c} /></g>; n.push(nest(0)); return n; })()}
          {/* penutup terbuka dilukis semula di atas */}
          {[3, 2, 1, 0].map((i) => <Lid key={i} s={B[i].s} z={lz[i]} c={B[i].c} />).filter((_, k) => e[3 - k] > 0.02 || k === 3)}
        </g>
        {/* garis petunjuk */}
        {[0, 1, 2, 3].map((i) => { const y = 590 + (50 - zb[i] - B[i].h * 0.5) * 0.77, x = OX + B[i].s * 1.334 + 64; return <g key={i} opacity={e[Math.max(1, i)] * 0.9}><path d={`M${x - 40} ${y}h${90 - i * 6 + 60}`} stroke="#1f2a3f" strokeWidth={4} /><circle cx={x - 44} cy={y} r={8} fill="#e8402a" /><rect x={x + 120 - i * 6} y={y - 15} width={90 - i * 14} height={12} fill="#1f2a3f" /><rect x={x + 120 - i * 6} y={y + 5} width={56} height={9} fill="#9aa2b3" /></g>; })}
        <circle r={0} cx={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
