import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Peta petak pasaran: jubin hijau terbalik menjadi merah merebak dari satu petak, kemudian pulih. Kanan sengaja kosong. */
type R = {x: number; y: number; w: number; h: number};
const r = mulberry32(77);
const split = (b: R, n: number, o: R[]) => {
  if (n <= 1 || b.w * b.h < 15000) { o.push(b); return; }
  const k = 0.36 + r() * 0.28, a = Math.round(n * k);
  if (b.w > b.h * 1.15) { const w = b.w * k; split({...b, w}, a, o); split({...b, x: b.x + w, w: b.w - w}, n - a, o); } else { const h = b.h * k; split({...b, h}, a, o); split({...b, y: b.y + h, h: b.h - h}, n - a, o); }
};
const GR: R[] = [{x: 90, y: 90, w: 520, h: 520}, {x: 622, y: 90, w: 620, h: 330}, {x: 90, y: 622, w: 520, h: 368}, {x: 622, y: 432, w: 350, h: 558}, {x: 984, y: 432, w: 258, h: 558}];
const T = GR.flatMap((g, gi) => { const o: R[] = []; split(g, [8, 9, 6, 7, 6][gi], o); return o.map((b) => ({...b, g: gi, s: r(), sp: Array.from({length: 8}, (_, i) => 0.15 + i * 0.09 + r() * 0.2)})); });
const SEED = [420, 760];
const cl = (u: number) => Math.max(0, Math.min(1, u)), ez = (u: number) => u * u * (3 - 2 * u);
export const W017TreemapFlip: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#20242c'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w17s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient>
          <radialGradient id="w17g" cx=".3" cy=".5" r=".8"><stop offset="0" stopColor="#363d4a" /><stop offset="1" stopColor="#171a20" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w17g)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${1320 + i * 50} 0V${H}`} stroke="#fff" strokeWidth={1.5} opacity={0.035} />)}{Array.from({length: 22}, (_, i) => <path key={i} d={`M1320 ${i * 50}H1920`} stroke="#fff" strokeWidth={1.5} opacity={0.035} />)}
        {T.map((b, i) => {
          const cx = b.x + b.w / 2, cy = b.y + b.h / 2, d = Math.hypot(cx - SEED[0], cy - SEED[1]) / 1050, a = 0.06 + d * 0.36 + b.s * 0.02, z = 0.6 + d * 0.26 + b.s * 0.02;
          const p = ez(cl((t - a) / 0.05)) - ez(cl((t - z) / 0.05)), c = Math.cos(p * Math.PI), red = p > 0.5, sc = Math.max(0.02, Math.abs(c)), l = 0.5 + 0.12 * wave(t, 2, b.s) + b.s * 0.22;
          const w = b.w - 10, h = b.h - 10, fill = red ? `hsl(${3 + b.s * 8} 72% ${30 + l * 26}%)` : `hsl(${152 + b.s * 12} 52% ${24 + l * 22}%)`, lift = Math.sin(p * Math.PI);
          const pw = Math.min(w * 0.62, 190), ph = Math.min(h * 0.3, 74), pts = b.sp.map((v, k) => `${(-pw / 2 + (k / 7) * pw).toFixed(1)},${((red ? v - 0.5 : 0.5 - v) * ph).toFixed(1)}`).join(' ');
          return (
            <g key={i} transform={`translate(${cx} ${cy - lift * 14})`}>
              {lift > 0.02 && <rect x={-w / 2} y={-h / 2 + 24} width={w} height={h} rx={10} fill="#000" opacity={0.35 * lift} />}
              <g transform={`scale(${sc} ${1 + lift * 0.05})`}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={fill} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="url(#w17s)" />
                {w > 96 && h > 86 && <g><polyline points={pts} transform={`translate(0 ${h * 0.12})`} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /><path transform={`translate(${-w / 2 + 30} ${-h / 2 + 30}) scale(${red ? 1 : -1})`} d="M0 11L-13 -9H13Z" fill="#fff" />{w > 150 && <rect x={-w / 2 + 54} y={-h / 2 + 24} width={Math.min(90, w * 0.3)} height={11} rx={5} fill="#fff" opacity={0.55} />}</g>}
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
