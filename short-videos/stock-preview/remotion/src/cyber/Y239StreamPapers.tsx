import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache dari atas: helaian rekod hanyut mengikut anak sungai, mengelilingi batu dan daun teratai. */
const R = mulberry32(239);
const mid = (y: number) => 640 + 130 * Math.sin(y / 230 + 0.6) + 60 * Math.sin(y / 120 + 2);
const bank = (s: number, o: number) => Array.from({length: 57}, (_, i) => { const y = i * 20 - 20; return `${(mid(y) + s * (250 + o + 26 * Math.sin(y / 74 + s * 2) + 12 * Math.sin(y / 31))).toFixed(0)} ${y}`; });
const area = (o: number) => `M${bank(-1, o).join('L')}L${bank(1, o).reverse().join('L')}Z`;
const PAP = Array.from({length: 15}, (_, i) => ({p: i / 15, o: (R() - 0.5) * 330, r: R() * 360, v: R() > 0.5 ? 1 : -1, s: 0.8 + R() * 0.4, c: Math.floor(R() * 3), q: R()}));
const RK = [[570, 250, 74], [700, 330, 44], [770, 720, 86], [660, 800, 46], [520, 560, 50]];
const push = (x: number, y: number) => { let dx = 0; for (const [a, b, r] of RK) { const e = Math.exp(-(((y - b) / (r * 1.7)) ** 2)), d = x - a; dx += (d >= 0 ? 1 : -1) * e * Math.max(0, r + 78 - Math.abs(d)); } return dx; };
const FLOW = Array.from({length: 74}, () => ({o: (R() * 2 - 1) * 235, p: R(), l: 60 + R() * 120, w: 4 + R() * 7, k: 2 + Math.floor(R() * 2), c: R()}));
const LEAF = Array.from({length: 150}, () => { const s = R() > 0.36 ? 1 : -1, y = R() * 1120 - 20, d = 300 + R() * (s > 0 ? 960 : 420); return {x: mid(y) + s * d, y, s: 0.6 + R() * 0.9, r: R() * 360, c: Math.floor(R() * 4), p: R()}; }).filter((l) => l.x > -60 && l.x < 1980 && !(l.x > 1120 && R() > 0.4));
const LC = ['#3f8a4e', '#5aa85a', '#2f6f48', '#8cc06a'];
const STR = Array.from({length: 260}, () => ({x: R() * W, y: R() * H, l: 30 + R() * 90, a: R() * 50 - 25, c: R()}));

export const Y239StreamPapers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7db65e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#86bd62" />
        {STR.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l} ${s.a * 0.4}`} stroke={s.c > 0.6 ? '#a3d077' : s.c > 0.3 ? '#74ad55' : '#94c96c'} strokeWidth={15} opacity={0.5} strokeLinecap="round" />)}
        <path d={area(46)} fill="#4f7f43" opacity={0.6} transform="translate(8 12)" /><path d={area(40)} fill="#d9c27e" /><path d={area(20)} fill="#b99a5c" /><path d={area(0)} fill="#2c8fae" /><path d={area(-34)} fill="#3aa7c0" /><path d={area(-96)} fill="#53bccb" />
        {FLOW.map((f, i) => { const u = (f.p + t * f.k) % 1, y0 = -160 + u * 1400, pts = Array.from({length: 9}, (_, k) => { const y = y0 + (k / 8) * f.l, x = mid(y) + f.o; return `${(x + push(x, y) * 0.7).toFixed(0)} ${y.toFixed(0)}`; }); return <path key={i} d={`M${pts.join('L')}`} stroke={f.c > 0.5 ? '#c4f0ee' : '#1f7d9e'} strokeWidth={f.w} opacity={0.5} fill="none" strokeLinecap="round" />; })}
        {RK.map(([x, y, r], i) => <g key={i}>{[0, 0.5].map((p) => { const u = (t * 2 + p + i * 0.17) % 1; return <ellipse key={p} cx={x} cy={y + r * 0.2} rx={r * (1.05 + u * 0.55)} ry={r * (0.9 + u * 0.55)} fill="none" stroke="#e8fffb" strokeWidth={7 * (1 - u)} opacity={(1 - u) * 0.8} />; })}<ellipse cx={x + 8} cy={y + 12} rx={r} ry={r * 0.86} fill="#12516a" opacity={0.6} /><path d={`M${x - r} ${y + 6}Q${x - r * 0.9} ${y - r * 0.8} ${x} ${y - r * 0.86}Q${x + r * 0.95} ${y - r * 0.7} ${x + r} ${y + 4}Q${x + r * 0.7} ${y + r * 0.86} ${x - 4} ${y + r * 0.84}Q${x - r * 0.86} ${y + r * 0.7} ${x - r} ${y + 6}Z`} fill="#8b8f8e" /><path d={`M${x - r * 0.8} ${y - 4}Q${x - r * 0.6} ${y - r * 0.66} ${x + r * 0.05} ${y - r * 0.7}Q${x + r * 0.6} ${y - r * 0.6} ${x + r * 0.5} ${y - r * 0.2}Q${x - r * 0.1} ${y - r * 0.1} ${x - r * 0.8} ${y - 4}Z`} fill="#b9bdb8" /><path d={`M${x - r * 0.4} ${y + r * 0.4}q${r * 0.3} ${r * 0.16} ${r * 0.7} 0`} stroke="#5f6463" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
        {/* helaian */}
        {PAP.map((q, i) => { const u = (q.p + t) % 1, y = -150 + u * 1380, x0 = mid(y) + q.o * 0.92, x = x0 + push(x0, y) + 8 * wave(t, 3, q.q), a = q.r + 180 * q.v * u * 2 + 14 * wave(t, 2, q.q), s = q.s; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse rx={78} ry={92} fill="none" stroke="#e8fffb" strokeWidth={5} opacity={0.35 + 0.2 * wave(t, 3, q.q)} /><path d="M-50 -66H30L52 -44V66Q0 74 -50 66Z" fill="#0f5a74" opacity={0.5} transform="translate(10 13)" /><path d={`M-50 -66H30L52 -44V66Q0 ${72 + 6 * wave(t, 3, q.q)} -50 66Z`} fill="#fff9e8" /><path d="M30 -66V-44H52Z" fill="#d9ceb0" />{q.c === 0 ? <><circle cx={-16} cy={-26} r={18} fill="#e8824a" /><path d="M-34 12H34M-34 34H12" stroke="#8fa3a8" strokeWidth={7} strokeLinecap="round" /></> : <><path d="M-34 -40H10" stroke={q.c === 1 ? '#d9534a' : '#3f8a6e'} strokeWidth={11} strokeLinecap="round" /><path d="M-34 -14H34M-34 10H34M-34 34H8" stroke="#8fa3a8" strokeWidth={7} strokeLinecap="round" /></>}</g>); })}
        {/* teratai */}
        {[[470, 900, 1], [560, 960, 0.7], [835, 470, 0.8], [880, 540, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 5 * wave(t, 1, i * 0.2)} ${y + 5 * wave(t, 1, i * 0.3)}) scale(${s}) rotate(${i * 70 + 5 * wave(t, 1, i * 0.1)})`}><circle cx={7} cy={10} r={58} fill="#0f5a74" opacity={0.4} /><path d="M0 0L52 -26A58 58 0 1 0 56 18Z" fill="#4d9a55" /><path d="M0 0L-50 -10M0 0L-34 36M0 0L-20 -48M0 0L12 50" stroke="#7fc070" strokeWidth={5} />{i % 2 ? null : <g transform="translate(-14 -6)">{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy={-15} rx={9} ry={17} transform={`rotate(${a})`} fill="#ffb9cf" />)}<circle r={8} fill="#ffd34d" /></g>}</g>)}
        {LEAF.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r + 6 * wave(t, 2, l.p)}) scale(${l.s})`}><path d="M0 0C-26 -22 -26 -58 0 -84C26 -58 26 -22 0 0Z" fill="#2c5a34" opacity={0.3} transform="translate(8 9)" /><path d="M0 0C-26 -22 -26 -58 0 -84C26 -58 26 -22 0 0Z" fill={LC[l.c]} /><path d="M0 -4V-72" stroke="#cfe89c" strokeWidth={4} opacity={0.6} /><path d="M0 0C-30 -6 -58 -24 -64 -52C-36 -54 -8 -34 0 0Z" fill={LC[(l.c + 1) % 4]} /></g>)}
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
