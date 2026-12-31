import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air musim sejuk: rumah burung kosong atas tiang, sehelai bulu melayang, dahan bergoyang dan salji halus. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const blob = (seed: number, n: number, rx: number, ry: number, j: number) => { const r = mulberry32(seed), p = seq(n).map((i) => { const a = i / n * TAU, k = 1 + (r() - 0.5) * j; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; }); let s = ''; p.forEach((q, i) => { const w = p[(i + 1) % n], m = `${((q[0] + w[0]) / 2).toFixed(1)} ${((q[1] + w[1]) / 2).toFixed(1)}`; s += i ? `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${m}` : `M${m}`; }); const w = p[1]; return s + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + w[0]) / 2).toFixed(1)} ${((p[0][1] + w[1]) / 2).toFixed(1)}Z`; };
const BL = many(3, 26, (r, i) => ({x: r() * W, y: r() * 800, d: blob(i + 20, 13, 150 + r() * 220, 90 + r() * 120, 0.6), c: ['#8fb0cc', '#b9cfe0', '#d9c6d6', '#a3bdd4'][Math.floor(r() * 4)], o: 0.1 + r() * 0.17}));
const TR = many(8, 15, (r, i) => ({x: i * 138 - 20 + r() * 40, h: 150 + r() * 220, w: 40 + r() * 46, o: 0.16 + r() * 0.2, s: i + 60}));
const SN = many(5, 90, (r) => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 6, q: r()}));
const SPT = many(6, 120, (r) => ({x: r() * W, y: r() * H, s: 0.7 + r() * 2.6, o: r() * 0.25}));
const TWG = 'M1960 96Q1760 120 1600 180T1290 206M1600 180Q1540 250 1500 330M1740 134Q1680 210 1700 290M1430 196Q1390 160 1330 150M1500 330L1460 370M1500 330L1524 384';

export const W277EmptyBirdhouse: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), fx = 560 + u * 330 + Math.sin(u * TAU * 2) * 120, fy = 430 + u * 540, fa = Math.cos(u * TAU * 2) * 46;
  return (
    <AbsoluteFill style={{background: '#eef1f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#c4d6e4', '#e9eef0 .6', '#f3ece6')}{L('wd', 0, '#8f5f42', '#c08a62 .4', '#a5714c')}{L('rd', 1, '#c2453a', '#96302c')}{G('ed', '#7f8fa0 .7 0', '#7f8fa0 1 .25')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{BL.map((b, i) => <g key={i} transform={`translate(${b.x + wave(t, 1, i * 0.13) * 20} ${b.y})`}><path d={b.d} fill={b.c} opacity={b.o} /><path d={b.d} transform="scale(.72) translate(30 14)" fill={b.c} opacity={b.o * 0.7} /></g>)}
        {TR.map((q, i) => <g key={i} transform={`translate(${q.x} 850)`} opacity={q.o}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-q.w * (1 - k * 0.2)} ${-k * q.h * 0.22}Q0 ${-k * q.h * 0.22 - 18} ${q.w * (1 - k * 0.2)} ${-k * q.h * 0.22}L${q.w * 0.1} ${-k * q.h * 0.22 - q.h * 0.36}Z`} fill={k % 2 ? '#4a6a80' : '#5a7a8c'} />)}</g>)}
        <path d="M0 850Q300 800 700 846T1400 836T1920 850V1080H0Z" fill="#f7f9fa" /><path d="M0 930Q400 880 820 930T1920 920V1080H0Z" fill="#dbe6ee" opacity={0.8} /><path d="M0 1000Q500 960 1000 1006T1920 990V1080H0Z" fill="#c4d4e0" opacity={0.6} />
        <g transform={`rotate(${wave(t, 1) * 0.8} 1960 96)`}><path d={TWG} stroke="#5f4638" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} /><path d={TWG} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" transform="translate(-3 -9)" opacity={0.9} />{[[1500, 332], [1460, 372], [1524, 386], [1700, 292], [1330, 150], [1290, 206]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.2) * 7})`}><circle cx={-8} cy={13} r={11} fill="#c2352f" opacity={0.9} /><circle cx={11} cy={19} r={12} fill="#d9493f" opacity={0.9} /><circle cx={7} cy={14} r={3.5} fill="#fff" opacity={0.8} /></g>)}</g>
        <path d="M560 990Q640 960 740 984Q700 1010 560 990Z" fill="#8fa6b8" opacity={0.5} />
        <g transform={`rotate(${wave(t, 2) * 0.7} 620 1000)`}>
          <path d="M604 990L600 560H648L642 992Z" fill="url(#wd)" /><path d="M634 566L632 990" stroke="#6b4530" strokeWidth={7} opacity={0.45} /><path d="M612 600q6 90 2 180M622 700q4 120 0 240" stroke="#5a3826" strokeWidth={3} fill="none" opacity={0.5} />
          <path d="M470 566L462 330L620 210L790 326L778 570Q620 584 470 566Z" fill="#d9b48c" /><path d="M620 210L790 326L778 570L640 576Z" fill="#b98a62" opacity={0.65} /><path d={blob(4, 11, 70, 46, 0.5)} transform="translate(540 480)" fill="#a5714c" opacity={0.25} />{[410, 470, 526].map((y) => <path key={y} d={`M468 ${y}Q620 ${y + 12} 782 ${y - 2}`} stroke="#8f6240" strokeWidth={3.5} fill="none" opacity={0.5} />)}
          <ellipse cx={622} cy={400} rx={56} ry={58} fill="#3a2a26" /><ellipse cx={632} cy={410} rx={40} ry={42} fill="#1f1614" opacity={0.7} /><path d="M568 390Q576 344 622 342" stroke="#f3dcc0" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M600 500H646V516H600Z" fill="#6b4530" /><path d="M622 506L566 526" stroke="#8f5f42" strokeWidth={15} strokeLinecap="round" /><path d="M584 440l-14 16l22 -6l-8 22l24 -18l10 16l8 -20" stroke="#c9a06a" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M424 356L616 176L836 350L806 372L618 226L448 380Z" fill="url(#rd)" /><path d="M420 346Q430 330 450 322L600 176Q618 158 636 174L826 328Q846 344 836 352Q800 340 770 322Q720 300 690 262Q650 238 618 214Q580 250 548 262Q520 300 480 310Q450 350 420 346Z" fill="#fff" /><path d="M450 336Q560 250 616 200Q700 256 800 330" stroke="#b9cfe0" strokeWidth={7} fill="none" opacity={0.7} /><path d="M560 566q10 30 20 0q8 22 18 0q12 40 26 2q10 24 20 0" fill="#fff" opacity={0.95} />
        </g>
        <g transform={`translate(${fx} ${fy}) rotate(${fa})`} opacity={ss(0, 0.08, u) * (1 - ss(0.9, 1, u))}><path d="M-64 6Q-20 -30 50 -16Q74 -8 80 2Q50 20 0 18Q-40 18 -64 6Z" fill="#5a7a9a" opacity={0.85} /><path d="M-40 4Q0 -20 50 -10Q20 4 -40 4Z" fill="#b9d3e6" opacity={0.8} /><path d="M-86 12Q0 0 78 2" stroke="#fff" strokeWidth={3.4} fill="none" /><path d="M10 16l-14 -12M30 14l-14 -12M-14 16l-12 -10" stroke="#eef4f8" strokeWidth={3} /></g>
        {SN.map((s, i) => { const v = fr(s.p + t * s.k); return <circle key={i} cx={s.x + Math.sin(v * TAU * 2 + s.q * 6) * 26 + v * 50} cy={-20 + v * 1120} r={s.s} fill="#fff" opacity={0.85} stroke="#b9cfe0" strokeWidth={0.8} />; })}
        {SPT.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#4a6a80" opacity={s.o} />)}<rect width={W} height={H} fill="url(#ed)" />
      </svg>
    </AbsoluteFill>
  );
};
