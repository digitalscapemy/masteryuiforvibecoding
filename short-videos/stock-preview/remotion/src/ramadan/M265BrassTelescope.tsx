import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teleskop loyang terurai: setiap bahagian berpisah sepanjang paksi, cahaya sabit menembusi kanta, kemudian bercantum semula. */
const rn = mulberry32(2652);
const K = 0.3; // nisbah elips hujung silinder
const body = (a: number, b: number, r0: number, r1 = r0) => `M${a} ${-r0}L${b} ${-r1}A${r1 * K} ${r1} 0 0 1 ${b} ${r1}L${a} ${r0}A${r0 * K} ${r0} 0 0 1 ${a} ${-r0}Z`;
const star = (r: number, n = 8, q = 0.55) => Array.from({length: n * 2}, (_, i) => { const a = (i * Math.PI) / n, k = i % 2 ? r * q : r; return `${i ? 'L' : 'M'}${(k * Math.cos(a)).toFixed(2)} ${(k * Math.sin(a)).toFixed(2)}`; }).join('') + 'Z';
const ORN = Array.from({length: 7}, (_, i) => Array.from({length: 10}, (_, j) => ({x: -62 + i * 57, a: j / 10 + (i % 2) / 20, s: i % 2 ? 11 : 17, m: (i + j) % 5 === 0}))).flat();
const DUST = Array.from({length: 60}, () => ({x: rn() * W, y: rn() * H, r: 1.5 + rn() * 4, k: 1 + Math.floor(rn() * 2), p: rn(), o: 0.2 + rn() * 0.5}));

const Tube: React.FC<{a: number; b: number; r: number; r1?: number; fill: string; face?: string; wall?: number; bands?: number[]}> = ({a, b, r, r1 = r, fill, face = '#2a1a10', wall = 7, bands = []}) => (
  <g><path d={body(a, b, r, r1)} fill={`url(#${fill})`} />
    {bands.map((x, i) => <g key={i} fill="none"><path d={`M${x} ${-r}A${r * K} ${r} 0 0 0 ${x} ${r}`} stroke="#5b3508" strokeWidth={5} opacity={0.55} /><path d={`M${x + 5} ${-r}A${r * K} ${r} 0 0 0 ${x + 5} ${r}`} stroke="#ffeeb4" strokeWidth={2.5} opacity={0.7} /></g>)}
    <ellipse cx={b} rx={r1 * K} ry={r1} fill="url(#rim)" /><ellipse cx={b - 1} rx={(r1 - wall) * K} ry={r1 - wall} fill={face} /><path d={`M${b} ${-r1 + wall}A${(r1 - wall) * K} ${r1 - wall} 0 0 0 ${b} ${r1 - wall}A${(r1 - wall) * K * 0.45} ${r1 - wall} 0 0 1 ${b} ${-r1 + wall}Z`} fill="#fff" opacity={0.13} /></g>
);
/** cincin berulir: gerigi bergerak mengikut putaran */
const Knurl: React.FC<{a: number; b: number; r: number; ph: number; n: number}> = ({a, b, r, ph, n}) => (
  <g><Tube a={a} b={b} r={r} fill="br" />{Array.from({length: n}, (_, i) => { const th = TAU * (i / n + ph), c = Math.cos(th); return c > 0.04 ? <path key={i} d={`M${a - r * K * c + 4} ${r * Math.sin(th)}L${b - r * K * c - 4} ${r * Math.sin(th)}`} stroke="#4c2a06" strokeWidth={5 * c + 0.6} opacity={0.6} strokeLinecap="round" /> : null; })}<ellipse cx={b} rx={r * K} ry={r} fill="url(#rim)" /><ellipse cx={b - 1} rx={(r - 12) * K} ry={r - 12} fill="#2a1a10" /></g>
);
const Lens: React.FC<{x: number; r: number; th: number; g: number}> = ({x, r, th, g}) => (
  <g transform={`translate(${x} 0)`}><path d={body(-th, 0, r)} fill="url(#ls)" opacity={0.92} /><ellipse rx={r * K} ry={r} fill="url(#lf)" /><ellipse rx={r * K} ry={r} fill="none" stroke="#f4ffff" strokeWidth={3} opacity={0.9} />
    <path d={`M${-r * K * 0.55} ${-r * 0.62}Q${-r * K * 0.95} 0 ${-r * K * 0.5} ${r * 0.6}`} stroke="#fff" strokeWidth={r * 0.07} strokeLinecap="round" fill="none" opacity={0.85} /><ellipse cx={r * K * 0.3} cy={r * 0.25} rx={r * K * 0.35} ry={r * 0.36} fill="#fff" opacity={0.12 + 0.3 * g} /></g>
);

export const M265BrassTelescope: React.FC = () => {
  const t = useT(), c = 0.5 - 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c), roll = t;
  // anjakan setiap bahagian bila terurai
  const S = [-318, -262, -218, -150, -96, -34, 26, 128, 196, 296, 350], s = (i: number) => S[i] * e;
  const xo = 385 + s(8), xe = -575 + s(1), xf = -130, y1 = 84, y2 = 84 * (xf - xe) / (xo - xf), gl = Math.max(0, wave(t, 1, -0.25));
  const at = (i: number, ch: React.ReactNode) => <g transform={`translate(${s(i)} ${wave(t, 1, i * 0.09) * 5 * e})`}>{ch}</g>;
  return (
    <AbsoluteFill style={{background: '#9fcfc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff1e6" /><stop offset="0.55" stopColor="#a9d6c6" /><stop offset="1" stopColor="#5fa596" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1">{[['0', '#7a4a10'], ['0.12', '#d99a35'], ['0.26', '#fff0b8'], ['0.4', '#eeb850'], ['0.68', '#a86a1c'], ['0.88', '#5e3509'], ['1', '#9a6a2c']].map(([o, k]) => <stop key={o} offset={o} stopColor={k} />)}</linearGradient>
          <linearGradient id="nv" x1="0" y1="0" x2="0" y2="1">{[['0', '#0f1838'], ['0.14', '#2c4486'], ['0.28', '#6f8fd6'], ['0.42', '#304a90'], ['0.72', '#17234f'], ['0.92', '#0a1029'], ['1', '#2a3a6c']].map(([o, k]) => <stop key={o} offset={o} stopColor={k} />)}</linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1">{[['0', '#3a1710'], ['0.25', '#b0593a'], ['0.4', '#7a3220'], ['0.85', '#2c0f0a'], ['1', '#5c2a1c']].map(([o, k]) => <stop key={o} offset={o} stopColor={k} />)}</linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.5" stopColor="#d9992f" /><stop offset="1" stopColor="#7d4c12" /></linearGradient>
          <linearGradient id="ls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa9c4" /><stop offset="0.3" stopColor="#dffaff" /><stop offset="1" stopColor="#2f7f9e" /></linearGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#e8feff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#8fd8ea" stopOpacity="0.72" /><stop offset="1" stopColor="#4a9fd0" stopOpacity="0.8" /></linearGradient>
          <radialGradient id="mg"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#fff6cf" stopOpacity="0.4" /><stop offset="1" stopColor="#fff6cf" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#143c38" stopOpacity="0.42" /><stop offset="1" stopColor="#143c38" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bulan sabit dengan gelang orbit nipis */}
        <g transform="translate(1712 214)"><circle r={330} fill="url(#mg)" opacity={0.75 + 0.2 * wave(t, 1)} />{[150, 214, 290].map((r, i) => <g key={r} transform={`rotate(${360 * t * (i % 2 ? -1 : 1) + i * 70})`}><circle r={r} fill="none" stroke="#2c6f66" strokeWidth={2} strokeDasharray={i % 2 ? undefined : `${(TAU * r) / 90} ${(TAU * r) / 90}`} opacity={0.4} /><path d={star(i === 1 ? 15 : 10, 4, 0.36)} transform={`translate(${r} 0)`} fill="#e39b2d" /></g>)}<path d="M-26 -88A92 92 0 1 0 84 38A76 76 0 1 1 -26 -88Z" fill="#fffbe6" stroke="#e8b04a" strokeWidth={3} /></g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.p) * 26} cy={d.y + wave(t, d.k, d.p + 0.25) * 18} r={d.r} fill="#fffdf0" opacity={d.o * (0.6 + 0.4 * wave(t, d.k, d.p * 3))} />)}
        <ellipse cx={880} cy={1000} rx={640 + 210 * e} ry={62} fill="url(#sh)" />
        <g transform="translate(890 640) rotate(-22) scale(0.86)">
          {/* paksi dan sinar cahaya: nampak di celah bahagian */}
          <path d="M-1240 0H930" stroke="#1f5a54" strokeWidth={2} strokeDasharray="26 10 4 10" opacity={0.35} />
          {[-1, -0.5, 0, 0.5, 1].map((q, i) => { const d = `M930 ${q * y1}L${xo} ${q * y1}L${xf} 0L${xe} ${-q * y2}L-1240 ${-q * y2}`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke="#fff6c8" strokeWidth={13} opacity={0.3} /><path d={d} stroke="#fffce8" strokeWidth={3.5} opacity={0.95} /><path d={d} stroke="#f0a02a" strokeWidth={6} strokeDasharray="22 98" strokeDashoffset={-120 * 8 * t + i * 24} strokeLinecap="round" opacity={0.85} /></g>; })}
          {at(0, <Tube a={-662} b={-604} r={74} r1={56} fill="wd" bands={[]} />)}
          {at(1, <Lens x={-572} r={43} th={14} g={gl} />)}
          {at(2, <Tube a={-596} b={-372} r={50} fill="br" bands={[-570, -430, -412]} />)}
          {at(3, <Knurl a={-392} b={-346} r={68} ph={-roll * 2} n={28} />)}
          {at(4, <Tube a={-356} b={-122} r={74} fill="br" bands={[-318, -304, -190]} />)}
          {at(5, <Knurl a={-140} b={-96} r={94} ph={roll} n={40} />)}
          {at(6, <g><Tube a={-108} b={332} r={106} fill="nv" wall={9} />
            {ORN.map((o, i) => { const th = TAU * (o.a + roll), k = Math.cos(th); return k > 0.05 ? <g key={i} transform={`translate(${o.x - 106 * K * k} ${106 * Math.sin(th)}) scale(${0.75 + 0.25 * k} ${k})`} opacity={Math.min(1, k * 2.4)}><path d={o.m ? 'M-3 -14A15 15 0 1 0 13 7A12 12 0 1 1 -3 -14Z' : star(o.s, 8, 0.6)} fill="#f4c65a" /></g> : null; })}
            {[-92, 312].map((x) => <g key={x} fill="none"><path d={`M${x} -106A${106 * K} 106 0 0 0 ${x} 106`} stroke="url(#br)" strokeWidth={14} /><path d={`M${x + 4} -106A${106 * K} 106 0 0 0 ${x + 4} 106`} stroke="#fff0b8" strokeWidth={2} opacity={0.7} /></g>)}</g>)}
          {at(7, <g transform="translate(372 0)"><path d={body(-7, 0, 98)} fill="#33241c" /><ellipse rx={98 * K} ry={98} fill="#5a4636" /><g transform={`scale(${K} 1)`}>{Array.from({length: 8}, (_, i) => <path key={i} d="M94 0A94 94 0 0 1 66.5 66.5L10 50L44 6Z" transform={`rotate(${i * 45 + 24 * wave(t, 1)})`} fill={i % 2 ? '#8d7259' : '#6d5643'} stroke="#2a1a10" strokeWidth={1.5} />)}<circle r={44} fill="#cfeee2" opacity={0.92} /></g></g>)}
          {at(8, <Lens x={385} r={102} th={24} g={gl} />)}
          {at(9, <Knurl a={332} b={412} r={122} ph={-roll} n={48} />)}
          {at(10, <g><Tube a={402} b={530} r={116} r1={130} fill="br" bands={[430, 446]} wall={9} face="#1d3f52" /><ellipse cx={524} rx={108 * K} ry={110} fill="url(#lf)" opacity={0.75 * (1 - e)} /><path d={`M${512} -66Q${500} 0 ${512} 64`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8 * (1 - e)} /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
