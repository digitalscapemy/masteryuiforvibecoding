import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dron dari atas: konvoi lori ternakan di jalan tanah merah berliku menembusi ladang sawit; kamera mengikut, pokok menggelongsor. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const LEN = 2160; // tile tegak
const rx = (y: number) => 700 + 170 * Math.sin((y / LEN) * TAU) + 60 * Math.sin((y / LEN) * TAU * 2 + 1);
const TREES = (() => { const r = mulberry32(8), o: {x: number; y: number; a: number; s: number; c: number}[] = []; for (let j = 0; j < 15; j++) for (let i = 0; i < 15; i++) { const y = j * 144 + 72 + (r() - 0.5) * 16, x = i * 144 + (j % 2) * 72 - 60 + (r() - 0.5) * 16; if (Math.abs(x - rx(y)) > 175) o.push({x, y, a: r() * 360, s: 0.9 + r() * 0.22, c: Math.floor(r() * 3)}); } return o; })();
const GR = (() => { const r = mulberry32(3); return Array.from({length: 260}, () => [r() * 1920, r() * LEN, 8 + r() * 26, r()]); })();
const FR = 'M0 -6C30 -20 74 -20 100 2C76 -2 64 12 52 4C40 14 28 4 0 6Z';
const Truck: React.FC<{t: number; c: string; d: string; i: number}> = ({t, c, d, i}) => (
  <g><path d="M-62 -196H62V190H-62Z" fill="#22100a" opacity={0.35} transform="translate(34 30)" /><rect x={-52} y={-190} width={104} height={96} rx={20} fill={c} /><path d="M-42 -140Q0 -158 42 -140L38 -112H-38Z" fill="#1c2b3a" /><path d="M-36 -138Q-10 -148 0 -148L-6 -114H-34Z" fill="#7fb4d6" /><rect x={-44} y={-186} width={20} height={9} rx={4} fill="#fff6c0" /><rect x={24} y={-186} width={20} height={9} rx={4} fill="#fff6c0" /><rect x={-68} y={-132} width={14} height={22} rx={5} fill={d} /><rect x={54} y={-132} width={14} height={22} rx={5} fill={d} />
    <rect x={-60} y={-86} width={120} height={272} rx={8} fill={d} /><rect x={-51} y={-77} width={102} height={254} fill="#d9b272" />{Array.from({length: 20}, (_, k) => <path key={k} d={`M${-46 + (k * 37) % 88} ${-70 + (k * 53) % 240}l14 6`} stroke="#b98a48" strokeWidth={4} />)}
    {[[-25, -28, 0], [25, -24, 1], [-25, 62, 2], [25, 66, 0], [-25, 140, 1], [25, 144, 2]].map(([x, y, q], k) => { const w = wave(t, 3, k * 0.17 + i * 0.3), col = [['#fbf3e2', '#cdbb9c'], ['#8a4a26', '#5f2f16'], ['#3f3634', '#241d1c']][(q + i) % 3]; return <g key={k} transform={`translate(${x} ${y})`}><ellipse rx={18} ry={32} fill={col[0]} /><ellipse cx={5} rx={8} ry={26} fill={col[1]} opacity={0.4} /><g transform={`translate(0 -30) rotate(${f1(w * 9)})`}><path d="M-20 -8Q-14 -1 -7 -3M20 -8Q14 -1 7 -3" stroke="#efe0c0" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-9 0Q-10 -20 0 -24Q10 -20 9 0Z" fill={col[0]} /><circle cy={-20} r={5} fill={col[1]} /></g></g>; })}
    {[-86, 0, 88, 178].map((y) => <path key={y} d={`M-56 ${y}H56`} stroke="#f4f0e6" strokeWidth={9} />)}<path d="M-56 -84V184M56 -84V184" stroke="#f4f0e6" strokeWidth={8} /></g>);
export const K089PlantationConvoy: React.FC = () => {
  const t = useT(), off = t * LEN;
  const road = (w: number) => { const l: string[] = [], r: string[] = []; for (let y = -40; y <= 1120; y += 40) { const x = rx(y - off), g = 10 * Math.sin(((y - off) / LEN) * TAU * 13) + 6 * Math.sin(((y - off) / LEN) * TAU * 23); l.push(`${f1(x - w + g)} ${y}`); r.unshift(`${f1(x + w + g * 0.7)} ${y}`); } return 'M' + l.join('L') + 'L' + r.join('L') + 'Z'; };
  const line = (o: number) => 'M' + Array.from({length: 30}, (_, i) => `${f1(rx(i * 40 - 40 - off) + o)} ${i * 40 - 40}`).join('L');
  const wrap = (y: number, m: number) => ((y + off + m) % LEN + LEN) % LEN - m;
  const TR = [{y: 250, c: '#ffb52e', d: '#c97a14'}, {y: 760, c: '#2f8fd9', d: '#1c5f9a'}, {y: 1270, c: '#e8553a', d: '#a83220'}, {y: -260, c: '#e8553a', d: '#a83220'}];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><g id="tr"><g opacity={0.4} fill="#0c2414" transform="translate(26 24)">{Array.from({length: 11}, (_, i) => <path key={i} d={FR} transform={`rotate(${(i * 360) / 11})`} />)}</g>{Array.from({length: 11}, (_, i) => <path key={i} d={FR} transform={`rotate(${(i * 360) / 11 + 8}) scale(.98)`} fill="#1f6a34" />)}{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40}) scale(.78)`}><path d={FR} fill="#3f9a48" /><path d="M6 0Q50 -10 92 0" stroke="#8fd06a" strokeWidth={4} fill="none" /></g>)}{Array.from({length: 7}, (_, i) => <path key={i} d={FR} transform={`rotate(${(i * 360) / 7 + 14}) scale(.46)`} fill="#7fc95a" />)}<circle r={11} fill="#d9742e" /><circle cx={-3} cy={-3} r={5} fill="#ffb060" /></g>
          <linearGradient id="fg" x1="0" x2="1"><stop offset=".55" stopColor="#0d2e1a" stopOpacity="0" /><stop offset="1" stopColor="#0d2e1a" stopOpacity=".5" /></linearGradient></defs>
        <rect width={W} height={H} fill="#5f8f3a" />
        {GR.map(([x, y0, r, q], i) => { const y = wrap(y0, 60); return y > H + 60 ? null : <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(r * 1.6)} ry={f1(r)} fill={q < 0.4 ? '#75a648' : q < 0.75 ? '#4a7a30' : '#a4683c'} opacity={0.6} />; })}
        <path d={road(132)} fill="#7a4a26" opacity={0.6} /><path d={road(112)} fill="#b9552e" /><path d={road(84)} fill="#cf6a3c" />{[-46, 46].map((o) => <path key={o} d={line(o)} stroke="#a4472a" strokeWidth={26} fill="none" opacity={0.6} />)}<path d={line(0)} stroke="#e08a56" strokeWidth={18} fill="none" opacity={0.7} strokeDasharray="60 40 20 60" strokeDashoffset={f1(-off)} />
        {GR.slice(0, 130).map(([x, y0, r], i) => { const y = wrap(y0, 60); return y > H + 60 ? null : <circle key={i} cx={f1(rx(y - off) + (x / 960 - 1) * 96)} cy={f1(y)} r={f1(r / 5)} fill={i % 2 ? '#8f3a1e' : '#f0a878'} opacity={0.7} />; })}
        {/* lori: debu di belakang */}
        {TR.map((k, i) => { const y = k.y + (i < 3 ? wave(t, 2, i * 0.3) * 14 : 0) + (i === 3 ? wave(t, 2, 0.6) * 14 : 0), q = y - off, x = rx(q), a = (Math.atan2(rx(q - 60) - rx(q + 60), 120) * 180) / Math.PI; return <g key={i}>{Array.from({length: 12}, (_, j) => { const u = (t * 8 + j / 12) % 1, yy = y + 170 + u * 230; return <circle key={j} cx={f1(rx(yy - off) + ((j * 37) % 90 - 45) * (0.6 + u))} cy={f1(yy)} r={f1(12 + u * 44)} fill="#f0b48c" opacity={(Math.sin(Math.PI * u) * 0.5).toFixed(3)} />; })}<g transform={`translate(${f1(x + wave(t, 14, i * 0.3) * 1.2)} ${f1(y)}) rotate(${f1(a)}) scale(.98)`}><Truck t={t} c={k.c} d={k.d} i={i % 3} /></g></g>; })}
        {TREES.map((k, i) => { const y = wrap(k.y, 140); return y > H + 140 ? null : <use key={i} href="#tr" transform={`translate(${f1(k.x)} ${f1(y)}) rotate(${f1(k.a + wave(t, 2, k.x / 900) * 2.5)}) scale(${k.s.toFixed(2)})`} />; })}
        {/* burung + bayang awan */}
        {[0, 1, 2, 3, 4].map((i) => { const f = 0.55 + 0.45 * wave(t, 10, i * 0.2), x = 1480 + i * 62 + wave(t, 1) * 90, y = 330 + Math.abs(i - 2) * 48 + wave(t, 1, 0.25) * 60; return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><path d={`M0 -14L5 12H-5ZM0 -4L${f1(38 * f)} 8L4 6ZM0 -4L${f1(-38 * f)} 8L-4 6Z`} fill="#0c2414" opacity={0.3} transform="translate(46 60)" /><path d={`M0 -14L5 12H-5ZM0 -4L${f1(38 * f)} 8L4 6ZM0 -4L${f1(-38 * f)} 8L-4 6Z`} fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /></g>; })}
        <rect width={W} height={H} fill="url(#fg)" />
      </svg>
    </AbsoluteFill>
  );
};
