import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan neon rumah turquoise di dinding konkrit basah; anak panah merah berlari turun berjujukan dan garis graf jatuh. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const DR = many(5, 60, (r) => ({x: r() * W, y: r() * 860, l: 40 + r() * 170, o: r() * 0.1, w: 2 + r() * 5}));
const SP = many(8, 160, (r) => ({x: r() * W, y: r() * 860, r: 4 + r() * 60, o: r() * 0.05}));
const RN = many(3, 90, (r) => ({x: r() * 2000, p: r(), k: 5 + Math.floor(r() * 4), l: 40 + r() * 70, o: 0.06 + r() * 0.16}));
const HM = 'M1080 420L1350 200L1620 420M1140 380V740H1560V380M1290 740V560H1410V740M1190 470H1260V540H1190ZM1440 470H1510V540H1440Z';
const GR = 'M210 250L330 330L420 290L540 450L640 410L760 620';

export const W270NeonHomeDrop: React.FC = () => {
  const t = useT();
  const fl = t > 0.62 && t < 0.72 ? (Math.sin(t * 900) > -0.1 ? 0.95 : 0.15) : 1, hm = fl * (0.92 + 0.08 * wave(t, 9)), a = (i: number) => Math.max(0.1, Math.exp(-(((fr(t * 5 - i * 0.2) - 0.5) / 0.2) ** 2)));
  const Tube = ({d, c, v, w = 13}: {d: string; c: string; v: number; w?: number}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#04070a" strokeWidth={w + 5} opacity={0.6} transform="translate(12 16)" /><path d={d} stroke={c} strokeWidth={w * 3.2} opacity={v * 0.14} /><path d={d} stroke={c} strokeWidth={w * 1.9} opacity={v * 0.3} /><path d={d} stroke={mix('#3a464c', c, v)} strokeWidth={w} /><path d={d} stroke={mix('#6b7a80', '#ffffff', v)} strokeWidth={w * 0.36} opacity={0.3 + v * 0.7} /></g>;
  return (
    <AbsoluteFill style={{background: '#12181c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('wl', 1, '#262f35', '#1a2126 .6', '#10151a')}{G('gt', '#2ff0d8 0 .5', '#2ff0d8 1 0')}{G('gr', '#ff2f4a 0 .55', '#ff2f4a 1 0')}{L('fl', 1, '#0d1317', '#05080a')}{G('vg', '#030506 .5 0', '#030506 1 .75')}
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 2 ? '#8fa3ad' : '#000'} opacity={s.o} />)}{[480, 960, 1440].map((x) => <path key={x} d={`M${x} 0V880`} stroke="#0a0e11" strokeWidth={6} />)}<path d="M0 430H1920" stroke="#0a0e11" strokeWidth={6} />{[[60, 60], [420, 60], [540, 60], [900, 60], [1020, 60], [1380, 60], [1500, 60], [1860, 60], [60, 370], [420, 370], [900, 820], [1020, 820], [1860, 820]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#0a0e11" stroke="#3a464c" strokeWidth={3} />)}
        {DR.map((d, i) => <path key={i} d={`M${d.x} ${d.y}v${d.l}`} stroke="#000" strokeWidth={d.w} opacity={d.o * 3} strokeLinecap="round" />)}
        <ellipse cx={1350} cy={470} rx={700} ry={560} fill="url(#gt)" opacity={hm * 0.85} /><ellipse cx={470} cy={480} rx={560} ry={480} fill="url(#gr)" opacity={0.5 + 0.12 * wave(t, 5)} />
        <rect y={884} width={W} height={200} fill="url(#fl)" /><path d="M0 884H1920" stroke="#3a464c" strokeWidth={4} />
        <g transform="translate(0 1780) scale(1 -1)" opacity={0.3}><path d={HM} stroke="#2ff0d8" strokeWidth={24} fill="none" opacity={hm} transform={`translate(${wave(t, 3) * 5} 0)`} /><path d={GR} stroke="#ff2f4a" strokeWidth={24} fill="none" transform={`translate(${wave(t, 3, 0.3) * 5} 0)`} /></g><rect y={884} width={W} height={200} fill="#05080a" opacity={0.45} />{seq(9).map((i) => <path key={i} d={`M${(i * 263) % 1920 + wave(t, 2, i * 0.2) * 20} ${906 + i * 19}h${180 + (i % 4) * 90}`} stroke={i % 2 ? '#2ff0d8' : '#ff2f4a'} strokeWidth={3} opacity={0.16} />)}
        <path d="M1350 200V-10M1140 420Q1040 260 1060 -10M210 250V-10M760 620Q840 420 800 -10" stroke="#04070a" strokeWidth={8} fill="none" opacity={0.8} />
        <Tube d={HM} c="#2ff0d8" v={hm} />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round"><Tube d={GR} c="#ff2f4a" v={0.28} /><path d={GR} pathLength={1} strokeDasharray=".34 .66" strokeDashoffset={1 - t * 3} stroke="#ff2f4a" strokeWidth={34} opacity={0.3} /><path d={GR} pathLength={1} strokeDasharray=".34 .66" strokeDashoffset={1 - t * 3} stroke="#ffd0d6" strokeWidth={8} /></g>
        {seq(4).map((i) => <g key={i} transform={`translate(858 ${300 + i * 92})`}><Tube d="M-46 0L0 44L46 0" c="#ff2f4a" v={a(i)} w={15} /></g>)}
        {RN.map((d, i) => { const u = fr(d.p + t * d.k), y = -100 + u * 1240; return <path key={i} d={`M${d.x - u * 90} ${y}l${-d.l * 0.07} ${d.l}`} stroke={i % 3 ? '#bfe8f0' : '#ffb3be'} strokeWidth={2} opacity={d.o} strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
