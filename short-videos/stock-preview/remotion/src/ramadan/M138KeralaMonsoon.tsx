import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air monsun Kerala: masjid kayu bumbung genting bertingkat, air mencurah dari cucur atap, riak hujan di kolam bertangga. */
const r = mulberry32(81);
const blob = (x: number, y: number, a: number, b: number, j: number) => { const n = 14, p = Array.from({length: n}, (_, i) => { const q = (i / n) * TAU, k = 1 + (r() - 0.5) * j; return [x + Math.cos(q) * a * k, y + Math.sin(q) * b * k]; }); let d = ''; p.forEach((c, i) => { const e = p[(i + 1) % n], m = [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2]; d += i === 0 ? `M${m[0].toFixed(0)} ${m[1].toFixed(0)}` : `Q${c[0].toFixed(0)} ${c[1].toFixed(0)} ${m[0].toFixed(0)} ${m[1].toFixed(0)}`; }); const l = p[0], e = p[1]; return d + `Q${l[0].toFixed(0)} ${l[1].toFixed(0)} ${((l[0] + e[0]) / 2).toFixed(0)} ${((l[1] + e[1]) / 2).toFixed(0)}Z`; };
const WASH = Array.from({length: 26}, (_, i) => ({d: blob(r() * W, r() * 430, 190 + r() * 260, 70 + r() * 110, 0.5), c: ['#5f7f8c', '#7d9a9c', '#a9bdb6', '#e8ead8', '#47646f'][i % 5], o: 0.08 + r() * 0.14}));
const TREES = Array.from({length: 40}, (_, i) => ({d: blob(r() * W, 560 + r() * 130, 80 + r() * 130, 50 + r() * 80, 0.6), c: ['#6f9a7c', '#4f7f66', '#8fb08a', '#3f6a58'][i % 4], o: 0.2 + r() * 0.3}));
const RAIN = Array.from({length: 190}, () => ({x: r() * (W + 300) - 100, p: r(), l: 50 + r() * 90, k: 5 + Math.floor(r() * 4), o: 0.16 + r() * 0.34, w: 1.2 + r() * 1.8}));
const RIP = Array.from({length: 62}, () => ({x: r() * W, y: 868 + r() ** 0.9 * 200, p: r(), k: 2 + Math.floor(r() * 3), s: 0.6 + r() * 0.9}));
const SPOT = Array.from({length: 70}, () => blob(r() * W, r() * H, 3 + r() * 9, 3 + r() * 8, 0.7)).join('');
type R = {x0: number; x1: number; y: number; h: number; tx0: number; tx1: number};
const ROOFS: R[] = [{x0: 860, x1: 1700, y: 640, h: 132, tx0: 960, tx1: 1600}, {x0: 960, x1: 1600, y: 462, h: 112, tx0: 1050, tx1: 1510}, {x0: 1066, x1: 1494, y: 318, h: 128, tx0: 1164, tx1: 1396}];
const Palm: React.FC<{x: number; y: number; s: number; b: number; c: string; o: number; t: number; ph: number}> = ({x, y, s, b, c, o, t, ph}) => { const w = wave(t, 1, ph) * 12; return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d={`M-9 0Q${b * 0.2} -190 ${b + w} -390L${b + 12 + w} -388Q${b * 0.4 + 10} -180 10 0Z`} fill={c} /><g transform={`translate(${b + 5 + w} -390)`}>{[-178, -150, -122, -90, -60, -30, 0, 26].map((a, i) => <g key={a} transform={`rotate(${a + 8 + wave(t, 2, ph + i * 0.08) * 7})`}><path d="M0 0C46 -26 110 -10 158 44C104 14 48 10 0 12Z" fill={c} /><path d="M30 2l8 32M58 2l10 38M86 8l12 36M112 18l12 30" stroke={c} strokeWidth={7} strokeLinecap="round" /></g>)}</g></g>; };

export const M138KeralaMonsoon: React.FC = () => {
  const t = useT();
  const roof = (o: R, i: number) => {
    const cy = o.y - o.h, mid = (o.x0 + o.x1) / 2, up = 22, e = `M${o.x0 - 24} ${o.y - up}Q${o.x0 + 60} ${o.y + 5} ${o.x0 + 130} ${o.y}H${o.x1 - 130}Q${o.x1 - 60} ${o.y + 5} ${o.x1 + 24} ${o.y - up}`;
    return (
      <g key={i}>
        <path d={e + `Q${o.tx1 + 46} ${cy + 40} ${o.tx1} ${cy}H${o.tx0}Q${o.tx0 - 46} ${cy + 40} ${o.x0 - 24} ${o.y - up}Z`} fill="url(#rf)" />
        {Array.from({length: 7}, (_, j) => { const k = (j + 1) / 8, q = k * k * 0.4 + k * 0.6; return <path key={j} d={`M${o.x0 + (o.tx0 - o.x0) * q} ${o.y - o.h * k}Q${mid} ${o.y - o.h * k + 5} ${o.x1 + (o.tx1 - o.x1) * q} ${o.y - o.h * k}`} stroke="#6b2f26" strokeWidth={3} fill="none" opacity={0.42} strokeDasharray="13 4" />; })}
        <path d={blobs[i]} fill="#4a2420" opacity={0.2} /><path d={blobs[i + 3]} fill="#f3b48a" opacity={0.26} />
        <path d={e} fill="none" stroke="#54261f" strokeWidth={9} strokeLinecap="round" /><path d={`M${o.tx0 - 6} ${cy}H${o.tx1 + 6}`} stroke="#7a3a2c" strokeWidth={11} strokeLinecap="round" />
        {/* kilat air pada genting */}
        {Array.from({length: 9}, (_, j) => { const u = (j + 0.5) / 9, p = (t * 5 + j * 0.37) % 1, x = o.tx0 + (o.tx1 - o.tx0) * u, xb = o.x0 + 40 + (o.x1 - o.x0 - 80) * u; return <path key={j} d={`M${x + (xb - x) * p} ${cy + o.h * p}l${(xb - x) * 0.13} ${o.h * 0.13}`} stroke="#f4f7ee" strokeWidth={5} strokeLinecap="round" opacity={0.5 * Math.sin(p * Math.PI)} />; })}
      </g>);
  };
  const spouts = (o: R, i: number, len: number) => Array.from({length: Math.round((o.x1 - o.x0 - 40) / 34)}, (_, j) => { const x = o.x0 + 24 + j * 34, big = (j + i) % 4 === 0; return <g key={`${i}${j}`}><path d={`M${x} ${o.y - 1}q${-3} ${len * 0.4} ${-6} ${len}`} stroke="#e6f1ee" strokeWidth={big ? 7 : 3} opacity={big ? 0.5 : 0.4} fill="none" /><path d={`M${x} ${o.y - 1}q-3 ${len * 0.4} -6 ${len}`} stroke="#fff" strokeWidth={big ? 5 : 2.4} fill="none" strokeDasharray="26 34" strokeDashoffset={-t * 60 * (big ? 11 : 13) - j * 23} opacity={0.9} /></g>; });
  return (
    <AbsoluteFill style={{background: '#eef0e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d8a94" /><stop offset="0.5" stopColor="#b4c6c0" /><stop offset="1" stopColor="#eceedd" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5503a" /><stop offset="0.6" stopColor="#c56d48" /><stop offset="1" stopColor="#8d4232" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0a4" /><stop offset="1" stopColor="#35605f" /></linearGradient>
          <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2e6" stopOpacity="0" /><stop offset="0.6" stopColor="#eef2e6" stopOpacity="0.75" /><stop offset="1" stopColor="#eef2e6" stopOpacity="0" /></linearGradient>
          <pattern id="pp" width="140" height="110" patternUnits="userSpaceOnUse"><path d="M6 10l9 2M40 32l7 -3M80 14l10 3M120 40l8 -2M20 64l9 3M66 76l8 -4M104 90l10 2M34 98l7 -2" stroke="#4a5a54" strokeWidth="2" opacity="0.1" strokeLinecap="round" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{WASH.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} transform={`translate(${wave(t, 1, i / 26) * 26} 0)`} />)}
        <Palm x={430} y={800} s={1.05} b={-70} c="#7fa08e" o={0.55} t={t} ph={0.1} /><Palm x={690} y={790} s={0.9} b={40} c="#7fa08e" o={0.5} t={t} ph={0.4} /><Palm x={1780} y={800} s={1.15} b={60} c="#7fa08e" o={0.55} t={t} ph={0.7} />
        {TREES.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={w.o} />)}<rect y={520} width={W} height={260} fill="url(#fg)" />
        <Palm x={210} y={850} s={1.3} b={90} c="#2f5a4c" o={0.9} t={t} ph={0.25} />
        {/* masjid */}
        <path d="M930 812V640H1630V812Z" fill="#f3ead0" /><path d="M930 812V640H1630V812Z" fill="#7d8f86" opacity={0.18} />{Array.from({length: 9}, (_, i) => <g key={i}><path d={`M${962 + i * 80} 812V642`} stroke="#6b3f2a" strokeWidth={15} /><path d={`M${958 + i * 80} 812V642`} stroke="#b8805a" strokeWidth={4} opacity={0.7} />{i < 8 && <path d={`M${978 + i * 80} 812V716Q${1002 + i * 80} 672 ${1026 + i * 80} 716V812Z`} fill={i === 3 || i === 4 ? '#3f2a22' : '#ffd487'} opacity={i === 3 || i === 4 ? 0.85 : 0.72 + 0.14 * wave(t, 3, i * 0.29)} />}</g>)}
        <path d="M1000 508V462H1560V512Z" fill="#7a4a34" /><path d={Array.from({length: 27}, (_, i) => `M${1010 + i * 20.5} 512V464`).join('')} stroke="#d9a877" strokeWidth={5} opacity={0.6} /><path d="M1100 352V318H1460V356Z" fill="#7a4a34" /><path d={Array.from({length: 17}, (_, i) => `M${1110 + i * 20.5} 356V320`).join('')} stroke="#d9a877" strokeWidth={5} opacity={0.6} />
        {ROOFS.map(roof)}
        <path d="M1164 200L1280 96L1396 200Z" fill="#8d4232" /><path d="M1196 194L1280 118L1364 194Z" fill="#7a4a34" /><path d="M1280 118V194M1238 156V194M1322 156V194M1216 178H1344" stroke="#d9a877" strokeWidth={5} opacity={0.75} /><path d="M1150 206L1280 88L1410 206" stroke="#54261f" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M1280 88V56" stroke="#c48a2f" strokeWidth={6} /><path d="M1294 34A17 17 0 1 1 1266 34A15 14 0 0 0 1294 34Z" fill="#d9a03c" />
        {spouts(ROOFS[2], 0, 40)}{spouts(ROOFS[1], 1, 62)}{spouts(ROOFS[0], 2, 186)}
        {/* tapak + tangga kolam */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${820 - i * 46} ${808 + i * 17}H${1740 + i * 46}V${828 + i * 17}H${820 - i * 46}Z`} fill={['#c9c4a8', '#a9ab94', '#8f9a88', '#72857a'][i]} />)}<path d="M0 846Q300 826 700 850H1920V880H0Z" fill="#5f8a68" opacity={0.75} />
        {Array.from({length: 24}, (_, j) => { const x = 880 + j * 34, p = (t * 6 + j * 0.29) % 1; return <path key={j} d={`M${x - 6 - p * 13} ${818 - Math.sin(p * Math.PI) * 15}l-3 -4M${x - 6 + p * 13} ${818 - Math.sin(p * Math.PI) * 15}l3 -4`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={1 - p} />; })}
        <path d="M0 872Q480 860 960 874T1920 868V1080H0Z" fill="url(#wt)" />
        <g opacity={0.33}><path d="M930 880H1630L1690 930H880Z" fill="#8d4232" /><path d="M1000 940H1560L1500 1000H1060Z" fill="#a5503a" /><path d="M1110 1010H1450L1290 1078Z" fill="#8d4232" /></g>
        {RIP.map((q, i) => { const p = (t * q.k + q.p) % 1, k = q.s * (0.6 + (q.y - 868) / 190); return <g key={i} opacity={(1 - p) * 0.85}><ellipse cx={q.x} cy={q.y} rx={(6 + p * 52) * k} ry={(2 + p * 14) * k} fill="none" stroke="#f2f8f0" strokeWidth={2.6} /><ellipse cx={q.x} cy={q.y} rx={(2 + p * 26) * k} ry={(1 + p * 7) * k} fill="none" stroke="#f2f8f0" strokeWidth={2} />{p < 0.16 && <path d={`M${q.x} ${q.y}v${-16 * k * Math.sin((p / 0.16) * Math.PI)}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" />}</g>; })}
        {[[250, 960, 1.1], [420, 1010, 0.8], [1770, 990, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 6} ${y}) scale(${s})`}><ellipse rx={58} ry={17} fill="#3f7a58" /><path d="M0 0L58 -8V8Z" fill="#35605f" /><ellipse cx={74} cy={16} rx={44} ry={13} fill="#5c9468" />{i !== 1 && [-34, -12, 12, 34].map((a) => <path key={a} d="M0 0Q-13 -20 0 -44Q13 -20 0 0" fill="#f0a3b4" stroke="#d97f98" strokeWidth={1.6} transform={`translate(-8 -4) rotate(${a})`} />)}</g>)}
        {RAIN.map((q, i) => { const p = (t * q.k + q.p) % 1; return <path key={i} d={`M${q.x - p * 150} ${-120 + p * 1240}l${-q.l * 0.12} ${q.l}`} stroke="#fff" strokeWidth={q.w} strokeLinecap="round" opacity={q.o} />; })}
        <path d={SPOT} fill="#5f7f8c" opacity={0.09} /><rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
const blobs = [blob(1100, 590, 170, 36, 0.6), blob(1180, 420, 120, 30, 0.6), blob(1240, 280, 80, 34, 0.6), blob(1470, 570, 140, 28, 0.6), blob(1400, 400, 110, 24, 0.6), blob(1330, 240, 50, 30, 0.6)];
