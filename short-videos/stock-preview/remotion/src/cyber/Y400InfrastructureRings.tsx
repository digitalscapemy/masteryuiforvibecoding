import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Emblem gelang kinetik: ikon tenaga, air, kereta api, kapal terbang, hospital berpusing seperti kunci kombinasi; apabila sejajar, segmen menyala. */
const NV = '#14284b', OR = '#ff7a1f', PA = '#f6f7f9', G2 = '#d5dbe5', CX = 660, CY = 540;
const IC: Record<string, React.ReactNode> = {
  power: <path d="M7 -40L-24 6H-3L-9 40L24 -8H3Z" fill="currentColor" />,
  water: <path d="M0 -40C22 -10 28 2 28 14A28 28 0 0 1 -28 14C-28 2 -22 -10 0 -40Z" fill="currentColor" />,
  train: <g fill="currentColor"><path d="M-26 -30Q-26 -38 -18 -38H18Q26 -38 26 -30V16Q26 24 18 24H-18Q-26 24 -26 16ZM-18 -26V-6H18V-26Z" fillRule="evenodd" /><path d="M-18 28L-30 42H-20L-10 28ZM18 28L30 42H20L10 28Z" /></g>,
  plane: <path d="M0 -42C6 -42 7 -30 7 -20L40 4V13L7 4V24L18 33V40L0 35L-18 40V33L-7 24V4L-40 13V4L-7 -20C-7 -30 -6 -42 0 -42Z" fill="currentColor" />,
  med: <path d="M-30 -36H30Q38 -36 38 -28V30H-38V-28Q-38 -36 -30 -36ZM-8 -24V-10H-22V4H-8V18H8V4H22V-10H8V-24Z" fillRule="evenodd" fill="currentColor" />,
  factory: <path d="M-38 38V-4L-14 -20V-4L10 -20V-4H14L18 -40H30L36 -4V38ZM-26 10V22H-14V10ZM-6 10V22H6V10ZM14 10V22H26V10Z" fillRule="evenodd" fill="currentColor" />,
  net: <g fill="none" stroke="currentColor" strokeWidth={8}><path d="M0 -26L-26 20H26Z" /><circle cy={-28} r={8} fill="currentColor" /><circle cx={-27} cy={22} r={8} fill="currentColor" /><circle cx={27} cy={22} r={8} fill="currentColor" /></g>,
  fuel: <path d="M-24 -36H12V36H-24ZM-15 -26V-6H3V-26ZM16 -18L30 -6V22Q30 30 23 30Q16 30 16 22Z" fillRule="evenodd" fill="currentColor" />,
};
const K = Object.keys(IC);
const ez = (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);
// gerakan bertangga: jumlah = 360/n * langkah * 4, tahan di antara
const stp = (t: number, d: number, off: number) => { const u = t * 4, i = Math.floor(u), f = Math.min(1, Math.max(0, (u - i - off) / 0.42)); return (i + ez(f)) * d; };
const seg = (a0: number, a1: number, r0: number, r1: number) => { const p = (a: number, r: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; return `M${p(a0, r0)}L${p(a0, r1)}A${r1} ${r1} 0 0 1 ${p(a1, r1)}L${p(a1, r0)}A${r0} ${r0} 0 0 0 ${p(a0, r0)}Z`; };
const RNG = [{r0: 372, r1: 486, n: 8, d: 90, off: 0.02, s: 1, f: 0}, {r0: 248, r1: 360, n: 8, d: -90, off: 0.14, s: 0.86, f: 3}, {r0: 146, r1: 236, n: 4, d: 180, off: 0.26, s: 0.74, f: 1}];
export const Y400InfrastructureRings: React.FC = () => {
  const t = useT(), u = (t * 4) % 1, lk = u > 0.7 ? Math.sin(Math.PI * Math.min(1, (u - 0.7) / 0.29)) ** 2 : 0, bad = Math.floor(t * 4) % 2 === 1;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b" cx="0.34" cy="0.5" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3e8ef" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        {/* geometri latar */}
        <g fill="none" stroke={G2} strokeWidth={3}>{[590, 700, 820, 950, 1090].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} strokeDasharray={i % 2 ? '4 18' : '120 40'} strokeLinecap="round" transform={`rotate(${(i % 2 ? -1 : 1) * t * 360} ${CX} ${CY})`} />)}</g>
        {Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU + TAU * t, r = 590 + (i % 3) * 115; return <circle key={i} cx={CX + Math.cos(a) * r} cy={CY + Math.sin(a) * r} r={9 + (i % 3) * 4} fill={i % 3 ? NV : OR} />; })}
        <circle cx={CX + 10} cy={CY + 18} r={512} fill="#b8c1cf" opacity={0.5} /><circle cx={CX} cy={CY} r={510} fill="#fff" stroke={NV} strokeWidth={8} />
        {Array.from({length: 64}, (_, i) => <path key={i} d={`M0 -508V-${i % 8 ? 498 : 490}`} stroke={NV} strokeWidth={i % 8 ? 3 : 7} transform={`translate(${CX} ${CY}) rotate(${i * 5.625})`} />)}
        {/* gelang */}
        <g transform={`translate(${CX} ${CY})`}>{RNG.map((R, q) => { const rot = stp(t, R.d, R.off), rm = (R.r0 + R.r1) / 2; return <g key={q} transform={`rotate(${rot})`}>{Array.from({length: R.n}, (_, i) => { const w = TAU / R.n, a = i * w, sa = ((((a * 180) / Math.PI + rot) % 360) + 360) % 360, near = Math.min(sa, 360 - sa) < 3, on = near ? lk : 0, base = (i + q) % 2 === 0; const key = K[(i * (q === 1 ? 3 : 1) + R.f) % 8]; return <g key={i}><path d={seg(a - w / 2 + 0.012, a + w / 2 - 0.012, R.r0, R.r1)} fill={base ? NV : '#e6ebf2'} />{on > 0 && <path d={seg(a - w / 2 + 0.012, a + w / 2 - 0.012, R.r0, R.r1)} fill={OR} opacity={on} />}<g transform={`rotate(${(a * 180) / Math.PI}) translate(0 ${-rm}) scale(${R.s}) rotate(${-(a * 180) / Math.PI - rot})`} style={{color: on > 0.4 || base ? '#fff' : NV}}>{IC[key]}</g></g>; })}</g>; })}
          {/* teras: mangga */}
          <circle r={134} fill={NV} /><circle r={134} fill={OR} opacity={lk * (bad ? 1 : 0.55)} /><circle r={116} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} strokeDasharray="18 12" transform={`rotate(${-t * 360})`} /><g transform="translate(0 6)"><path d="M-27 -16V-36A27 27 0 0 1 27 -36V-16" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" transform={`translate(0 ${-17 * (bad ? lk : 0)})`} /><rect x={-44} y={-18} width={88} height={70} rx={13} fill="#fff" /><circle cy={10} r={10} fill={NV} /><path d="M0 12V32" stroke={NV} strokeWidth={9} strokeLinecap="round" /></g>
        </g>
        {/* penunjuk atas + gelombang sejajar */}
        <path d={`M${CX - 36} ${CY - 536 + 6 * lk}H${CX + 36}L${CX} ${CY - 484 + 6 * lk}Z`} fill={OR} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />{lk > 0.01 && <circle cx={CX} cy={CY} r={512 + (u - 0.7) * 260} fill="none" stroke={OR} strokeWidth={10 * lk} opacity={lk * 0.8} />}
        {/* aliran pada sinar kanan */}
        {[0, 1, 2].map((i) => { const y = CY - 90 + i * 90, x0 = CX + Math.sqrt(516 ** 2 - (y - CY) ** 2); return <g key={i}><path d={`M${x0} ${y}H${1290 + i * 40}`} stroke={G2} strokeWidth={10} strokeLinecap="round" /><path d={`M${x0} ${y}H${1290 + i * 40}`} stroke={i === 1 ? OR : NV} strokeWidth={10} strokeDasharray="26 54" strokeDashoffset={-t * 80 * (8 + i * 2)} strokeLinecap="round" /><circle cx={1310 + i * 40} cy={y} r={17 + 3 * wave(t, 4, i * 0.3)} fill="#fff" stroke={i === 1 ? OR : NV} strokeWidth={8} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
