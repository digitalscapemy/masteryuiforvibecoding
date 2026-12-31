import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Grid jubin app pastel; satu cuma pelekat yang mengelupas dan menutup lubang gelap. */
const COL = [['#ffd1d8', '#f58ca0'], ['#d3e4ff', '#7ea6ef'], ['#d9f2dd', '#74bf86'], ['#ffe9c2', '#eeb14c'], ['#e6dcff', '#9d83e6'], ['#cdf0f0', '#58b7ba']];
const G = 300, SZ = 220;
const Icon: React.FC<{k: number; c: string}> = ({k, c}) => (
  <g fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round">{[
    <path key={0} d="M-50 -30H50V34H-6L-34 58V34H-50Z" />, <g key={1}><circle r={48} /><path d="M0 -24V4L20 18" /></g>, <path key={2} d="M-46 40V-4M-14 40V-40M18 40V-20M50 40V-52" />, <g key={3}><rect x={-52} y={-36} width={104} height={78} rx={14} /><circle cy={4} r={20} /></g>,
    <path key={4} d="M0 46C-70 0 -46 -48 -16 -44C-4 -42 0 -30 0 -26C0 -30 4 -42 16 -44C46 -48 70 0 0 46Z" />, <path key={5} d="M-30 44V-40L46 -54V28M-30 44a16 14 0 1 1 -32 0a16 14 0 1 1 32 0M46 28a16 14 0 1 1 -32 0a16 14 0 1 1 32 0" />, <path key={6} d="M0 -54L16 -16L56 -14L24 12L36 52L0 28L-36 52L-24 12L-56 -14L-16 -16Z" />, <path key={7} d="M-50 0L-50 46H50V0M0 26V-52M-26 -28L0 -54L26 -28" />][k % 8]}</g>
);

export const Y129PeelingApp: React.FC = () => {
  const t = useT();
  const u0 = 0.5 - 0.5 * Math.cos(2 * Math.PI * t), u = 0.18 + 0.54 * u0 * u0 * (3 - 2 * u0);
  const cells: [number, number][] = []; for (let y = -1; y < 5; y++) for (let x = -1; x < 8; x++) cells.push([x, y]);
  const hero: [number, number] = [2, 2];
  // lipatan pepenjuru: garis x + y = L; sudut kanan bawah tergulung ke atas kiri
  const h = SZ / 2, L = 2 * h - u * 2.05 * h * 1.1, a = Math.max(-h, L - h), fold = `${h},${a} ${a},${h}`;
  const pt = L >= 0 ? `M${-h} ${-h}H${h}V${L - h}L${L - h} ${h}H${-h}Z` : `M${-h} ${-h}H${L + h}L${-h} ${L + h}Z`;
  const flap = L >= 0 ? `M${h} ${L - h}L${L - h} ${h}Q${L * 0.42 - h * 0.42} ${L * 0.62} ${L - h} ${L - h}Q${L * 0.62} ${L * 0.42 - h * 0.42} ${h} ${L - h}Z` : '';
  return (
    <AbsoluteFill style={{background: '#eef0f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fafbfe" /><stop offset="1" stopColor="#d9dde8" /></linearGradient>
          <radialGradient id="hole" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#05060a" /><stop offset=".7" stopColor="#171b28" /><stop offset="1" stopColor="#343b50" /></radialGradient>
          <linearGradient id="fl" gradientUnits="userSpaceOnUse" x1={L - h + 30} y1={L - h + 30} x2={(L - h + h) / 2 + 20} y2={(L - h + h) / 2 + 20}><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#d6dae6" /><stop offset="1" stopColor="#9aa1b8" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8e97b3" stopOpacity=".55" /><stop offset="1" stopColor="#8e97b3" stopOpacity="0" /></linearGradient>
          <clipPath id="hc"><rect x={-h} y={-h} width={SZ} height={SZ} rx={54} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(150 -40) rotate(-12) scale(1.08)">
          {cells.map(([x, y], i) => {
            const X = x * G, Y = y * G + 60, c = COL[(((x * 2 + y * 3) % 6) + 6) % 6], me = x === hero[0] && y === hero[1], dist = Math.hypot(x - 3.5, y - 1.2);
            const lift = me ? 0 : 5 + 5 * wave(t, 1, -dist * 0.16), fade = Math.max(0.16, Math.min(1, 1.25 - Math.max(0, x - 3) * 0.33));
            if (me) return <g key={i} transform={`translate(${X} ${Y})`}>
              <rect x={-h - 5} y={-h - 5} width={SZ + 10} height={SZ + 10} rx={58} fill="#cfd4e2" /><rect x={-h} y={-h} width={SZ} height={SZ} rx={54} fill="url(#hole)" />
              <g clipPath="url(#hc)">{[0, 1, 2, 3].map((k) => { const q = (t * 4 + k / 4) % 1; return <rect key={k} x={-h * q} y={-h * q} width={SZ * q} height={SZ * q} rx={54 * q} fill="none" stroke="#ff4257" strokeWidth={5 * q} opacity={Math.sin(Math.PI * q) * 0.7} />; })}<circle r={20 + 4 * wave(t, 4)} fill="#ff4257" /><circle cx={-6} cy={-7} r={6} fill="#ffc6cc" /></g>
            </g>;
            return <g key={i} transform={`translate(${X} ${Y - lift})`} opacity={fade}>{[34, 22, 10].map((s, k) => <rect key={k} x={-h + 6 + k * 2} y={-h + 14 + lift} width={SZ + s - 12} height={SZ + s - 8} rx={60} fill="#7f89a8" opacity={0.08} />)}<rect x={-h} y={-h} width={SZ} height={SZ} rx={54} fill={c[0]} /><path d={`M${-h + 30} ${-h + 7}H${h - 44}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.9} /><Icon k={((x * 3 + y * 5) % 8 + 8) % 8} c={c[1]} /></g>;
          })}
          <g transform={`translate(${hero[0] * G} ${hero[1] * G + 60})`}>
            <g clipPath="url(#hc)"><path d={pt} fill="#000" opacity={0.5} transform={`translate(${8 + u * 12} ${10 + u * 12})`} /><path d={pt} fill="#b6e36b" /><clipPath id="pc"><path d={pt} /></clipPath><g clipPath="url(#pc)"><path d="M-48 2L-14 38L52 -36" fill="none" stroke="#4d8a1c" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g></g>
            {flap && <g><path d={flap} fill="#4a5270" opacity={0.3} transform="translate(-10 -4)" /><path d={flap} fill="url(#fl)" /><polyline points={fold} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} /></g>}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
