import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kertas dinding bercorak rumah tertanggal: jalur menggulung turun mendedahkan bata, kemudian melekat semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SW = 240, CC = ['#f3ddc8', '#e9d0b8'];
const BRK = many(3, 15 * 18, (r, i) => ({x: (i % 15) * 140 - 70 + (Math.floor(i / 15) % 2) * 70, y: Math.floor(i / 15) * 62, k: r()}));
const ST = [{i: 1, d: 0.1, l: 640}, {i: 3, d: 0.02, l: 900}, {i: 4, d: 0.16, l: 520}, {i: 6, d: 0.07, l: 760}];
const CRK = 'M0 0l26 60l-18 44l40 70l-22 50l30 90l-34 60l18 80';
const Mot: React.FC<{x: number; y: number; v: number}> = ({x, y, v}) => v % 2 ? <g transform={`translate(${x} ${y})`}><path d="M0 -36Q22 -10 0 10Q-22 -10 0 -36Z" fill="#7fae9a" /><path d="M0 10V44M0 30Q-24 26 -28 6Q-6 8 0 30ZM0 30Q24 26 28 6Q6 8 0 30Z" fill="#7fae9a" stroke="#5c8f7a" strokeWidth={3} /></g> : <g transform={`translate(${x} ${y})`}><path d="M-34 -4L0 -36L34 -4V38H-34Z" fill="#c9654a" /><path d="M-44 0L0 -42L44 0" stroke="#8f4030" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" /><rect x={-9} y={10} width={18} height={28} fill="#f3ddc8" /><rect x={-26} y={4} width={12} height={12} fill="#f3ddc8" /><rect x={14} y={4} width={12} height={12} fill="#f3ddc8" /></g>;
const Strip = React.memo(({i}: {i: number}) => <g><rect x={0} y={-10} width={SW} height={1100} fill={CC[i % 2]} />{[20, SW - 20].map((x) => <path key={x} d={`M${x} -10V1100`} stroke="#7fae9a" strokeWidth={5} />)}{[32, SW - 32].map((x) => <path key={x} d={`M${x} -10V1100`} stroke="#c9654a" strokeWidth={2} />)}{seq(9).map((k) => <Mot key={k} x={SW / 2} y={64 + k * 124 + (i % 2) * 62 - 40} v={k + i} />)}</g>);

export const W275PeelingWallpaper: React.FC = () => {
  const t = useT();
  const pk = (s: typeof ST[number]) => (ss(0.06 + s.d, 0.4 + s.d, t) - ss(0.62 + s.d * 0.6, 0.86 + s.d * 0.5, t)) * s.l;
  return (
    <AbsoluteFill style={{background: '#8a4a38'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('rl', 1, '#fffaf0', '#d9c4ac .3', '#a98d74 .75', '#e6d4be')}{L('sh', 1, '#1a0c08 0 .55', '#1a0c08 1 0')}{L('sd', 0, '#1a0c08 0 .4', '#1a0c08 1 0')}{G('lt', '#fff3d6 0 .35', '#fff3d6 1 0')}{G('vg', '#1a0c08 .55 0', '#1a0c08 1 .5')}
          {ST.map((s) => <clipPath key={s.i} id={`k${s.i}`}><path d={`M0 ${pk(s) + wave(t, 2, s.d * 3) * 3}Q${SW / 2} ${pk(s) + 26 * Math.min(1, pk(s) / 60)} ${SW} ${pk(s) - 8}V1100H0Z`} /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="#4a2a20" />{BRK.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={134} height={56} rx={3} fill={mix('#94503a', '#b8694c', b.k)} /><rect x={b.x} y={b.y} width={134} height={6} fill="#e09a78" opacity={0.3} /></g>)}{[[300, 120], [860, 40], [1080, 90], [1560, 60]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? -1 : 1} 1)`} d={CRK} stroke="#2a120c" strokeWidth={9} fill="none" strokeLinejoin="round" />)}
        {seq(8).filter((i) => !ST.some((s) => s.i === i)).map((i) => <g key={i} transform={`translate(${i * SW} 0)`}><Strip i={i} /></g>)}
        {ST.map((s) => { const p = pk(s), up = Math.min(1, p / 70), R = Math.min(64, 16 + Math.sqrt(p) * 1.8) * up, y = p + 10; return <g key={s.i} transform={`translate(${s.i * SW} 0)`}>
          {p > 2 && <><rect x={0} y={0} width={26} height={p} fill="url(#sd)" /><g transform={`translate(${SW} 0) scale(-1 1)`}><rect x={0} y={0} width={26} height={p} fill="url(#sd)" opacity={0.5} /></g></>}
          <g clipPath={`url(#k${s.i})`}><Strip i={s.i} /></g>
          {p > 2 && <g transform={`rotate(${(wave(t, 2, s.d * 3) * 1.3 - 1.6) * up} ${SW / 2} ${y})`}><rect x={2} y={y + R} width={SW - 4} height={R * 1.5} fill="url(#sh)" /><rect x={-7} y={y - R} width={SW + 14} height={R * 2} rx={R * 0.4} fill="url(#rl)" /><path d={`M4 ${y - R * 0.3}Q${SW / 2} ${y - R * 0.2} ${SW - 4} ${y - R * 0.34}`} stroke="#8a6d55" strokeWidth={3} fill="none" opacity={0.6} /><ellipse cx={SW + 6} cy={y} rx={R * 0.34} ry={R} fill="#d9c4ac" /><ellipse cx={SW + 6} cy={y} rx={R * 0.2} ry={R * 0.6} fill="#8a6d55" /><ellipse cx={SW + 6} cy={y} rx={R * 0.09} ry={R * 0.28} fill="#e6d4be" /></g>}
        </g>; })}
        <rect y={1020} width={W} height={60} fill="#fff6ea" /><rect y={1016} width={W} height={8} fill="#c2ab92" /><path d="M0 1044H1920" stroke="#dccab4" strokeWidth={4} />
        <ellipse cx={760 + wave(t, 1) * 160} cy={300} rx={900} ry={600} fill="url(#lt)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
