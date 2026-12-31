import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu: bank di atas tiang kayu rapuh di paya, tiang bergoyang, riak berarak dan burung hitam melintas. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const K = '#1b1613', C = '#efe4cb', RR = '#b03a22';
const wl = (y: number, a: number, n: number, ph: number) => { let s = `M-20 ${y}`; for (let x = -20; x <= 1960; x += 40) s += `L${x} ${(y + Math.sin(TAU * (x / 1920 * n + ph)) * a).toFixed(1)}`; return s; };
const gouge = (seed: number, x: number, y: number, w: number, h: number, n: number) => { const r = mulberry32(seed); let s = ''; for (let i = 0; i < n; i++) { const a = x + r() * w, b = y + r() * h, l = 14 + r() * 46; s += `M${a.toFixed(0)} ${b.toFixed(0)}q${l / 2} -5 ${l} 0q${-l / 2} 5 ${-l} 0Z`; } return s; };
const SKY = many(4, 30, (r, i) => ({y: 40 + i * 21, n: 1 + Math.floor(r() * 3), a: 4 + r() * 12, p: r(), w: 3 + r() * 7}));
const REED = many(9, 60, (r) => ({x: r() < 0.55 ? r() * 420 : 1240 + r() * 700, h: 120 + r() * 240, w: r(), p: r()}));
const ST = [[430, 0], [540, 1], [660, 0], [780, 1], [890, 0], [1000, 1]];

export const W247StiltsBank: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1) * 2.4 + wave(t, 3) * 0.7, BYY = 640, top = (x: number) => { const a = sw * 0.0174; return [710 + (x - 710) * Math.cos(a) + sw * 9, BYY + (x - 710) * Math.sin(a)]; };
  return (
    <AbsoluteFill style={{background: '#efe4cb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} />
        {SKY.map((s, i) => <path key={i} d={wl(s.y, s.a, s.n, s.p + t * (i % 2 ? 1 : -1))} stroke={K} strokeWidth={s.w * (0.5 + s.y / 800)} fill="none" opacity={0.9} strokeDasharray={`${180 + i * 17} ${40 + (i * 13) % 50}`} />)}
        <circle cx={1420} cy={300} r={176} fill={C} /><circle cx={1420} cy={300} r={150} fill={RR} />{seq(9).map((i) => <path key={i} d={`M${1420 - Math.sqrt(Math.max(0, 150 ** 2 - (i * 30 - 118) ** 2))} ${182 + i * 30}H${1420 + Math.sqrt(Math.max(0, 150 ** 2 - (i * 30 - 118) ** 2))}`} stroke={C} strokeWidth={3 + i} />)}
        <path d="M0 690L180 600L300 650L470 570L640 660L900 610L1150 670L1330 580L1560 660L1750 600L1920 660V760H0Z" fill={K} /><path d={gouge(5, 20, 630, 1860, 110, 120)} fill={C} />
        <rect y={730} width={W} height={360} fill={K} />
        {seq(13).map((i) => <path key={i} d={wl(752 + i * 27, 4 + i * 1.1, 6 + (i % 3), (i % 2 ? t : -t) * 2 + i * 0.3)} stroke={C} strokeWidth={3 + i * 0.6} fill="none" strokeDasharray={`${60 + i * 11} ${36 + (i * 23) % 60}`} />)}
        {ST.map(([x, k], i) => { const [tx, ty] = top(x), bx = x + (k ? 14 : -10), by = 890 + (i % 3) * 34, mx = (tx + bx) / 2 + wave(t, 1, i * 0.15) * 7; return <g key={i}>
          <path d={`M${tx - 15} ${ty}Q${mx - 17} ${(ty + by) / 2} ${bx - 15} ${by}H${bx + 15}Q${mx + 15} ${(ty + by) / 2} ${tx + 15} ${ty}Z`} fill={C} stroke={K} strokeWidth={8} /><path d={`M${tx + 5} ${ty + 20}Q${mx + 5} ${(ty + by) / 2} ${bx + 5} ${by - 10}M${tx - 4} ${ty + 60}Q${mx - 5} ${(ty + by) / 2} ${bx - 4} ${by - 60}`} stroke={K} strokeWidth={4} fill="none" strokeDasharray="46 12 90 16" />
          <path d={`M${mx - 13} ${(ty + by) / 2 - 10}l10 14l-8 14l14 12`} stroke={RR} strokeWidth={6} fill="none" opacity={i % 2 ? 1 : 0} />{[0, 1].map((q) => { const u = fr(t * 2 + q / 2 + i * 0.17); return <ellipse key={q} cx={bx} cy={by} rx={20 + u * 60} ry={5 + u * 14} fill="none" stroke={C} strokeWidth={5 * (1 - u)} />; })}</g>; })}
        {[[430, 660], [540, 780], [780, 890], [1000, 890]].map(([a, b], i) => { const p = top(a), z = top(b); return <path key={i} d={`M${p[0]} ${p[1] + 30 + (i % 2) * 90}L${z[0]} ${z[1] + 120 - (i % 2) * 80}`} stroke={K} strokeWidth={22} />; })}{[[430, 660], [540, 780], [780, 890], [1000, 890]].map(([a, b], i) => { const p = top(a), z = top(b); return <path key={i} d={`M${p[0]} ${p[1] + 30 + (i % 2) * 90}L${z[0]} ${z[1] + 120 - (i % 2) * 80}`} stroke={C} strokeWidth={9} />; })}
        <g transform={`translate(${710 + sw * 9} ${BYY}) rotate(${sw})`}>
          <rect x={-360} y={-10} width={720} height={36} fill={C} stroke={K} strokeWidth={9} /><path d={gouge(8, -340, -2, 660, 20, 26)} fill={K} /><rect x={-310} y={-40} width={620} height={32} fill={C} stroke={K} strokeWidth={9} /><rect x={-280} y={-270} width={560} height={232} fill={K} /><path d={gouge(11, -270, -250, 520, 200, 40)} fill={RR} />
          {[-286, -186, -86, 38, 138, 238].map((x, i) => <g key={x}><rect x={x} y={-272} width={50} height={234} fill={C} stroke={K} strokeWidth={8} /><path d={`M${x + 33} -262V-48`} stroke={K} strokeWidth={8} strokeDasharray={`${40 + i * 9} 7`} /><path d={`M${x + 20} -250V-60`} stroke={K} strokeWidth={3} strokeDasharray="60 14" /></g>)}
          <rect x={-320} y={-316} width={640} height={46} fill={C} stroke={K} strokeWidth={9} /><path d={`M-300 -292H300`} stroke={K} strokeWidth={7} strokeDasharray="22 14" /><path d="M-350 -316L0 -460L350 -316Z" fill={C} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d="M-230 -330L0 -426L230 -330Z" fill={RR} stroke={K} strokeWidth={6} />{seq(9).map((i) => <path key={i} d={`M${-190 + i * 46} -334l${(4 - i) * -5} ${-70 + Math.abs(i - 4) * 16}`} stroke={C} strokeWidth={4} />)}
        </g>
        {REED.map((r, i) => { const b = wave(t, 2, r.p * 0.4 + r.x / 1500) * 16; return <g key={i}><path d={`M${r.x} 1090Q${r.x + b * 0.4} ${1090 - r.h * 0.5} ${r.x + b} ${1090 - r.h}`} stroke={C} strokeWidth={11} fill="none" /><path d={`M${r.x} 1090Q${r.x + b * 0.4} ${1090 - r.h * 0.5} ${r.x + b} ${1090 - r.h}`} stroke={K} strokeWidth={6} fill="none" />{r.w > 0.5 && <ellipse cx={r.x + b} cy={1090 - r.h} rx={10} ry={34} fill={r.w > 0.8 ? RR : K} stroke={C} strokeWidth={4} />}</g>; })}
        {seq(5).map((i) => { const u = fr(t + i * 0.07 + 0.2), x = 2050 - u * 2250, y = 150 + i * 34 + wave(t, 1, i * 0.2) * 24, f = wave(t, 10, i * 0.23) * 24; return <path key={i} d={`M${x - 44} ${y - f}Q${x - 18} ${y - 14 - f * 0.4} ${x} ${y}Q${x + 18} ${y - 14 - f * 0.4} ${x + 44} ${y - f}Q${x + 18} ${y - 2} ${x} ${y + 13}Q${x - 18} ${y - 2} ${x - 44} ${y - f}Z`} fill={K} stroke={C} strokeWidth={4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
