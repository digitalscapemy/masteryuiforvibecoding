import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Konstruktivis: jengkaut menggigit bangunan pangsapuri, lengan berayun, serpihan jatuh dan debu bertingkat. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const R = '#d62f22', K = '#17140f', C = '#f1e4c8', RB = many(6, 34, (r) => ({x: r() * 420 + 60, s: 10 + r() * 34, a: r() * 90, k: Math.floor(r() * 3)})), DB = many(8, 16, (r) => ({a: r(), v: r(), s: 8 + r() * 18, r: r() * 500 - 250}));
const HN = many(3, 520, (r) => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2}));

export const W284ExcavatorBite: React.FC = () => {
  const t = useT();
  const bt = ss(0.1, 0.26, t) - ss(0.42, 0.62, t), pl = ss(0.3, 0.42, t) - ss(0.7, 0.92, t), a1 = -52 + bt * 15 - pl * 5, a2 = 62 - bt * 16 + pl * 26, bk = -6 + bt * 40 - pl * 12 + (t > 0.62 && t < 0.72 ? 30 * Math.sin((t - 0.62) * 31.4) : 0);
  const px = 1330, py = 690, L1 = 520, LL2 = 400, r = Math.PI / 180, ex = px - Math.cos(a1 * r) * L1, ey = py + Math.sin(a1 * r) * L1, b2 = 90 - a2, wx = ex - Math.sin(b2 * r) * LL2 * 0.9, wy = ey + Math.cos(b2 * r) * LL2 * 0.9, dmg = ss(0.27, 0.34, t) - ss(0.84, 0.99, t), sh = bt > 0.9 && t < 0.42 ? wave(t, 30) * 3 : 0;
  return (
    <AbsoluteFill style={{background: '#f1e4c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} /><path d="M1920 0V760L820 0Z" fill={R} /><path d="M1920 0V420L1310 0Z" fill={K} /><circle cx={1500} cy={330} r={210} fill={C} /><circle cx={1500} cy={330} r={210} fill="none" stroke={K} strokeWidth={13} />
        {seq(9).map((i) => <path key={i} d={`M${-60 + i * 44} 0L${-400 + i * 44} 420`} stroke={i % 3 ? K : R} strokeWidth={i % 3 ? 5 : 15} opacity={0.9} />)}{seq(3).map((i) => <circle key={i} cx={1500} cy={330} r={250 + i * 44 + wave(t, 1, i * 0.2) * 6} fill="none" stroke={C} strokeWidth={5} opacity={0.6} />)}
        <path d="M0 900H1920V1080H0Z" fill={K} /><path d="M0 900H1920V916H0Z" fill={R} />{seq(16).map((i) => <path key={i} d={`M${i * 130 - 40} 1080l70 -110h46l-70 110z`} fill={R} />)}
        <g transform={`translate(${sh} 0)`}><path d={`M150 900V300H${640 - dmg * 40}L${620 - dmg * 90} ${340 + dmg * 60}L${670 - dmg * 130} ${400 + dmg * 30}L${640 - dmg * 160} 480L${680 - dmg * 120} 560L${660 - dmg * 30} 620H700V900Z`} fill={K} /><path d={`M150 900V300H330V900Z`} fill={R} /><path d="M130 284H650V310H130Z" fill={K} opacity={1 - dmg} /><path d={`M130 284H${600 - dmg * 50}V310H130Z`} fill={K} />
          {seq(6).map((j) => seq(5).map((i) => { const x = 178 + i * 100, y = 336 + j * 92; if (x > 560 - dmg * 100 && y < 610 && dmg > 0.3) return null; return <g key={`${i}-${j}`}><rect x={x} y={y} width={58} height={58} fill={i < 1.5 ? C : (i + j) % 4 ? C : '#e8a02a'} /><path d={`M${x + 29} ${y}v58M${x} ${y + 29}h58`} stroke={i < 1.5 ? R : K} strokeWidth={6} />{(i * 3 + j) % 5 === 0 && <path d={`M${x} ${y}l58 58`} stroke={K} strokeWidth={7} />}</g>; }))}
          {seq(4).map((i) => <path key={i} d={`M${560 - dmg * 40 + i * 9} ${470 + i * 34}q${40 + dmg * 60} ${-20 + i * 8} ${60 + dmg * 50} ${24 + wave(t, 4, i * 0.2) * 8}`} stroke={K} strokeWidth={6} fill="none" opacity={dmg} />)}<path d="M700 690H760V900H700Z" fill={R} /></g>
        {RB.map((q, i) => <rect key={i} x={-q.s / 2} y={-q.s / 2} width={q.s} height={q.s * 0.7} transform={`translate(${q.x + 560} ${898 - q.s * 0.2 - Math.max(0, 60 - Math.abs(q.x - 260) * 0.3) * (i % 3) / 2}) rotate(${q.a})`} fill={[K, R, '#8a7a5c'][q.k]} />)}
        <g><rect x={1130} y={820} width={500} height={92} rx={46} fill={K} /><rect x={1146} y={836} width={468} height={60} rx={30} fill="none" stroke={C} strokeWidth={7} strokeDasharray="22 12" strokeDashoffset={-bt * 34} />{seq(5).map((i) => <circle key={i} cx={1184 + i * 98} cy={866} r={22} fill={R} stroke={C} strokeWidth={5} />)}<rect x={1230} y={780} width={300} height={42} fill={K} />
          <path d="M1180 780V640H1420V560H1610Q1690 560 1690 640V780Z" fill={R} /><path d="M1560 560H1610Q1690 560 1690 640V780H1560Z" fill={K} /><path d="M1190 640V500H1360L1420 640Z" fill={K} /><path d="M1210 624V518H1346L1392 624Z" fill={C} /><path d="M1210 624V518H1260L1236 624Z" fill="#e8a02a" /><rect x={1600} y={500} width={26} height={62} fill={K} />{seq(4).map((i) => { const u = fr(t * 4 + i / 4); return <rect key={i} x={1600 - 13 * u + u * 60} y={478 - u * 170} width={26 + u * 34} height={26 + u * 34} fill={K} transform={`rotate(${u * 80} ${1613 + u * 60} ${490 - u * 170})`} opacity={(1 - u) * 0.75} />; })}<path d="M1210 700H1500M1210 734H1430" stroke={C} strokeWidth={9} /></g>
        <g strokeLinejoin="round"><path d={`M${px} ${py}L${(px + ex) / 2 + 20} ${(py + ey) / 2 - 90}L${ex} ${ey}`} stroke={K} strokeWidth={76} fill="none" strokeLinecap="round" /><path d={`M${px} ${py}L${(px + ex) / 2 + 20} ${(py + ey) / 2 - 90}L${ex} ${ey}`} stroke={R} strokeWidth={52} fill="none" strokeLinecap="round" /><path d={`M${px + 26} ${py - 60}L${(px + ex) / 2 + 40} ${(py + ey) / 2 - 20}`} stroke={C} strokeWidth={19} /><path d={`M${(px + ex) / 2 + 40} ${(py + ey) / 2 - 160}L${ex + 30} ${ey - 50}`} stroke={C} strokeWidth={17} />
          <path d={`M${ex + 40} ${ey - 40}L${wx} ${wy}`} stroke={K} strokeWidth={62} strokeLinecap="round" /><path d={`M${ex + 40} ${ey - 40}L${wx} ${wy}`} stroke={R} strokeWidth={38} strokeLinecap="round" /><circle cx={ex} cy={ey} r={30} fill={C} stroke={K} strokeWidth={12} />
          <g transform={`translate(${wx} ${wy}) rotate(${bk})`}><path d="M20 -30L-16 -26Q-110 0 -130 80Q-120 150 -40 160L56 130Q40 60 56 0Z" fill={K} /><path d="M6 -8Q-86 18 -100 84Q-92 126 -36 132L26 112Q12 54 24 6Z" fill={R} />{seq(4).map((i) => <path key={i} transform={`translate(${-122 + i * 26} ${106 + i * 15}) rotate(${26 + i * 4})`} d="M-14 0L-6 46L14 6Z" fill={C} stroke={K} strokeWidth={5} />)}<circle r={22} fill={C} stroke={K} strokeWidth={10} /></g></g>
        {DB.map((d, i) => { const s0 = 0.28 + d.a * 0.13, u = (t - s0) / 0.2; if (u < 0 || u > 1) return null; return <path key={i} transform={`translate(${600 + (d.v - 0.35) * 260 * u} ${440 + d.a * 120 - Math.sin(u * Math.PI) * 40 + u * u * 440}) rotate(${d.r * u}) scale(${Math.min(1, (1 - u) * 6)})`} d={`M${-d.s} ${-d.s * 0.4}L${d.s * 0.3} ${-d.s}L${d.s} ${d.s * 0.3}L${-d.s * 0.4} ${d.s * 0.8}Z`} fill={[K, R, C][i % 3]} stroke={K} strokeWidth={3} />; })}
        {seq(5).map((i) => { const u = (t - 0.42 - i * 0.012) / 0.22; return u > 0 && u < 1 ? <circle key={i} cx={560 + i * 90} cy={880 - u * 60} r={30 + u * 80} fill="none" stroke={K} strokeWidth={16 * (1 - u)} strokeDasharray="30 18" /> : null; })}
        {HN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? C : K} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
