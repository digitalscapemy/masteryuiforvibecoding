import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu depan rumah dirantai dan dimangga; notis kosong berkibar, bayang dahan bergerak dan daun melintas. */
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
const BR = many(3, 15 * 12, (r, i) => ({x: (i % 15) * 136 - 60 + (Math.floor(i / 15) % 2) * 68, y: Math.floor(i / 15) * 76 - 10, k: r(), n: r()}));
const LVS = many(6, 44, (r) => ({x: r() * 900 - 100, y: r() * 620 - 60, s: 24 + r() * 44, a: r() * 360, p: r()}));
const LF = many(8, 9, (r) => ({p: r(), y: 860 + r() * 170, s: 0.7 + r() * 0.7, q: r()}));
const CH = (x0: number, y0: number, x1: number, y1: number, sag: number, n: number) => seq(n).map((i) => { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag, v = u + 0.02, a = Math.atan2(y0 + (y1 - y0) * v + Math.sin(v * Math.PI) * sag - y, (x1 - x0) * 0.02) * 57.3; return {x, y, a, i}; });

export const W265LockedFrontDoor: React.FC = () => {
  const t = useT();
  const fl = wave(t, 3) * 13 + wave(t, 5, 0.2) * 7, lk = wave(t, 2) * 5;
  const Chain = ({c}: {c: ReturnType<typeof CH>}) => <g>{c.map((l) => <g key={l.i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`}><g transform="translate(4 9)" opacity={0.4}>{l.i % 2 ? <rect x={-19} y={-11} width={38} height={22} rx={11} fill="none" stroke="#0c1410" strokeWidth={8} /> : <rect x={-18} y={-4} width={36} height={8} rx={4} fill="#0c1410" />}</g>{l.i % 2 ? <><rect x={-19} y={-11} width={38} height={22} rx={11} fill="none" stroke="#59636b" strokeWidth={9} /><rect x={-19} y={-12} width={38} height={22} rx={11} fill="none" stroke="#c3ccd2" strokeWidth={4} /></> : <><rect x={-19} y={-5} width={38} height={11} rx={5} fill="#59636b" /><rect x={-18} y={-5} width={36} height={5} rx={2.5} fill="#dfe6ea" /></>}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#8a4a38'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('dr', 0, '#1f5a46', '#2f7a60 .5', '#184a39')}{L('fr', 0, '#fffaf0', '#dcd0bc')}{L('br', 2, '#fff0b8', '#d9a540 .45', '#8a5f1c')}{L('fl', 1, '#c9bda8', '#8f826e')}{G('sd', '#1a0c08 0 .6', '#1a0c08 1 0')}{G('vg', '#1a0c08 .5 0', '#1a0c08 1 .6')}{L('gl', 1, '#4a6a7a', '#1f3440')}
        </defs>
        <rect width={W} height={H} fill="#5f2f24" />{BR.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={130} height={70} rx={3} fill={mix('#94503a', '#b8694c', b.k)} /><rect x={b.x} y={b.y} width={130} height={7} fill="#e09a78" opacity={0.35} />{b.n > 0.8 && <rect x={b.x} y={b.y} width={130} height={70} fill="#3a1a12" opacity={0.25} />}</g>)}
        <rect y={900} width={W} height={180} fill="url(#fl)" /><path d="M0 900H1920" stroke="#fff" strokeWidth={5} opacity={0.4} /><path d="M160 930H900L980 1000H80Z" fill="#6b4a34" /><path d="M160 930H900L914 942H146Z" fill="#8f6a4a" />{seq(30).map((i) => <path key={i} d={`M${170 + i * 25} 934L${92 + i * 30.4} 998`} stroke="#4a3222" strokeWidth={3} opacity={0.6} />)}
        <rect x={196} y={36} width={680} height={880} fill="#1a0c08" opacity={0.4} transform="translate(14 14)" /><rect x={196} y={36} width={680} height={880} fill="url(#fr)" /><rect x={166} y={10} width={740} height={44} fill="url(#fr)" /><rect x={166} y={46} width={740} height={8} fill="#b8a98e" />
        <rect x={256} y={92} width={560} height={820} fill="url(#dr)" /><rect x={256} y={92} width={560} height={820} fill="none" stroke="#0f3026" strokeWidth={8} />
        <path d="M312 300V244a224 100 0 0 1 448 0V300Z" fill="url(#gl)" stroke="#0f3026" strokeWidth={9} /><path d="M536 146V300M420 160L460 300M652 160L612 300" stroke="#2f7a60" strokeWidth={11} />
        {[[312, 350, 206, 190], [554, 350, 206, 190], [312, 640, 206, 220], [554, 640, 206, 220]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#184a39" /><path d={`M${x} ${y + h}V${y}H${x + w}`} stroke="#0f3026" strokeWidth={8} fill="none" /><path d={`M${x} ${y + h}H${x + w}V${y}`} stroke="#4fa386" strokeWidth={5} fill="none" /><rect x={x + 26} y={y + 26} width={w - 52} height={h - 52} fill="#2a6f57" /></g>)}
        <g transform="translate(772 600)"><rect x={-18} y={-60} width={40} height={130} rx={12} fill="url(#br)" /><circle cy={-10} r={30} fill="url(#br)" stroke="#7a5316" strokeWidth={3} /><circle cx={-8} cy={-18} r={9} fill="#fff6d0" opacity={0.8} /></g><circle cx={536} cy={420} r={0} />
        {[[244, 500], [830, 520], [244, 720], [830, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#59636b" stroke="#2f363b" strokeWidth={5} />)}
        <Chain c={CH(244, 500, 830, 700, 40, 21)} /><Chain c={CH(244, 720, 830, 520, 40, 21)} />
        <g transform={`translate(540 640) rotate(${lk})`}><path d="M-44 10V-30a44 44 0 0 1 88 0V10" stroke="#0c1410" strokeWidth={20} fill="none" opacity={0.35} transform="translate(8 14)" /><path d="M-44 10V-30a44 44 0 0 1 88 0V10" stroke="#8a959c" strokeWidth={20} fill="none" /><path d="M-48 8V-30a48 48 0 0 1 60 -44" stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} /><rect x={-74} y={2} width={148} height={124} rx={16} fill="#0c1410" opacity={0.4} transform="translate(8 14)" /><rect x={-74} y={2} width={148} height={124} rx={16} fill="url(#br)" stroke="#7a5316" strokeWidth={4} /><path d="M-60 24H60M-60 104H60" stroke="#7a5316" strokeWidth={3} opacity={0.6} /><path d="M0 46a14 14 0 0 1 8 25l5 24h-26l5 -24a14 14 0 0 1 8 -25Z" fill="#3a2408" /></g>
        <g transform="translate(424 330)"><path d={`M-70 0H76L${76 + fl * 0.3} 90Q${70 + fl} 150 ${72 + fl * 1.6} ${196 - Math.abs(fl)}Q${0 + fl} ${206 - fl * 0.5} ${-74 + fl * 0.9} ${194 + fl * 0.4}Q${-66 + fl * 0.4} 110 -70 0Z`} fill="#0c1410" opacity={0.3} transform="translate(10 16)" /><path d={`M-70 0H76L${76 + fl * 0.3} 90Q${70 + fl} 150 ${72 + fl * 1.6} ${196 - Math.abs(fl)}Q${0 + fl} ${206 - fl * 0.5} ${-74 + fl * 0.9} ${194 + fl * 0.4}Q${-66 + fl * 0.4} 110 -70 0Z`} fill="#fffaf0" /><rect x={-54} y={22} width={114} height={22} fill="#d9402f" /><g transform={`skewX(${-fl * 0.25})`}>{seq(5).map((i) => <rect key={i} x={-54 + fl * i * 0.05} y={62 + i * 22} width={[114, 104, 114, 90, 60][i]} height={8} fill="#a9a294" />)}</g><circle cx={3} cy={4} r={10} fill="#d9402f" /><circle cx={0} cy={1} r={4} fill="#ff9a8a" /></g>
        <g opacity={0.2} transform={`translate(${wave(t, 1) * 26} ${wave(t, 1, 0.25) * 10}) rotate(${wave(t, 1) * 1.6})`}><path d="M-100 -40Q300 60 620 260T980 620" stroke="#0c1410" strokeWidth={30} fill="none" /><path d="M300 60Q420 260 380 470M560 220Q760 210 900 330" stroke="#0c1410" strokeWidth={17} fill="none" />{LVS.map((l, i) => <ellipse key={i} cx={l.x + wave(t, 2, l.p) * 9} cy={l.y} rx={l.s} ry={l.s * 0.45} transform={`rotate(${l.a + wave(t, 2, l.p) * 9} ${l.x} ${l.y})`} fill="#0c1410" />)}</g>
        <g transform="translate(1040 910)"><ellipse cx={0} cy={6} rx={110} ry={18} fill="#1a0c08" opacity={0.4} /><path d="M-76 -120H76L56 0H-56Z" fill="#c9643f" /><path d="M-84 -142H84V-112H-84Z" fill="#e0805a" />{seq(9).map((i) => <path key={i} d={`M${-40 + i * 10} -140Q${-60 + i * 14} ${-220 - (i % 3) * 20} ${-90 + i * 23 + wave(t, 2, i * 0.1) * 6} ${-200 - (i % 4) * 26}`} stroke="#8a6a3a" strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M-90 -196q-16 14 -6 30M60 -230q22 8 20 28" stroke="#a9843f" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        {LF.map((l, i) => { const u = fr(l.p + t); return <path key={i} transform={`translate(${-60 + u * 2040} ${l.y - Math.abs(Math.sin(u * TAU * 3 + l.q)) * 70}) rotate(${u * 900}) scale(${l.s})`} d="M-28 0Q0 -22 28 0Q0 22 -28 0ZM-38 0H28" fill={i % 2 ? '#e0903a' : '#c25a2a'} stroke="#7a3a1a" strokeWidth={2.4} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
