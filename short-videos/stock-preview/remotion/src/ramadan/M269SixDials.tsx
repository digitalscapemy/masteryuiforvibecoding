import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papan enam jam waktu solat gaya Bauhaus: setiap muka ada bentuk, langit dan kelajuan jarum sendiri. */
const S = 392, X0 = 716, Y0 = 118;
const C = {cream: '#f4ead6', red: '#d8432e', blue: '#21468b', yel: '#f0b429', ink: '#1f1d1b', pink: '#f1a7a0', teal: '#2f8f83'};
const D = [
  {bg: C.blue, f: C.cream, h: C.ink, m: C.red, k: 1, dir: 1, a: 156}, {bg: C.pink, f: C.yel, h: C.ink, m: C.blue, k: 2, dir: 1, a: 192}, {bg: C.yel, f: C.cream, h: C.blue, m: C.red, k: 1, dir: 1, a: 36},
  {bg: C.cream, f: C.teal, h: C.cream, m: C.yel, k: 2, dir: 1, a: 132}, {bg: C.red, f: C.pink, h: C.ink, m: C.cream, k: 1, dir: 1, a: 214}, {bg: C.ink, f: C.blue, h: C.cream, m: C.yel, k: 3, dir: 1, a: 250},
];
export const M269SixDials: React.FC = () => {
  const t = useT();
  const act = t * 6; // jam aktif bergilir
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="0.8" fill="#5a3a1a" opacity="0.13" /><circle cx="4" cy="3.500" r="0.7" fill="#fff" opacity="0.2" /></pattern></defs>
        <rect width={W} height={H} fill="#efe3ca" />
        {/* lajur kiri: garis dan bulatan besar tenang */}
        <rect x={118} y={118} width={14} height={844} fill={C.ink} /><rect x={118} y={934} width={480} height={28} fill={C.red} />
        <g transform={`translate(262 262)`}><circle r={110} fill={C.yel} /><g transform={`rotate(${t * 360})`}><path d="M0 -110A110 110 0 0 1 0 110Z" fill={C.ink} /></g><circle r={30} fill="#efe3ca" /></g>
        {[0, 1, 2, 3, 4, 5].map((i) => { let d = Math.abs(act - i - 0.5); d = Math.min(d, 6 - d); const on = Math.max(0, 1 - d * 1.1); return <g key={i}><circle cx={178 + i * 76} cy={880} r={13 + 12 * on} fill={[C.blue, C.pink, C.yel, C.teal, C.red, C.ink][i]} /></g>; })}
        {D.map((d, i) => {
          const cx = X0 + (i % 3) * S + S / 2, cy = Y0 + Math.floor(i / 3) * (S + 30) * 1.0 + S / 2; let q = Math.abs(act - i - 0.5); q = Math.min(q, 6 - q); const on = Math.max(0, 1 - q * 1.1), e = on * on * (3 - 2 * on), r = 150 + 12 * e, mA = d.a + 360 * d.k * t;
          return <g key={i}>
            <rect x={cx - S / 2 + 8} y={cy - S / 2 + 8} width={S - 16} height={S - 16} fill={d.bg} />
            {i === 0 && <><path d={`M${cx - S / 2 + 8} ${cy + 188}V${cy + 30}A188 188 0 0 1 ${cx + S / 2 - 8} ${cy + 30}V${cy + 188}Z`} fill="#3f6bbb" />{[[-150, -150], [150, -140], [-120, -90], [158, -60]].map(([x, y], j) => <circle key={j} cx={cx + x} cy={cy + y} r={6 + 3 * wave(t, 2, j * 0.3)} fill={C.cream} />)}</>}
            {i === 1 && Array.from({length: 16}, (_, j) => <path key={j} transform={`translate(${cx} ${cy}) rotate(${j * 22.5 + t * 45})`} d="M-14 0L0 -186L14 0Z" fill={C.red} />)}
            {i === 2 && <path d={`M${cx - S / 2 + 8} ${cy - S / 2 + 8}H${cx + S / 2 - 8}L${cx - S / 2 + 8} ${cy + S / 2 - 8}Z`} fill={C.red} />}
            {i === 3 && [0, 1, 2, 3, 4].map((j) => <rect key={j} x={cx - S / 2 + 8} y={cy - S / 2 + 26 + j * 76} width={S - 16} height={36} fill={C.pink} />)}
            {i === 4 && <><path d={`M${cx - S / 2 + 8} ${cy + 20}H${cx + S / 2 - 8}V${cy + S / 2 - 8}H${cx - S / 2 + 8}Z`} fill={C.blue} /><circle cx={cx} cy={cy + 20} r={186} fill={C.yel} clipPath={`inset(0 0 50% 0)`} /></>}
            {i === 5 && Array.from({length: 36}, (_, j) => <circle key={j} cx={cx - 165 + (j % 6) * 66} cy={cy - 165 + Math.floor(j / 6) * 66} r={3 + 4 * Math.max(0, wave(t, 2, j * 0.17))} fill={C.yel} />)}
            <circle cx={cx + 7} cy={cy + 9} r={r} fill={C.ink} opacity={0.22} /><circle cx={cx} cy={cy} r={r} fill={d.f} />
            {i === 0 && <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z`} fill={C.pink} />}{i === 1 && <circle cx={cx} cy={cy} r={92} fill={C.cream} />}{i === 2 && <path d={`M${cx} ${cy}V${cy - r}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`} fill={C.teal} />}{i === 3 && <circle cx={cx} cy={cy} r={104} fill={C.blue} />}{i === 4 && <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}Z`} fill={C.red} />}{i === 5 && <path d={`M${cx + 40} ${cy - 104}A110 110 0 1 0 ${cx + 40} ${cy + 104}A88 88 0 1 1 ${cx + 40} ${cy - 104}Z`} fill={C.cream} />}
            {Array.from({length: 12}, (_, j) => { const a = (j * TAU) / 12, x = cx + (r - 20) * Math.sin(a), y = cy - (r - 20) * Math.cos(a), big = j % 3 === 0; return i % 2 ? <circle key={j} cx={x} cy={y} r={big ? 9 : 5} fill={d.h} /> : <rect key={j} x={-5} y={-(big ? 14 : 8)} width={10} height={big ? 28 : 16} fill={d.h} transform={`translate(${x} ${y}) rotate(${j * 30})`} />; })}
            {i === 3 && null}
            <g transform={`translate(${cx} ${cy}) rotate(${d.a * 1.7})`}><path d="M-11 18V-78H11V18Z" fill={d.h} /></g><g transform={`translate(${cx} ${cy}) rotate(${mA})`}>{i === 5 || i === 1 ? <><path d="M-5 30V-120H5V30Z" fill={d.m} /><circle cy={-96} r={15} fill={d.m} /></> : <path d="M-7 34V-122H7V34Z" fill={d.m} />}</g><circle cx={cx} cy={cy} r={17} fill={d.h} /><circle cx={cx} cy={cy} r={6} fill={d.m} />
          </g>;
        })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
