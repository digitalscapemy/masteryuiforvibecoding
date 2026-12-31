import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan loteng: hujan menembusi bumbung bocor, titisan jatuh ke baldi dan besen, riak merebak, kilat jauh. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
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
const RN = many(4, 130, (r) => ({x: r() * 2200 - 100, p: r(), k: 5 + Math.floor(r() * 5), l: 50 + r() * 80, o: 0.12 + r() * 0.3}));
const LK = [{x: 420, y: 838, w: 150, h: 120, p: 0, k: 5, c: ['#d9534a', '#a83a34']}, {x: 700, y: 846, w: 200, h: 66, p: 0.3, k: 6, c: ['#8fa3b0', '#5f7482']}, {x: 965, y: 838, w: 130, h: 110, p: 0.6, k: 4, c: ['#f0b43c', '#c0862a']}, {x: 1215, y: 846, w: 170, h: 84, p: 0.15, k: 7, c: ['#4f9a8f', '#33736b']}];
const roofY = (x: number) => x < 860 ? 640 - (x - 120) * 0.72 : 108 + (x - 860) * 0.72;
const PL = many(8, 22, (r, i) => ({x: i * 74 + 120, k: r()}));

export const W273AtticLeaks: React.FC = () => {
  const t = useT();
  const fl = Math.max(Math.exp(-(((t - 0.31) / 0.012) ** 2)), 0.7 * Math.exp(-(((t - 0.35) / 0.01) ** 2)), 0.8 * Math.exp(-(((t - 0.8) / 0.014) ** 2)));
  return (
    <AbsoluteFill style={{background: '#1c2f44'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#14243a', '#35536e')}{L('wl', 1, '#6b4a33', '#a3754c')}{L('bm', 0, '#5a3820', '#8f6039')}{G('lt', '#ffd98a 0 .75', '#ffd98a 1 0')}{L('fl', 1, '#b98552', '#7a5230')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="#cfe4ff" opacity={fl * 0.5} />{seq(6).map((i) => <path key={i} transform={`translate(${i * 380 - 60 + wave(t, 1, i * 0.2) * 40} ${90 + (i % 2) * 70})`} d="M-220 50C-260 20 -210 -30 -150 -16C-120 -80 -20 -84 10 -34C60 -70 140 -44 140 4C210 0 220 50 170 56Z" fill="#23384f" opacity={0.85} />)}
        {fl > 0.1 && <path d="M1650 60l-50 120h36l-60 150l130 -180h-42l50 -90z" fill="#fff9d0" opacity={fl} />}
        <path d="M1500 820L1600 700H1760L1860 820V1000H1500Z" fill="#1b2c40" /><rect x={1580} y={780} width={56} height={60} fill="#ffd98a" opacity={0.6} />
        {RN.map((d, i) => { const u = fr(d.p + t * d.k), y = -120 + u * 1300, x = d.x - u * 160, lim = x > 60 && x < 1660 ? roofY(x) - 46 : 1200; return y + d.l < lim ? <path key={i} d={`M${x} ${y}l${-d.l * 0.12} ${d.l}`} stroke="#bfe0ff" strokeWidth={3} opacity={d.o} strokeLinecap="round" /> : y < lim + 20 ? <path key={i} d={`M${x - 10} ${lim - 4}l-9 -14M${x} ${lim - 6}v-17M${x + 10} ${lim - 4}l9 -14`} stroke="#bfe0ff" strokeWidth={3} opacity={d.o * 1.6} strokeLinecap="round" /> : null; })}
        <path d="M860 130L1600 663V900H120V663Z" fill="url(#wl)" />{PL.map((p, i) => <path key={i} d={`M${p.x} ${roofY(p.x) + 20}V900`} stroke="#4a2f1c" strokeWidth={4} opacity={0.5} />)}{PL.map((p, i) => <rect key={i} x={p.x} y={roofY(p.x) + 10} width={74} height={900 - roofY(p.x)} fill="#fff" opacity={p.k * 0.05} />)}
        <circle cx={860} cy={440} r={92} fill="#5a3820" /><circle cx={860} cy={440} r={74} fill={mix('#3f6080', '#eaf4ff', fl)} /><path d="M860 366V514M786 440H934" stroke="#5a3820" strokeWidth={11} />{seq(6).map((i) => { const u = fr(t * 3 + i * 0.29); return <path key={i} d={`M${800 + i * 24} ${392 + u * 80}v14`} stroke="#cfe6ff" strokeWidth={4} strokeLinecap="round" opacity={0.6 * Math.sin(u * Math.PI)} />; })}
        <g>{[[430, 520], [1290, 520]].map(([x]) => <rect key={x} x={x - 14} y={roofY(x)} width={28} height={900 - roofY(x)} fill="url(#bm)" />)}<rect x={300} y={560} width={1120} height={30} fill="url(#bm)" /><path d="M300 560H1420" stroke="#c99a68" strokeWidth={4} opacity={0.5} /></g>
        <ellipse cx={1090} cy={700} rx={430} ry={330} fill="url(#lt)" opacity={0.75 + 0.08 * wave(t, 5)} /><path d={`M1090 590Q${1090 + wave(t, 2) * 5} 620 ${1090 + wave(t, 2) * 9} 650`} stroke="#2a1a10" strokeWidth={6} fill="none" /><circle cx={1090 + wave(t, 2) * 9} cy={672} r={24} fill="#fff3c0" /><rect x={1080 + wave(t, 2) * 9} y={640} width={20} height={18} fill="#2a1a10" />
        <path d="M860 60L70 629L100 676L860 130L1620 676L1650 629Z" fill="#7a3528" /><path d="M860 60L70 629L82 648L860 88L1638 648L1650 629Z" fill="#a84a36" />{seq(26).map((i) => { const u = i / 26, s = i < 13; const k = s ? i / 13 : (i - 13) / 13; const x = s ? 860 - k * 790 : 860 + k * 790; void u; return <path key={i} d={`M${x} ${60 + k * 569}l${s ? 18 : -18} 34`} stroke="#5a2318" strokeWidth={7} />; })}<path d="M860 130L100 676V700L860 158L1620 700V676Z" fill="url(#bm)" />
        <rect x={1330} y={210} width={92} height={260} fill="#8a4a38" /><path d="M1330 420L1422 486V210H1330Z" fill="#8a4a38" /><rect x={1316} y={196} width={120} height={28} fill="#5a2a20" />
        {LK.map((k, i) => { const y0 = roofY(k.x) + 52; return <g key={i}><path d={`M${k.x - 26} ${y0 - 16}l14 -26l12 14l10 -20l18 32z`} fill="#14243a" /><ellipse cx={k.x} cy={y0 + 4} rx={46} ry={20} fill="#3f2616" opacity={0.6} /></g>; })}
        <rect x={100} y={880} width={1520} height={56} fill="url(#fl)" /><path d="M100 884H1620" stroke="#e0b078" strokeWidth={5} />{seq(12).map((i) => <path key={i} d={`M${180 + i * 124} 884v52`} stroke="#5a3820" strokeWidth={4} />)}<path d="M100 936H1620V1080H100Z" fill="#e9dcc4" /><path d="M100 936H1620V950H100Z" fill="#bfae92" />
        <g><rect x={1390} y={770} width={150} height={112} fill="#c9965f" /><path d="M1390 770h150l-14 -20h-122z" fill="#a3733f" /><rect x={1452} y={770} width={26} height={40} fill="#e8cf9e" /><rect x={1410} y={676} width={106} height={76} fill="#b58450" /><rect x={196} y={786} width={130} height={96} fill="#8f5f3a" /><path d="M196 812H326M210 786V882M312 786V882" stroke="#5a3820" strokeWidth={7} /><rect x={248} y={804} width={26} height={24} fill="#d9a540" /></g>
        {LK.map((k, i) => { const y0 = roofY(k.x) + 56, yt = k.y - k.h + 44, u = fr(t * k.k + k.p), fall = Math.max(0, (u - 0.3) / 0.5), y = y0 + 8 + Math.min(1, fall) ** 2 * (yt - y0), sp = (u - 0.8) / 0.2; return <g key={i}>
          <path d={`M${k.x - k.w / 2} ${k.y - k.h + 40}H${k.x + k.w / 2}L${k.x + k.w * 0.38} ${k.y + 44}H${k.x - k.w * 0.38}Z`} fill={k.c[0]} /><path d={`M${k.x + k.w * 0.2} ${k.y - k.h + 40}H${k.x + k.w / 2}L${k.x + k.w * 0.38} ${k.y + 44}H${k.x + k.w * 0.16}Z`} fill={k.c[1]} /><ellipse cx={k.x} cy={k.y - k.h + 40} rx={k.w / 2} ry={13} fill={k.c[1]} /><ellipse cx={k.x} cy={k.y - k.h + 43} rx={k.w / 2 - 8} ry={9} fill="#7fb8d9" />
          {[0, 1].map((q) => { const v = fr(t * k.k + k.p + 0.2 + q * 0.5); return <ellipse key={q} cx={k.x} cy={k.y - k.h + 43} rx={v * (k.w / 2 - 12)} ry={v * 8} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - v) * 0.9} />; })}
          {u < 0.8 && <path transform={`translate(${k.x} ${y}) scale(${ss(0, 0.28, u)} ${ss(0, 0.28, u) * (1 + Math.min(1, fall) * 0.5)})`} d="M0 -22Q14 -2 11 8A11 11 0 0 1 -11 8Q-14 -2 0 -22Z" fill="#bfe6ff" />}
          {sp > 0 && [-1, 1].map((s) => [0, 1].map((q) => <circle key={`${s}${q}`} cx={k.x + s * (12 + q * 14) * (1 + sp * 1.6)} cy={yt - Math.sin(sp * Math.PI) * (40 - q * 12)} r={6 * (1 - sp)} fill="#dff2ff" />))}
        </g>; })}
      </svg>
    </AbsoluteFill>
  );
};
