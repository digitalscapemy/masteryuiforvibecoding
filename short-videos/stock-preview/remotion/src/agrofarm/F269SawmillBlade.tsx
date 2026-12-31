import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kilang papan low-poly: bilah gergaji bulat membelah balak yang bergerak pada troli; habuk kayu memancut. Balak ulang tanpa sambungan. */
type V = [number, number, number];
const rnd = mulberry32(269);
const O = {x: 930, y: 640};
/** x kanan, y ke belakang, z atas. */
const pr = ([x, y, z]: V): [number, number] => [O.x + x + y * 0.52, O.y - y * 0.36 - z];
const P = (v: V[]) => 'M' + v.map((q) => pr(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const Poly: React.FC<{v: V[]; f: string}> = ({v, f}) => { const d = P(v); return <path d={d} fill={f} stroke={f} strokeWidth={1.2} strokeLinejoin="round" />; };
const Box: React.FC<{a: V; b: V; c: [string, string, string]}> = ({a: [x0, y0, z0], b: [x1, y1, z1], c}) => <g><Poly v={[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]} f={c[0]} /><Poly v={[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]} f={c[1]} /><Poly v={[[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]} f={c[2]} /></g>;
const SEG = 9, LL = 720, RR = 105, GAP = 180, PER = LL + GAP;
const JIT = Array.from({length: 40}, () => rnd());
const TREE = Array.from({length: 34}, (_, i) => ({x: -60 + i * 62 + rnd() * 40, s: 0.7 + rnd() * 0.9, d: rnd(), p: rnd()})).sort((a, b) => a.d - b.d);
const CHIP = Array.from({length: 120}, () => ({p: rnd(), a: 2.5 + rnd() * 0.9, v: 330 + rnd() * 560, r: 3 + rnd() * 7, k: 5 + Math.floor(rnd() * 5), c: Math.floor(rnd() * 4), w: rnd()}));
const TRI = Array.from({length: 60}, (_, i) => ({x: (i % 15) * 140 - 30 + rnd() * 60, y: Math.floor(i / 15), v: rnd()}));

const Log: React.FC<{x: number; from: number; to: number; y0: number; k: number}> = ({x, from, to, y0, k}) => {
  // silinder separuh kelihatan, sepanjang x, dipotong pada [from,to]
  const a = Math.max(from, x), b = Math.min(to, x + LL); if (b - a < 1) return null;
  const pt = (i: number, X: number): V => { const g = (i / SEG) * TAU, r = RR * (0.94 + JIT[(i % SEG) + k * SEG] * 0.1); return [X, y0 + Math.cos(g) * r, 112 + Math.sin(g) * r]; };
  const cols: React.ReactNode[] = [];
  for (let i = 0; i < SEG; i++) { const g = ((i + 0.5) / SEG) * TAU, up = Math.sin(g), fr = -Math.cos(g); if (up * 0.75 + fr * 0.5 < -0.12) continue; const n = 4; for (let q = 0; q < n; q++) { const xa = x + (q / n) * LL, xb = x + ((q + 1) / n) * LL, A = Math.max(a, xa), B = Math.min(b, xb); if (B - A < 0.5) continue; const lum = 0.25 + 0.5 * Math.max(0, up) + 0.15 * fr + JIT[(i * 5 + q + k) % 40] * 0.16; cols.push(<Poly key={`${i}${q}`} v={[pt(i, A), pt(i, B), pt(i + 1, B), pt(i + 1, A)]} f={mix([66, 42, 34], [184, 124, 78], lum)} />); } }
  return <g>{cols}{b >= x + LL - 0.5 && <g>{Array.from({length: SEG}, (_, i) => <Poly key={i} v={[[b, y0, 112], pt(i, b), pt(i + 1, b)]} f={mix([214, 150, 84], [255, 217, 150], JIT[i + 12])} />)}<path d={P(Array.from({length: SEG}, (_, i) => { const p = pt(i, b); return [b, y0 + (p[1] - y0) * 0.55, 112 + (p[2] - 112) * 0.55] as V; }))} fill="none" stroke="#b5763b" strokeWidth={4} /></g>}</g>;
};

export const F269SawmillBlade: React.FC = () => {
  const t = useT();
  const mv = (t * 2 * PER) % PER, rot = t * 360 * 9, BX = 90, BR = 262;
  const logs = [-3, -2, -1, 0, 1, 2].map((k) => k * PER + mv + 640);
  const id = (k: number) => (((k - Math.floor(t * 2)) % 2) + 2) % 2;
  return (
    <AbsoluteFill style={{background: '#bfe3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k269" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c4" /><stop offset=".5" stopColor="#cfe8c8" /><stop offset="1" stopColor="#8cc7b4" /></linearGradient><linearGradient id="b269" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfdff" /><stop offset=".5" stopColor="#a9bccb" /><stop offset="1" stopColor="#dfe9f0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k269)" />
        {/* gunung low-poly */}
        {[[0, 470, 380, 250, 760, 480], [520, 480, 900, 200, 1300, 480], [1100, 480, 1540, 280, 1990, 480]].map(([a, b, c, d, e, f], i) => <g key={i}><path d={`M${a} ${b}L${c} ${d}L${c + 60} ${f}Z`} fill="#a5d3bd" /><path d={`M${c} ${d}L${e} ${f}H${c + 60}Z`} fill="#83bfa9" /><path d={`M${c} ${d}L${c - 66} ${d + 48}L${c - 14} ${d + 66}L${c + 18} ${d + 40}L${c + 80} ${d + 52}Z`} fill="#f2faec" /></g>)}
        <rect y={476} width={W} height={604} fill="#5fa36c" />
        {TRI.map((q, i) => <path key={i} d={`M${q.x} ${500 + q.y * 150}l150 ${-20 + q.v * 40}l-60 ${120}Z`} fill={q.v > 0.5 ? '#6db177' : '#539760'} opacity={0.75} />)}
        {TREE.map((o, i) => { const y = 480 + o.d * 60, w = wave(t, 2, o.p) * 3; return <g key={i} transform={`translate(${o.x} ${y}) scale(${o.s})`}><path d="M-9 0L-6 -40H6L9 0Z" fill="#6b4632" />{[0, 1, 2].map((k) => { const yy = -30 - k * 52, r = 62 - k * 14; return <g key={k}><path d={`M${-r} ${yy}L${w * (k + 1) * 0.5} ${yy - 92}L${-r * 0.1} ${yy + 12}Z`} fill={['#4a9a68', '#55a872', '#62b67e'][k]} /><path d={`M${r} ${yy}L${w * (k + 1) * 0.5} ${yy - 92}L${-r * 0.1} ${yy + 12}Z`} fill={['#2f7552', '#37835c', '#409167'][k]} /></g>; })}</g>; })}
        {/* longgokan papan di belakang */}
        {[0, 1, 2, 3].map((r) => Array.from({length: 4 - (r > 2 ? 1 : 0)}, (_, i) => <Box key={`${r}${i}`} a={[480, 250 + i * 44, r * 26 - 40]} b={[930, 288 + i * 44, r * 26 - 18]} c={['#ffd894', '#e9ae62', '#c98842']} />))}
        {/* meja */}
        <path d={P([[-980, -190, -128], [1100, -190, -128], [1160, 190, -128], [-920, 190, -128]])} fill="#3f7f55" opacity={0.7} />
        {[-760, -260, 330, 800].map((x) => <g key={x}><Box a={[x, 110, -128]} b={[x + 44, 140, 0]} c={['#7a3b2a', '#99472e', '#6a3021']} /><Box a={[x, -150, -128]} b={[x + 44, -116, 0]} c={['#7a3b2a', '#c4583a', '#8c3f2a']} /></g>)}
        <Box a={[-980, -150, -30]} b={[1100, 150, 6]} c={['#e77a4c', '#c4583a', '#93402a']} />
        {/* penggelek */}
        {Array.from({length: 13}, (_, i) => <g key={i}><Poly v={[[-940 + i * 160, -130, 14], [-906 + i * 160, -130, 14], [-906 + i * 160, 130, 14], [-940 + i * 160, 130, 14]]} f={i % 2 ? '#dfe7ec' : '#c7d3db'} /></g>)}
        {/* balak bahagian belakang bilah, kemudian bilah, kemudian bahagian depan */}
        {logs.map((x, k) => <Log key={k} x={x} from={-1500} to={1600} y0={6} k={id(k)} />)}
        <g transform={`translate(${pr([BX, 20, 0])[0]} ${pr([BX, 20, 128])[1]})`}>
          <g transform={`rotate(${rot})`}>
            {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M-32 ${-BR + 10}L6 ${-BR - 24}L32 ${-BR + 10}Z`} fill={i % 2 ? '#8fa4b3' : '#c6d3dc'} />)}
            {Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, b = ((i + 1) / 24) * TAU; return <path key={i} d={`M0 0L${Math.sin(a) * BR} ${-Math.cos(a) * BR}L${Math.sin(b) * BR} ${-Math.cos(b) * BR}Z`} fill={['#e6eef3', '#cfdbe3', '#b6c6d1', '#d9e3ea'][i % 4]} />; })}
            {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M-10 -190L10 -190L20 -110L-20 -110Z" fill="#93a7b6" />)}
          </g>
          <circle r={72} fill="#e2563a" /><path d="M-72 0A72 72 0 0 1 0 -72L0 0Z" fill="#ff8a62" /><circle r={28} fill="#5a2a1e" /><circle r={13} fill="#ffd894" />
          <path d={`M${-BR * 0.8} ${-BR * 0.3}A${BR * 0.85} ${BR * 0.85} 0 0 1 ${-BR * 0.1} ${-BR * 0.84}`} stroke="#fff" strokeWidth={13} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
        {/* balak depan bilah menutup separuh bawah bilah */}
        <g clipPath="url(#h269)">{logs.map((x, k) => <Log key={k} x={x} from={-1500} to={1600} y0={6} k={id(k)} />)}</g>
        {logs.map((x, k) => { const a = Math.max(x, BX - 150), b = x + LL; return b > a && a < 1500 && <path key={k} d={`M${pr([a, 6, 112])}L${pr([b, 6, 112])}`} stroke="#2a1710" strokeWidth={9} />; })}
        <clipPath id="h269"><rect x={0} y={pr([0, 6, 112])[1]} width={W} height={600} /></clipPath>
        {/* pelindung + motor */}
        <Box a={[BX - 40, -210, -128]} b={[BX + 330, -160, -20]} c={['#ffd15c', '#f2b233', '#c78a1c']} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={P([[BX + 20 + i * 52, -211, -100], [BX + 44 + i * 52, -211, -100], [BX + 44 + i * 52, -211, -50], [BX + 20 + i * 52, -211, -50]])} fill="#8a5c10" />)}
        {/* habuk */}
        {CHIP.map((c, i) => { const q = (t * c.k + c.p) % 1, x = O.x + 60 + Math.cos(c.a) * c.v * q * -1.2, y = 410 - Math.sin(c.a) * c.v * q * 0.9 + 700 * q * q, s = c.r * Math.min(1, q * 8) * Math.min(1, (1 - q) * 5); return y < 1000 && <path key={i} transform={`translate(${x} ${y}) rotate(${q * 720 + c.w * 360})`} d={`M${-s} ${s * 0.7}L0 ${-s}L${s} ${s * 0.6}Z`} fill={['#ffe3a6', '#f7c473', '#e0a04c', '#fff3cf'][c.c]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
