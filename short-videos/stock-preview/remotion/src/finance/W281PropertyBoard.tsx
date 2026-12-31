import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan permainan hartanah generik dari atas: buah dadu berguling, bidak rumah melompat petak demi petak. */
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
const BX = 520, BY = 60, BS = 960, C0 = 150, CN = 6, CS = (BS - C0 * 2) / CN;
const PC = ['#e2503f', '#f2b134', '#3f8fc4', '#4faa6a', '#9a6ac0', '#ef8a4a'];
type SQ = {x: number; y: number; w: number; h: number; r: number; i: number};
const SQS: SQ[] = (() => { const o: SQ[] = []; for (let s = 0; s < 4; s++) for (let i = 0; i <= CN; i++) { const L = i === 0 ? C0 / 2 : C0 + (i - 0.5) * CS, a = BS - L, e = C0 / 2; const p = [[a, BS - e], [e, a], [BS - a, e], [BS - e, BS - a]][s]; o.push({x: BX + p[0], y: BY + p[1], w: i === 0 ? C0 : CS, h: C0, r: s * 90, i: s * (CN + 1) + i}); } return o; })();
const House: React.FC<{c: string; d: string; s?: number}> = ({c, d, s = 1}) => <g transform={`scale(${s})`}><path d="M-34 -26H34V26H-34Z" fill="#2a1a10" opacity={0.35} transform="translate(9 12)" /><path d="M-34 -26H34V0H-34Z" fill={c} /><path d="M-34 0H34V26H-34Z" fill={d} /><path d="M-34 0H34" stroke="#fff" strokeWidth={4} opacity={0.6} /><rect x={12} y={-20} width={12} height={12} fill="#fff" opacity={0.85} /></g>;
const PIP: Record<number, number[][]> = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
const Die: React.FC<{x: number; y: number; a: number; n: number; z: number}> = ({x, y, a, n, z}) => <g><rect x={-52} y={-52} width={104} height={104} rx={20} transform={`translate(${x + 10 + z * 0.5} ${y + 14 + z * 0.8}) rotate(${a})`} fill="#1a0f08" opacity={0.35} /><g transform={`translate(${x} ${y - z * 0.3}) rotate(${a}) scale(${1 + z / 420})`}><rect x={-52} y={-52} width={104} height={104} rx={20} fill="#d9402f" /><rect x={-52} y={-52} width={100} height={98} rx={20} fill="#f0604a" />{PIP[n].map(([p, q], i) => <circle key={i} cx={p * 27} cy={q * 27} r={11} fill="#fff" />)}</g></g>;
const Tk = many(4, 90, (r) => ({y: r() * H, x: r() * W, l: 140 + r() * 500, o: 0.05 + r() * 0.13}));

export const W281PropertyBoard: React.FC = () => {
  const t = useT();
  const hop = (st: number, off: number) => { const n = 7, u = t * 0.999999 * n, k = Math.floor(u), f = ss(0.35, 0.85, u - k), z = Math.sin(f * Math.PI) * 60; const a = SQS[(st + k * 4 + 0) % 28], b = SQS[(st + k * 4 + 4) % 28]; void off; const nn = Math.min(3.999, f * 4), i = Math.floor(nn), g = nn - i, p = SQS[(st + k * 4 + i) % 28], q = SQS[(st + k * 4 + i + 1) % 28]; void a; void b; void z; return {x: p.x + (q.x - p.x) * g, y: p.y + (q.y - p.y) * g, z: Math.sin(g * Math.PI) * 44, r: p.r}; };
  const h1 = hop(2, 0), h2 = hop(16, 0), T = fr(t * 7), rk = Math.floor(t * 0.999999 * 7), roll = ss(0, 0.34, T), z = Math.abs(Math.sin(roll * Math.PI * 2.5)) * 110 * (1 - roll), F1 = [3, 5, 2, 6, 4, 1, 5], F2 = [4, 2, 6, 3, 5, 2, 4], sp = (i: number, F: number[]) => roll < 0.92 ? 1 + ((Math.floor(T * 40) * 5 + i + rk) % 6) : F[rk], px = (F: number[], k: number) => (F[k] - 3.5) * 26;
  const pv = (rk + 6) % 7, e = ss(0, 0.34, T);
  return (
    <AbsoluteFill style={{background: '#7a4a2a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('tb', 2, '#a06a3e', '#7a4a2a .6', '#5a3218')}{G('vg', '#1a0f08 .55 0', '#1a0f08 1 .6')}{G('fe', '#3f8f66', '#256a48')}
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{Tk.map((g, i) => <path key={i} d={`M${g.x - 200} ${g.y}q${g.l / 2} ${i % 2 ? 9 : -7} ${g.l} 0`} stroke={i % 3 ? '#3a1f0e' : '#d9a066'} strokeWidth={3} fill="none" opacity={g.o * 1.6} />)}
        <rect x={BX - 22} y={BY - 22} width={BS + 44} height={BS + 44} rx={18} fill="#1a0f08" opacity={0.45} transform="translate(16 22)" /><rect x={BX - 22} y={BY - 22} width={BS + 44} height={BS + 44} rx={18} fill="#c9352b" /><rect x={BX} y={BY} width={BS} height={BS} fill="#f3e8cc" /><rect x={BX + C0} y={BY + C0} width={BS - C0 * 2} height={BS - C0 * 2} fill="url(#fe)" />
        <path d={`M${BX + C0 + 26} ${BY + C0 + 26}h${BS - C0 * 2 - 52}v${BS - C0 * 2 - 52}h-${BS - C0 * 2 - 52}z`} fill="none" stroke="#f3e8cc" strokeWidth={5} strokeDasharray="22 14" opacity={0.5} />
        {SQS.map((q) => { const cr = q.i % 7 === 0, c = PC[(Math.floor(q.i / 3.5)) % 6], lit = [h1, h2].some((h) => Math.hypot(h.x - q.x, h.y - q.y) < 46 && h.z < 14); return <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${q.r})`}><rect x={-q.w / 2} y={-C0 / 2} width={q.w} height={C0} fill={lit ? '#ffe79a' : cr ? '#e9d6a6' : '#fbf3df'} stroke="#4a2f1c" strokeWidth={5} />
          {cr ? [<g key="a"><circle r={44} fill="#c9352b" /><path d="M-22 4L0 -20L22 4V24H-22Z" fill="#fff" /></g>, <g key="b">{seq(5).map((i) => <path key={i} d={`M${-40 + i * 20} -44V44`} stroke="#4a2f1c" strokeWidth={8} />)}<path d="M-48 -44H48M-48 44H48" stroke="#4a2f1c" strokeWidth={8} /></g>, <g key="c">{seq(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -48L9 -14H-9Z" fill="#f2b134" />)}<circle r={16} fill="#c9352b" /></g>, <g key="d"><path d="M-40 20H40M24 4L42 20L24 36" stroke="#3f8fc4" strokeWidth={13} fill="none" strokeLinejoin="round" /><path d="M40 -20H-40M-24 -36L-42 -20L-24 -4" stroke="#e2503f" strokeWidth={13} fill="none" strokeLinejoin="round" /></g>][q.i / 7]
            : q.i % 7 === 3 ? <g><circle cy={6} r={30} fill="#f2b134" stroke="#b87a1e" strokeWidth={5} /><circle cy={6} r={17} fill="none" stroke="#b87a1e" strokeWidth={4} /></g> : <g><rect x={-q.w / 2 + 3} y={-C0 / 2 + 3} width={q.w - 6} height={36} fill={c} />{q.i % 3 === 0 && <g transform="translate(0 -54)"><House c="#fff" d="#e6dcc4" s={0.36} /></g>}<path d="M-26 0H26M-26 18H26M-26 36H8" stroke="#a9987a" strokeWidth={6} /></g>}</g>; })}
        <g transform={`translate(${BX + BS / 2} ${BY + 344})`}>{[[-190, -8, '#f2b134'], [190, 9, '#3f8fc4']].map(([x, a, c], i) => <g key={i} transform={`translate(${x} 0) rotate(${a})`}>{[3, 2, 1, 0].map((k) => <rect key={k} x={-74 - k * 2} y={-48 + k * 4} width={148} height={96} rx={9} fill={k ? '#e6dcc4' : String(c)} stroke="#4a2f1c" strokeWidth={3} />)}<path d="M-28 8L0 -20L28 8V28H-28Z" fill="#fff" opacity={0.85} /></g>)}</g>
        {seq(5).map((i) => <g key={i} transform={`translate(${BX + 300 + i * 90} ${BY + 716}) rotate(${(i * 37) % 30 - 15})`}><House c={PC[i]} d={mix(PC[i], '#000000', 0.22)} s={0.72} /></g>)}
        <Die x={BX + BS / 2 - 90 + px(F1, pv) + (px(F1, rk) - px(F1, pv)) * e + (1 - e) * e * 420} y={BY + 520 + px(F2, pv) * 0.5 + (px(F2, rk) - px(F2, pv)) * 0.5 * e} a={(pv * 47) % 60 + e * ((rk * 47) % 60 - (pv * 47) % 60 + 720)} n={sp(0, F1)} z={z} /><Die x={BX + BS / 2 + 90 + px(F2, pv) + (px(F2, rk) - px(F2, pv)) * e - (1 - e) * e * 380} y={BY + 540 + px(F1, pv) * 0.4 + (px(F1, rk) - px(F1, pv)) * 0.4 * e} a={(pv * 31) % 70 + e * ((rk * 31) % 70 - (pv * 31) % 70 - 720)} n={sp(3, F2)} z={z * 0.8} />
        {[[h1, '#e2503f', '#a92f24'], [h2, '#3f8fc4', '#25628f']].map(([h, c, d], i) => { const q = h as typeof h1; return <g key={i}><ellipse cx={q.x + q.z * 0.4 + 8} cy={q.y + q.z * 0.6 + 12} rx={42} ry={30} fill="#1a0f08" opacity={0.3} /><g transform={`translate(${q.x} ${q.y - q.z * 0.4}) scale(${1.05 + q.z / 160})`}><House c={String(c)} d={String(d)} s={1.1} /></g></g>; })}
        {[[180, 250, -14], [270, 470, 8], [170, 720, -5]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{[2, 1, 0].map((k) => <g key={k} transform={`translate(${k * 13} ${k * 13})`}><rect x={-130} y={-62} width={260} height={124} rx={8} fill={['#a9d9a0', '#f2c9a0', '#b9cfe6'][i]} stroke="#4a2f1c" strokeWidth={4} /><circle r={30} fill="none" stroke="#4a2f1c" strokeWidth={4} opacity={0.5} /></g>)}</g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
