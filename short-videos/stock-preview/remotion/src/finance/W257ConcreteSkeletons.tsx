import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rangka menara konkrit tak siap dalam kabus: kren terbiar berputar perlahan, cahaya pudar dan burung melintas. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const TW = [{x: 250, w: 300, f: 11, h: 58, c: '#8f959e', d: 0}, {x: 1420, w: 360, f: 13, h: 56, c: '#8a9099', d: 1}, {x: 780, w: 380, f: 9, h: 70, c: '#5a6069', d: 2}, {x: 1560, w: 330, f: 6, h: 84, c: '#343941', d: 3}, {x: 40, w: 330, f: 5, h: 92, c: '#2f343b', d: 4}];
const Skel: React.FC<{q: typeof TW[number]}> = ({q}) => { const B = 1010 + q.d * 10, n = 5, r = mulberry32(q.d + 3), sl = 9 + q.d * 1.6; return <g>
  {seq(q.f).map((i) => { const y = B - i * q.h; return <g key={i}><rect x={q.x - 8} y={y - q.h} width={q.w + 16} height={sl} fill={q.c} />{seq(n).map((k) => <rect key={k} x={q.x + k * (q.w - sl * 1.4) / (n - 1)} y={y - q.h} width={sl * 1.4} height={q.h} fill={q.c} />)}{r() > 0.62 && <rect x={q.x + Math.floor(r() * 4) * (q.w - sl) / 4} y={y - q.h} width={q.w / 4} height={q.h} fill={q.c} opacity={0.75} />}<path d={`M${q.x + q.w * 0.42} ${y}L${q.x + q.w * 0.6} ${y - q.h / 2}L${q.x + q.w * 0.42} ${y - q.h}`} stroke={q.c} strokeWidth={sl * 0.7} fill="none" /></g>; })}
  {seq(n).map((k) => { const x = q.x + sl * 0.7 + k * (q.w - sl * 1.4) / (n - 1), y = B - q.f * q.h; return <path key={k} d={`M${x - 5} ${y}l-3 -${26 + r() * 22}M${x} ${y}l1 -${30 + r() * 30}M${x + 5} ${y}l5 -${22 + r() * 24}`} stroke={q.c} strokeWidth={2.6} />; })}</g>; };
const Crane: React.FC<{x: number; y: number; s: number; c: string; a: number}> = ({x, y, s, c, a}) => { const k = Math.cos(a), J = 430 * k, C = -150 * k; return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} fill="none"><path d="M-15 0V-520M15 0V-520" strokeWidth={7} /><path d={seq(13).map((i) => `M-15 ${-i * 40}L15 ${-40 - i * 40}M15 ${-i * 40}L-15 ${-40 - i * 40}`).join('')} strokeWidth={4} /><rect x={-20} y={-552} width={40} height={34} fill={c} /><path d="M0 -540V-640" strokeWidth={9} /><path d={`M${C} -548H${J}M${C} -572H${J}`} strokeWidth={5} /><path d={seq(18).map((i) => { const u = C + (J - C) * i / 18, v = C + (J - C) * (i + 0.5) / 18, w2 = C + (J - C) * (i + 1) / 18; return `M${u} -548L${v} -572L${w2} -548`; }).join('')} strokeWidth={3} /><path d={`M0 -640L${J * 0.8} -572M0 -640L${C} -572`} strokeWidth={3.5} /><rect x={C - 24 * Math.abs(k)} y={-566} width={48 * Math.abs(k) + 6} height={54} fill={c} /><path d={`M${J * 0.7} -548V-380`} strokeWidth={3} /><path d={`M${J * 0.7} -380v12q-10 4 -6 14t14 -2`} strokeWidth={5} /></g>; };
const BR = many(6, 9, (r) => ({y: 220 + r() * 170, p: r() * 0.16, s: 0.6 + r() * 0.6, q: r()}));

export const W257ConcreteSkeletons: React.FC = () => {
  const t = useT();
  const fog = (y: number, k: number, p: number, o: number) => <g opacity={o}>{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 960 + wave(t, k, p + i * 0.33) * 220} cy={y + (i % 2) * 34} rx={980} ry={150} fill="url(#fg)" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#d6cfc8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#a9adb3', '#d3ccc6 .5', '#f3d5bd .85', '#e6c3a8')}{G('fg', '#efe3d8 0 .95', '#efe3d8 .5 .55', '#efe3d8 1 0')}{G('sn', '#fff6e6', '#ffe9cf .3 .7', '#ffe9cf 1 0')}{L('gr', 1, '#4a4d53', '#23262b')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1180} cy={560} r={430} fill="url(#sn)" />
        <g opacity={0.65}><Crane x={640} y={960} s={0.95} c="#a3a8af" a={TAU * (t + 0.1)} /></g><g opacity={0.8}><Skel q={TW[0]} /><Skel q={TW[1]} /></g>{fog(760, 1, 0, 0.9)}
        <Crane x={1290} y={1000} s={1.22} c="#6b717a" a={-TAU * (t + 0.42)} /><Skel q={TW[2]} />{fog(880, 1, 0.4, 0.85)}
        {BR.map((b, i) => { const u = fr(b.p + t), x = -80 + u * 2080, f = wave(t, 12, b.q) * 13; return <path key={i} transform={`translate(${x} ${b.y + wave(t, 1, b.q) * 26}) scale(${b.s})`} d={`M-30 ${-f}Q-14 -10 0 0Q14 -10 30 ${-f}Q14 -3 0 7Q-14 -3 -30 ${-f}Z`} fill="#3f444c" />; })}
        <Skel q={TW[3]} /><Skel q={TW[4]} />
        <path d="M0 1000Q300 984 640 1004T1300 996T1920 1002V1080H0Z" fill="url(#gr)" />{seq(13).map((i) => <g key={i}><path d={`M${430 + i * 86} 1010V900`} stroke="#23262b" strokeWidth={7} /></g>)}<path d="M424 916H1480M424 976H1480" stroke="#23262b" strokeWidth={5} />{seq(6).map((i) => <path key={i} d={`M${446 + i * 172} 920h72v52h-72z`} fill="#3a3e45" transform={`rotate(${wave(t, 1, i * 0.2) * (i === 3 ? 5 : 0)} ${446 + i * 172} 920)`} />)}
        {fog(1030, 1, 0.7, 0.75)}
      </svg>
    </AbsoluteFill>
  );
};
