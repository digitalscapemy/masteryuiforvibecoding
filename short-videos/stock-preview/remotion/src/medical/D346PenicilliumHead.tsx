import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botani vintaj: berus Penicillium; rantai konidia tumbuh dari fialid dan spora hujung terlepas melayang. */
const r = mulberry32(346), INK = '#2f4a45';
const FIB = Array.from({length: 300}, () => [r() * W, r() * H, (r() - 0.5) * 26, (r() - 0.5) * 12]);
const FOX = Array.from({length: 26}, () => [r() * W, r() * H, 8 + r() * 40]);
// struktur cabang: metula -> fialid
const ME = [-52, -26, 0, 27, 54].map((a, i) => ({a, l: 150 - Math.abs(a) * 0.4, i}));
const PH = ME.flatMap((m) => [-30, -10, 10, 30].map((b, k) => ({m, a: m.a * 0.55 + b * 0.62, n: 7 + ((m.i * 3 + k * 5) % 4), p: ((m.i * 4 + k) * 0.27) % 1})));
const rad = (a: number) => ((a - 90) * Math.PI) / 180;

export const D346PenicilliumHead: React.FC = () => {
  const t = useT(), sw = 2.2 * wave(t, 1), BX = 690, BY = 1090, ST = 440;
  const spore = (x: number, y: number, s: number, k: number) => <g key={k}><circle cx={x} cy={y} r={s} fill="#5f9c94" stroke={INK} strokeWidth={3} /><path d={`M${x + s * 0.2} ${y + s * 0.75}A${s * 0.8} ${s * 0.8} 0 0 0 ${x + s * 0.78} ${y}`} stroke={INK} strokeWidth={2.4} fill="none" opacity={0.7} /><circle cx={x - s * 0.34} cy={y - s * 0.36} r={s * 0.27} fill="#d9efe2" /></g>;
  const head = (k: number) => PH.map((f, j) => {
    const m = f.m, bx = Math.cos(rad(m.a)) * m.l, by = Math.sin(rad(m.a)) * m.l, a = rad(f.a + 3 * wave(t, 1, f.p)), px = bx + Math.cos(a) * 104, py = by + Math.sin(a) * 104, g = (t * 2 + f.p) % 1, S = 17;
    const el = []; for (let i = 0; i <= f.n; i++) { const d = (i + g) * S * 1.8, an = a + 0.05 * (i + g) * Math.sin(TAU * (t + f.p)), last = i === f.n, x = px + Math.cos(an) * (d + (last ? 60 * g : 0)) + (last ? 130 * g * g : 0), y = py + Math.sin(an) * (d + (last ? 40 * g : 0)); el.push(<g key={i} opacity={last ? 1 - g : 1}>{spore(x, y, S * (i === 0 ? g : 1), i)}</g>); }
    return <g key={`${k}${j}`}>{el.reverse()}<path d={`M${bx} ${by}Q${bx + Math.cos(a - 0.35) * 56} ${by + Math.sin(a - 0.35) * 56} ${px} ${py}Q${bx + Math.cos(a + 0.35) * 56} ${by + Math.sin(a + 0.35) * 56} ${bx} ${by}Z`} fill="#cfe0b8" stroke={INK} strokeWidth={4} /><path d={`M${bx + Math.cos(a) * 14} ${by + Math.sin(a) * 14}L${bx + Math.cos(a) * 70} ${by + Math.sin(a) * 70}`} stroke={INK} strokeWidth={2} opacity={0.5} /></g>;
  });
  const metu = ME.map((m) => { const c = rad(m.a), x = Math.cos(c) * m.l, y = Math.sin(c) * m.l, nx = -Math.sin(c), ny = Math.cos(c); return <g key={m.i}><path d={`M${nx * 15} ${ny * 15}L${x + nx * 21} ${y + ny * 21}Q${x + Math.cos(c) * 16} ${y + Math.sin(c) * 16} ${x - nx * 21} ${y - ny * 21}L${-nx * 15} ${-ny * 15}Z`} fill="#b7d0a0" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />{[4, 9, 13].map((o) => <path key={o} d={`M${x * 0.2 - nx * o} ${y * 0.2 - ny * o}L${x * 0.88 - nx * o * 1.2} ${y * 0.88 - ny * o * 1.2}`} stroke={INK} strokeWidth={1.8} opacity={0.5} />)}</g>; });
  const Fung: React.FC<{k: number}> = ({k}) => (<g><path d={`M-24 0C-20 -150 -28 -300 -19 -${ST}H19C28 -300 20 -150 26 0Z`} fill="#cfe0b8" stroke={INK} strokeWidth={5} />{[-150, -300].map((y) => <path key={y} d={`M-22 ${y}Q0 ${y + 10} 22 ${y}`} stroke={INK} strokeWidth={5} fill="none" />)}{[6, 11, 16].map((x) => <path key={x} d={`M${x} -20C${x + 3} -150 ${x} -300 ${x - 2} -${ST - 20}`} stroke={INK} strokeWidth={2} opacity={0.5} fill="none" />)}{[0, 1, 2, 3].map((i) => { const q = (t * 2 + i / 4) % 1; return <circle key={i} cx={-6} cy={-q * ST} r={6 * Math.sin(Math.PI * q)} fill="#5f9c94" />; })}<g transform={`translate(0 -${ST})`}>{head(k)}{metu}<circle r={20} fill="#b7d0a0" stroke={INK} strokeWidth={4.5} /></g></g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round">
      <defs><radialGradient id="p" cx="0.5" cy="0.45" r="0.85"><stop offset="0" stopColor="#faf2dc" /><stop offset="1" stopColor="#e0cc9e" /></radialGradient><radialGradient id="fx"><stop offset="0" stopColor="#b98a4a" stopOpacity="0.28" /><stop offset="1" stopColor="#b98a4a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p)" />{FOX.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill="url(#fx)" />)}
      <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={INK} strokeWidth={4} opacity={0.55} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="none" stroke={INK} strokeWidth={1.6} opacity={0.55} />
      <g transform={`translate(310 1100) rotate(${-9 + sw * 1.3}) scale(0.5)`} opacity={0.55}><Fung k={1} /></g><g transform={`translate(1070 1110) rotate(${8 + sw * 1.2}) scale(0.42)`} opacity={0.45}><Fung k={2} /></g>
      <g transform={`translate(${BX} ${BY}) rotate(${sw})`}><Fung k={0} /></g>
      {/* hifa dasar */}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${120 + i * 40} ${1010 + (i % 3) * 20}C${360 + i * 40} ${960 + (i % 4) * 24} ${700 + i * 40} ${1060 - (i % 3) * 22} ${1240 + i * 12} ${1000 + (i % 4) * 14}`} stroke={i % 2 ? INK : '#7fae9a'} strokeWidth={i % 2 ? 3 : 11} fill="none" opacity={0.6} />)}
      {/* keratan kecil: satu spora dibesarkan */}
      <g transform="translate(1660 850)"><circle r={106} fill="#faf2dc" stroke={INK} strokeWidth={4} /><g transform={`rotate(${t * 60})`}><circle r={72} fill="#7fb8ac" stroke={INK} strokeWidth={5} />{Array.from({length: 18}, (_, i) => <path key={i} d="M0 -72V-86" transform={`rotate(${i * 20})`} stroke={INK} strokeWidth={5} />)}<circle r={52} fill="#cfe0b8" stroke={INK} strokeWidth={3} /></g><circle cx={8} cy={6} r={20 + 2 * wave(t, 2)} fill="#5f9c94" stroke={INK} strokeWidth={4} /></g>
      {FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#a8834a' : '#fff'} strokeWidth={1.2} opacity={0.2} />)}
    </svg>
  );
};
