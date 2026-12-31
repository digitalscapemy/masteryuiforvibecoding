import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin cakar arked kawaii: cakar turun, mengangkat bintang gebu, kemudian terlepas semula ke timbunan. */
const CX = 960, TOP = 210, FY = 760, ROPE = 90;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const rs = (R: number, r: number) => { const p = Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }); return p.map((v, i) => { const n = p[(i + 1) % 10], l = p[(i + 9) % 10]; return `${i ? 'Q' : `M${((l[0] + v[0]) / 2).toFixed(1)} ${((l[1] + v[1]) / 2).toFixed(1)}Q`}${v[0].toFixed(1)} ${v[1].toFixed(1)} ${((v[0] + n[0]) / 2).toFixed(1)} ${((v[1] + n[1]) / 2).toFixed(1)}`; }).join('') + 'Z'; };
const SD = rs(92, 52), MD = 'M10 -70A72 72 0 1 0 68 38A56 56 0 1 1 10 -70Z';
const Eye: React.FC<{x?: number; y?: number; s?: number; bl?: number}> = ({x = 0, y = 0, s = 1, bl = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={-17} rx={5} ry={6.5 * bl} fill="#3a2352" /><ellipse cx={17} rx={5} ry={6.5 * bl} fill="#3a2352" /><path d="M-6 8Q0 15 6 8" stroke="#3a2352" strokeWidth={3.4} fill="none" strokeLinecap="round" /><circle cx={-29} cy={10} r={7} fill="#ff7fa8" opacity={0.55} /><circle cx={29} cy={10} r={7} fill="#ff7fa8" opacity={0.55} /></g>;
const Plush: React.FC<{k: number; c: string[]; bl: number}> = ({k, c, bl}) => k === 0 ? <g><path d={SD} fill={c[1]} transform="translate(4 7)" /><path d={SD} fill={c[0]} /><path d={SD} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="8 7" opacity={0.55} transform="scale(.84)" /><Eye bl={bl} /></g> : k === 1 ? <g><path d={MD} fill={c[1]} transform="translate(4 7)" /><path d={MD} fill={c[0]} stroke={c[0]} strokeWidth={8} strokeLinejoin="round" /><Eye x={-30} y={16} s={0.72} bl={bl} /></g> : <g><circle r={60} cx={4} cy={7} fill={c[1]} /><circle r={60} fill={c[0]} /><path d="M-54 -26Q0 -64 54 -26Q0 -8 -54 -26Z" fill="#fff" opacity={0.35} /><Eye y={8} bl={bl} /></g>;
const C = [['#ffd84f', '#d99a1e'], ['#ff9ec4', '#d9608f'], ['#8fe0d0', '#46a897'], ['#c3a4ff', '#8a63d6'], ['#fff3dc', '#d3b98f'], ['#ffab73', '#d4703a']];
const PILE = (() => { const r = mulberry32(19), o: {x: number; y: number; a: number; k: number; c: number; s: number; p: number}[] = []; [[730, 7, 0.86], [778, 8, 0.94], [830, 7, 1]].forEach(([y, n, s], j) => { for (let i = 0; i < n; i++) o.push({x: CX - 372 + ((i + 0.5) / n) * 744 + (r() - 0.5) * 26, y: y + (r() - 0.5) * 26, a: (r() - 0.5) * 70, k: (i * 2 + j) % 3, c: Math.floor(r() * 6), s: s * 0.82, p: r()}); }); return o; })();

export const M484ClawMachine: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const X0 = CX - 230, X1 = CX + 150, cx = X0 + (X1 - X0) * (sm((t - 0.0) / 0.14) - sm((t - 0.74) / 0.2)), down = sm((t - 0.17) / 0.14) - sm((t - 0.38) / 0.18), grip = sm((t - 0.31) / 0.05) - sm((t - 0.655) / 0.03);
  const cy = TOP + ROPE + down * 292, sw = 5 * wave(t, 4) * (1 - down * 0.8), held = t > 0.335 && t < 0.665, dropQ = (t - 0.665) / 0.075;
  const restY = TOP + ROPE + 292 + 128, sy = held ? cy + 128 : t >= 0.665 && dropQ < 1 ? TOP + ROPE + 128 + (restY - TOP - ROPE - 128) * dropQ * dropQ : restY;
  const bo = dropQ >= 1 && dropQ < 3.4 ? Math.exp(-(dropQ - 1) * 2.2) * Math.sin((dropQ - 1) * 7) : 0, bl = Math.abs(((t * 3 + 0.5) % 1) - 0.5) < 0.02 ? 0.12 : 1, op = 1 - grip;
  const claw = (f: boolean) => <g>{(f ? [-1, 1] : [0]).map((d) => <g key={d} transform={`rotate(${d * (20 + op * 28)})`}><path d={d === 0 ? 'M-9 0L-8 74L8 74L9 0Z' : `M-9 0C${d * 34 - 9} 26 ${d * 46 - 9} 70 ${d * 6 - 7} 128L${d * 6 + 7} 128C${d * 58 + 9} 74 ${d * 48 + 9} 20 9 0Z`} fill="url(#mt)" stroke="#7d739c" strokeWidth={3} strokeLinejoin="round" /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#4a2d86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#8a5fd0" /><stop offset=".6" stopColor="#56349a" /><stop offset="1" stopColor="#2a1660" /></radialGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd6ec" /><stop offset="1" stopColor="#b5e4f5" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff7fb2" /><stop offset=".5" stopColor="#ff5f9e" /><stop offset="1" stopColor="#d63c80" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9b2d6" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#8f86b3" /></linearGradient>
          <radialGradient id="bb"><stop offset="0" stopColor="#fffbe0" /><stop offset=".4" stopColor="#ffe28a" stopOpacity=".6" /><stop offset="1" stopColor="#ffe28a" stopOpacity="0" /></radialGradient>
          <clipPath id="gl"><rect x={CX - 384} y={TOP - 20} width={768} height={682} rx={12} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g opacity={0.5}>{Array.from({length: 34}, (_, i) => <path key={i} transform={`translate(${(i * 331) % 1920} ${(i * 197) % 900}) scale(${0.16 + ((i * 7) % 5) * 0.05}) rotate(${20 * wave(t, 1, i * 0.13)})`} d={i % 3 ? SD : MD} fill={['#b48cf5', '#ff9ec4', '#ffd84f'][i % 3]} opacity={0.35 + 0.35 * wave(t, 2, i * 0.21)} />)}</g>
        <rect y={1010} width={W} height={70} fill="#24124f" /><ellipse cx={CX} cy={1030} rx={620} ry={36} fill="#140838" opacity={0.6} />
        {/* badan mesin */}
        <rect x={CX - 450} y={60} width={900} height={970} rx={44} fill="#8f2560" transform="translate(16 10)" /><rect x={CX - 450} y={60} width={900} height={970} rx={44} fill="url(#bd)" /><rect x={CX - 432} y={78} width={864} height={20} rx={10} fill="#fff" opacity={0.35} />
        <rect x={CX - 400} y={TOP - 36} width={800} height={714} rx={22} fill="#fff3dc" /><g clipPath="url(#gl)"><rect x={CX - 390} y={TOP - 24} width={780} height={700} fill="url(#in)" /><g opacity={0.5} fill="#fff">{Array.from({length: 40}, (_, i) => <path key={i} transform={`translate(${CX - 350 + (i % 8) * 100 + (Math.floor(i / 8) % 2) * 50} ${TOP + 30 + Math.floor(i / 8) * 100}) scale(.17)`} d={i % 2 ? SD : MD} />)}</g>
          <rect x={CX - 390} y={TOP + 4} width={780} height={20} fill="#a79cd0" /><rect x={CX - 390} y={TOP + 4} width={780} height={6} fill="#fff" opacity={0.8} />
          {PILE.filter((p) => p.y < 805).map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a + 2 * wave(t, 1, p.p) + bo * 6 * Math.exp(-(((p.x - X1) / 160) ** 2))}) scale(${p.s})`}><Plush k={p.k} c={C[p.c]} bl={(i + 2) % 4 ? 1 : bl} /></g>)}
          {/* cakar */}
          <rect x={cx - 46} y={TOP - 6} width={92} height={40} rx={9} fill="#7a66c0" /><circle cx={cx - 24} cy={TOP + 6} r={9} fill="#ffd84f" /><circle cx={cx + 24} cy={TOP + 6} r={9} fill="#ffd84f" />
          <g transform={`rotate(${sw} ${cx} ${TOP + 30})`}><path d={`M${cx} ${TOP + 30}V${cy - 20}`} stroke="#6d5fa0" strokeWidth={11} strokeDasharray="12 5" /><path d={`M${cx} ${TOP + 30}V${cy - 20}`} stroke="#d9d2f0" strokeWidth={5} />
            <g transform={`translate(${cx} ${cy})`}>{claw(false)}</g>
            {held && <g transform={`translate(${cx} ${sy}) scale(.9) rotate(${4 * wave(t, 6)})`}><Plush k={0} c={C[0]} bl={bl} /></g>}
            <g transform={`translate(${cx} ${cy})`}>{claw(true)}<path d="M-38 -26H38L30 14H-30Z" fill="#ff5f9e" stroke="#a82c68" strokeWidth={4} strokeLinejoin="round" /><rect x={-22} y={-40} width={44} height={18} rx={6} fill="url(#mt)" /><circle cy={-6} r={9} fill="#ffd84f" /></g></g>
          {!held && <g transform={`translate(${X1} ${sy}) scale(${0.9 * (1 + bo * 0.13)} ${0.9 * (1 - bo * 0.15)})`}><Plush k={0} c={C[0]} bl={bl} /></g>}
          {PILE.filter((p) => p.y >= 805).map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + 12 - bo * 8 * Math.exp(-(((p.x - X1) / 160) ** 2))}) rotate(${p.a + 2 * wave(t, 1, p.p)}) scale(${p.s})`}><Plush k={p.k} c={C[p.c]} bl={i % 3 ? 1 : bl} /></g>)}
          <g fill="#fff"><path d={`M${CX - 330} ${TOP - 30}L${CX - 210} ${TOP - 30}L${CX - 390} ${TOP + 330}V${TOP + 100}Z`} opacity={0.22} /><path d={`M${CX + 390} ${TOP + 330}V${TOP + 420}L${CX + 250} ${TOP + 680}H${CX + 200}Z`} opacity={0.2} /></g>
        </g>
        <rect x={CX - 384} y={TOP - 20} width={768} height={682} rx={12} fill="none" stroke="#ffd84f" strokeWidth={8} />
        {/* papan atas */}
        <path d={`M${CX - 350} 150C${CX - 350} 40 ${CX - 130} 70 ${CX} 0C${CX + 130} 70 ${CX + 350} 40 ${CX + 350} 150Z`} fill="#7a4fd0" stroke="#ffd84f" strokeWidth={8} transform="translate(0 14)" /><g transform={`translate(${CX} 104) scale(.52)`}><path d={MD} fill="#ffd84f" /><g transform="translate(34 -4) scale(.4)"><path d={SD} fill="#fff3dc" /></g></g>{[-190, 190].map((x) => <g key={x} transform={`translate(${CX + x} 116) scale(.34) rotate(${12 * wave(t, 2)})`}><path d={SD} fill="#ff9ec4" /></g>)}
        {Array.from({length: 22}, (_, i) => { const s = i % 2 ? 1 : -1, y = 200 + Math.floor(i / 2) * 66, on = 0.5 + 0.5 * wave(t, 6, Math.floor(i / 2) / 5.5 * -1); return <g key={i} transform={`translate(${CX + s * 425} ${y})`}><circle r={26} fill="url(#bb)" opacity={on} /><circle r={9} fill={on > 0.5 ? '#fffbe0' : '#ffc65a'} /></g>; })}
        {/* panel kawalan */}
        <path d={`M${CX - 470} 892H${CX + 470}L${CX + 490} 984Q${CX + 490} 996 ${CX + 476} 996H${CX - 476}Q${CX - 490} 996 ${CX - 490} 984Z`} fill="#7a4fd0" /><path d={`M${CX - 470} 892H${CX + 470}V904H${CX - 472}Z`} fill="#b796ff" />
        <g transform={`translate(${CX - 230} 946)`}><ellipse cy={10} rx={50} ry={16} fill="#3a2273" /><g transform={`rotate(${(sm(t / 0.04) - sm((t - 0.12) / 0.04)) * 22 - (sm((t - 0.74) / 0.04) - sm((t - 0.9) / 0.04)) * 22} 0 8)`}><path d="M0 8V-62" stroke="#d9d2f0" strokeWidth={14} strokeLinecap="round" /><circle cy={-74} r={30} fill="#ff5f6e" /><circle cx={-9} cy={-84} r={9} fill="#fff" opacity={0.7} /></g></g>
        {[['#ffd84f', 0], ['#46d0bb', 90]].map(([c, x], i) => { const pr = i === 0 ? sm((t - 0.14) / 0.02) - sm((t - 0.2) / 0.03) : 0; return <g key={i} transform={`translate(${CX + (x as number)} 948)`}><ellipse cy={8} rx={34} ry={18} fill="#3a2273" /><ellipse cy={-6 + pr * 9} rx={30} ry={15} fill={c as string} /><ellipse cx={-6} cy={-10 + pr * 9} rx={14} ry={5} fill="#fff" opacity={0.6} /></g>; })}
        <rect x={CX + 200} y={920} width={180} height={54} rx={12} fill="#2a1660" /><rect x={CX + 276} y={930} width={28} height={34} rx={6} fill="#ffd84f" opacity={0.7 + 0.3 * wave(t, 4)} />
      </svg>
    </AbsoluteFill>
  );
};
