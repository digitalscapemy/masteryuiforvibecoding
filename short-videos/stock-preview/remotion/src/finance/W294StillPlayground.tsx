import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Buaian kosong berayun perlahan dalam kabus di taman rumah pangsa; satu tingkap kuning masih menyala. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const BL = [{x: 40, w: 330, h: 620, c: '#a9b5ab', o: 1}, {x: 420, w: 270, h: 500, c: '#b4beb3', o: 1}, {x: 1500, w: 390, h: 680, c: '#9fada4', o: 1}, {x: 1180, w: 270, h: 440, c: '#b9c2b7', o: 1}];
const LV = many(5, 34, (r) => ({x: r() * W, y: 930 + r() * 130, a: r() * 360, s: 0.5 + r() * 0.8, k: r()})), GR = many(7, 150, (r) => ({x: r() * W, y: 900 + r() * 180, h: 12 + r() * 26, k: r()}));
const tree = (x: number, y: number, a: number, l: number, d: number, r: () => number): string => { if (!d) return ''; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; return `M${x.toFixed(0)} ${y.toFixed(0)}L${X.toFixed(0)} ${Y.toFixed(0)}` + tree(X, Y, a - 0.2 - r() * 0.45, l * 0.75, d - 1, r) + tree(X, Y, a + 0.2 + r() * 0.4, l * 0.72, d - 1, r); };
const T1 = tree(120, 930, -1.5, 150, 7, mulberry32(4)), T2 = tree(1810, 940, -1.66, 170, 7, mulberry32(11));

export const W294StillPlayground: React.FC = () => {
  const t = useT();
  const a1 = wave(t, 3) * 15, a2 = wave(t, 3, 0.31) * 6.5, fog = (y: number, p: number, o: number, ry = 120) => <g opacity={o}>{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 960 + wave(t, 1, p + i * 0.33) * 240} cy={y + (i % 2) * 30} rx={960} ry={ry} fill="url(#fg)" />)}</g>;
  const Sw = ({x, a, c}: {x: number; a: number; c: string}) => <g transform={`rotate(${a} ${x} 372)`}><path d={`M${x - 44} 372V806M${x + 44} 372V806`} stroke="#4a554e" strokeWidth={6} strokeDasharray="13 4" /><path d={`M${x - 66} 800Q${x} 836 ${x + 66} 800L${x + 60} 822Q${x} 852 ${x - 60} 822Z`} fill={c} /><path d={`M${x - 66} 800Q${x} 836 ${x + 66} 800`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} /></g>;
  return (
    <AbsoluteFill style={{background: '#c9d1c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#b4c0b8', '#d3d8cc .6', '#e6e3d2')}{G('fg', '#e9ebe0 0 .9', '#e9ebe0 .55 .5', '#e9ebe0 1 0')}{L('gr', 1, '#8a9a7f', '#5a6b58')}{G('sn', '#fffbe6 0 .8', '#fffbe6 1 0')}{G('yl', '#ffd45a 0 .75', '#ffd45a 1 0')}{L('sl', 0, '#e8b83a', '#ffd86a .4', '#c9962a')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={900} cy={330} r={360} fill="url(#sn)" /><circle cx={900} cy={330} r={62} fill="#fffdf0" opacity={0.85} />
        {BL.map((b, i) => <g key={i}><rect x={b.x} y={900 - b.h} width={b.w} height={b.h} fill={b.c} /><rect x={b.x + b.w * 0.42} y={870 - b.h} width={b.w * 0.2} height={34} fill={b.c} /><rect x={b.x + b.w * 0.8} y={900 - b.h} width={b.w * 0.2} height={b.h} fill="#7f8e84" opacity={0.25} />{seq(Math.floor(b.h / 62)).map((j) => seq(Math.floor(b.w / 62)).map((k) => { const on = i === 2 && j === 4 && k === 2; return <g key={`${j}-${k}`}><rect x={b.x + 20 + k * 60} y={926 - b.h + j * 60} width={34} height={36} fill={on ? '#ffd45a' : '#8d9b91'} opacity={on ? 0.8 + 0.2 * wave(t, 5) * wave(t, 2) : 0.6} />{j % 2 === 0 && <rect x={b.x + 14 + k * 60} y={960 - b.h + j * 60} width={46} height={8} fill="#8d9b91" opacity={0.7} />}{on && <circle cx={b.x + 37 + k * 60} cy={944 - b.h + j * 60} r={90} fill="url(#yl)" opacity={0.6} />}</g>; }))}</g>)}
        {fog(760, 0, 0.95, 170)}<path d="M0 880Q500 850 1000 872T1920 868V1080H0Z" fill="url(#gr)" />
        <path d={T1} stroke="#6f7d72" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} transform={`rotate(${wave(t, 1) * 0.4} 120 930)`} /><path d={T2} stroke="#5f6d63" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} transform={`rotate(${wave(t, 1, 0.3) * 0.4} 1810 940)`} />
        <g><path d="M1270 900L1330 470M1390 900L1350 470" stroke="#5a665d" strokeWidth={15} /><path d={seq(6).map((i) => `M${1282 + i * 9} ${830 - i * 66}H${1382 - i * 6}`).join('')} stroke="#5a665d" strokeWidth={9} /><rect x={1306} y={452} width={74} height={20} rx={8} fill="#5a665d" /><path d="M1372 462Q1440 480 1500 640T1690 868H1740V896H1670Q1560 830 1480 680T1366 500Z" fill="url(#sl)" /><path d="M1372 462Q1440 480 1500 640T1690 868H1740" stroke="#fff0b0" strokeWidth={6} fill="none" /></g>{fog(868, 0.4, 0.7, 84)}
        <g><ellipse cx={760} cy={950} rx={430} ry={26} fill="#3f4c42" opacity={0.3} /><path d="M400 950L480 356L560 950M960 950L1040 356L1120 950" stroke="#4a554e" strokeWidth={19} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M436 720H524M996 720H1084" stroke="#4a554e" strokeWidth={11} /><path d="M452 362H1068" stroke="#e8b83a" strokeWidth={24} strokeLinecap="round" /><path d="M456 356H1064" stroke="#ffe59a" strokeWidth={6} strokeLinecap="round" />{[596, 684, 836, 924].map((x) => <circle key={x} cx={x} cy={374} r={9} fill="#4a554e" />)}<Sw x={640} a={a1} c="#c9583f" /><Sw x={880} a={a2} c="#3f7f8a" />
          {[[640, a1], [880, a2]].map(([x, a], i) => <ellipse key={i} cx={x - +a * 7.6} cy={952} rx={74} ry={9} fill="#2f3a32" opacity={0.35} />)}</g>
        {GR.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${wave(t, 2, g.k) * 2} ${-g.h * 0.6} ${wave(t, 2, g.k) * 4 + 3} ${-g.h}`} stroke={g.k > 0.5 ? '#6f8268' : '#a9b598'} strokeWidth={3} fill="none" strokeLinecap="round" />)}{LV.map((l, i) => <path key={i} transform={`translate(${l.x + (i % 6 === 0 ? wave(t, 1, l.k) * 40 : 0)} ${l.y}) rotate(${l.a + (i % 6 === 0 ? wave(t, 1, l.k) * 50 : 0)}) scale(${l.s})`} d="M-22 0Q0 -16 22 0Q0 16 -22 0Z" fill={l.k > 0.5 ? '#d9a83a' : '#b8783a'} />)}
        <g transform="translate(1240 984)"><ellipse cx={4} cy={42} rx={50} ry={9} fill="#2f3a32" opacity={0.35} /><circle r={42} fill="#c9583f" /><path d="M-42 0Q0 -24 42 0Q0 24 -42 0Z" fill="#f3ead2" /><path d="M-24 -26q10 -10 24 -10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>
        {fog(1040, 0.7, 0.75, 90)}
      </svg>
    </AbsoluteFill>
  );
};
