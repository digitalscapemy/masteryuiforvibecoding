import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas penyuap graviti: pelet menggelongsor turun corong ke palung, dua itik putih memagut bergilir. */
const CX = 720;
/** Separuh lebar dalam tangki pada y. */
const hw = (y: number) => { const s = (u: number) => u * u * (3 - 2 * u); return y < 520 ? 250 : y < 730 ? 250 - 176 * s((y - 520) / 210) : 74; };
const r = mulberry32(80);
const DY = 21, ROWS = 36, COLS = 23;
type Pel = {i: number; j: number; a: number; c: string; dx: number; s: number};
const BASE: Pel[][] = Array.from({length: 12}, (_, j) => Array.from({length: COLS}, (_, i) => ({i, j, a: r() * 180, c: ['#e2a94a', '#c98a32', '#f2c671', '#b67528', '#d99a3e'][Math.floor(r() * 5)], dx: (r() - 0.5) * 7, s: 0.9 + r() * 0.25})));
const PEL: Pel[] = Array.from({length: ROWS}, (_, j) => BASE[j % 12].map((p) => ({...p, j}))).flat();
const PILE = Array.from({length: 330}, () => { const u = r() * 2 - 1, top = 60 * Math.exp(-((u / 0.42) ** 2)) + 14; return {x: u * 300, y: -r() * top, a: r() * 180, c: ['#e2a94a', '#c98a32', '#f2c671', '#b67528'][Math.floor(r() * 4)]}; }).sort((a, b) => a.y - b.y).reverse();
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const Pellet: React.FC<{x: number; y: number; a: number; c: string; s?: number}> = ({x, y, a, c, s = 1}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a}) scale(${s})`}><rect x={-12} y={-7} width={24} height={14} rx={5} fill={c} stroke="#7a4a14" strokeWidth={2} /><rect x={-8} y={-5} width={13} height={3.4} rx={1.7} fill="#fff" opacity={0.45} /></g>;

const Duck: React.FC<{t: number; ph: number}> = ({t, ph}) => {
  const c = (t * 5 + ph) % 1, u = c < 0.5 ? Math.sin(Math.PI * Math.min(1, c * 2)) : 0, d = Math.pow(u, 0.7), nib = u > 0.5 ? Math.sin(TAU * c * 9) * 4 : 0;
  const hx = 170 + d * 118, hy = -330 + d * 262 + nib, an = d * 52;
  return (
    <g>
      {[-60, 6].map((x) => <path key={x} d={`M${x} 150V226M${x} 226L${x + 46} 234L${x - 18} 236Z`} stroke="#f08a2c" strokeWidth={15} fill="#f08a2c" strokeLinejoin="round" strokeLinecap="round" />)}
      <g transform={`rotate(${wave(t, 5, ph + 0.1) * 12} -240 20)`}><path d="M-210 -10C-270 -30 -300 -70 -310 -96C-268 -92 -210 -72 -176 -44Z" fill="#fff" stroke="#b9c9cf" strokeWidth={3} /></g>
      <path d={`M40 -60C110 -90 ${hx - 100} ${hy + 60} ${hx - 34} ${hy + 6}L${hx + 24} ${hy + 40}C${hx - 10} ${hy + 120} 180 20 130 90Z`} fill="#fff" stroke="#b9c9cf" strokeWidth={3} />
      <path d={sp([[-240, -10], [-160, -76], [-20, -96], [90, -70], [150, 10], [120, 100], [0, 156], [-130, 146], [-220, 80]])} fill="#fff" stroke="#b9c9cf" strokeWidth={3} /><path d={sp([[-210, 70], [-60, 110], [80, 90], [140, 40], [110, 110], [0, 156], [-130, 146]])} fill="#d5e2e7" />
      <path d={sp([[-250, -20], [-120, -60], [20, -50], [60, 6], [0, 56], [-120, 40], [-200, 14]])} fill="#f7fbfc" stroke="#b9c9cf" strokeWidth={4} /><path d="M-190 6Q-100 30 -20 28M-160 -14Q-80 6 10 4" stroke="#b9c9cf" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${an})`}><path d={`M40 -14C78 -16 108 -4 124 4C108 14 74 14 40 10Z`} fill="#f7a03a" stroke="#c96a1c" strokeWidth={3} /><path d={`M40 8C72 10 98 14 112 ${14 + u * 8}C92 ${24 + u * 8} 60 22 40 18Z`} fill="#e0801f" /><circle r={48} fill="#fff" stroke="#b9c9cf" strokeWidth={3} /><circle cx={16} cy={-12} r={7.5} fill="#1d2b33" /><circle cx={18} cy={-14} r={2.4} fill="#fff" /></g>
    </g>
  );
};

export const F080GravityFeeder: React.FC = () => {
  const t = useT(), N = 12, sh = t * N * DY, H0 = 250;
  const wall = (o: number) => { let a = '', b = ''; for (let y = H0 - 90; y <= 800; y += 10) { a += `${a ? 'L' : 'M'}${CX - hw(y) - o} ${y}`; b = `L${CX + hw(y) + o} ${y}` + b; } return a + b + 'Z'; };
  return (
    <AbsoluteFill style={{background: '#dfe9ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef4f5" /><stop offset="1" stopColor="#bfd0d7" /></linearGradient>
          <pattern id="gr" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" stroke="#93aeb9" strokeWidth={1.6} fill="none" opacity={0.4} /><circle r={2.4} fill="#93aeb9" opacity={0.5} /></pattern>
          <linearGradient id="tk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5e8291" /><stop offset="0.18" stopColor="#b8d0d9" /><stop offset="0.5" stopColor="#7f9fad" /><stop offset="1" stopColor="#3b5966" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#24383f" /><stop offset="0.5" stopColor="#4b6671" /><stop offset="1" stopColor="#1b2b31" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b2b31" stopOpacity="0.5" /><stop offset="0.3" stopColor="#1b2b31" stopOpacity="0" /><stop offset="0.7" stopColor="#1b2b31" stopOpacity="0" /><stop offset="1" stopColor="#1b2b31" stopOpacity="0.55" /></linearGradient>
          <clipPath id="tc"><path d={wall(0)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#gr)" />
        <rect y={930} width={W} height={150} fill="#8aa5b0" /><rect y={930} width={W} height={8} fill="#5e8291" />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 64 - 20} 1080l50 -142`} stroke="#6f8e9b" strokeWidth={5} opacity={0.6} />)}
        <ellipse cx={CX} cy={946} rx={640} ry={26} fill="#3b5966" opacity={0.35} />
        {/* kaki rangka */}
        {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 262} 470L${CX + s * 336} 936`} stroke="#3b5966" strokeWidth={22} strokeLinecap="round" /><path d={`M${CX + s * 258} 470L${CX + s * 332} 936`} stroke="#b8d0d9" strokeWidth={5} strokeLinecap="round" /></g>)}
        {/* itik di belakang palung? di sisi */}
        <g transform="translate(112 690)"><Duck t={t} ph={0} /></g><g transform="translate(1328 690) scale(-1 1)"><Duck t={t} ph={0.5} /></g>
        {/* tangki: dinding terpotong */}
        <path d={wall(24)} fill="url(#tk)" stroke="#2c444e" strokeWidth={5} /><path d={wall(0)} fill="url(#in)" stroke="#2c444e" strokeWidth={4} />
        <g clipPath="url(#tc)">
          {PEL.map((p, k) => { const y = H0 + 30 + ((p.j * DY + sh) % (ROWS * DY)), w = hw(y), n = Math.max(3, Math.round((w * 2) / 22)), u = (p.i + (p.j % 2) * 0.5) / COLS * 2 - 1; const keep = w > 200 || (p.i * 7 + (p.j % 12) * 3) % COLS < n * (COLS / 23) * 1.7; const rise = (1 - u * u) * 16 * Math.min(1, w / 250) - 12; return keep && y < 812 ? <Pellet key={k} x={CX + u * (w - 6) + p.dx * (w / 250)} y={y + rise * 0.6} a={p.a + (y > 540 ? (y - 540) * 0.4 : 0)} c={p.c} s={p.s} /> : null; })}
          <path d={`M${CX - 270} ${H0 - 100}H${CX + 270}V${H0 + 40}Q${CX} ${H0 + 4} ${CX - 270} ${H0 + 40}Z`} fill="#33505c" opacity={0.96} />
          <path d={wall(0)} fill="url(#sd)" />
        </g>
        {/* tudung */}
        <path d={`M${CX - 310} ${H0 - 88}H${CX + 310}L${CX + 190} ${H0 - 168}H${CX - 190}Z`} fill="#f2b632" stroke="#8d5f0e" strokeWidth={5} strokeLinejoin="round" /><path d={`M${CX - 290} ${H0 - 98}H${CX + 270}`} stroke="#ffe08a" strokeWidth={9} strokeLinecap="round" /><rect x={CX - 46} y={H0 - 196} width={92} height={30} rx={12} fill="#f2b632" stroke="#8d5f0e" strokeWidth={5} />
        {/* pengacau berputar */}
        <g transform={`translate(${CX} 690)`}>{[0, 1, 2].map((k) => { const a = TAU * (t * 5 + k / 3); return <path key={k} d={`M0 0L${Math.cos(a) * 58} ${Math.sin(a) * 19}`} stroke="#e4572e" strokeWidth={13} strokeLinecap="round" />; })}<circle r={14} fill="#e4572e" stroke="#7a2510" strokeWidth={4} /></g>
        {/* palung */}
        <path d={`M${CX - 380} 800C${CX - 370} 900 ${CX - 320} 918 ${CX - 250} 918H${CX + 250}C${CX + 320} 918 ${CX + 370} 900 ${CX + 380} 800H${CX + 346}C${CX + 336} 868 ${CX + 300} 884 ${CX + 250} 884H${CX - 250}C${CX - 300} 884 ${CX - 336} 868 ${CX - 346} 800Z`} fill="#f2b632" stroke="#8d5f0e" strokeWidth={5} />
        {PILE.map((p, i) => <Pellet key={i} x={CX + p.x + wave(t, 5, i * 0.37) * (Math.abs(p.x) > 200 ? 3 : 0.8)} y={876 + p.y} a={p.a} c={p.c} />)}
        {Array.from({length: 12}, (_, i) => { const p = (t * 10 + i / 12) % 1, s = i % 2 ? 1 : -1; return <Pellet key={i} x={CX + s * (30 + p * (150 + (i % 3) * 40))} y={806 + p * 56 + Math.abs(Math.sin(p * 9)) * -12} a={p * 360 + i * 30} c="#f2c671" s={Math.min(1, (1 - p) * 5) * Math.min(1, p * 5)} />; })}
        {/* anak panah aliran tanpa teks, garis penunjuk */}
        {[330, 430].map((y, i) => <g key={y} opacity={0.9} transform={`translate(0 ${((t * 5 + i / 2) % 1) * 90 - 20})`}><path d={`M${CX - 30} ${y}L${CX} ${y + 26}L${CX + 30} ${y}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(((t * 5 + i / 2) % 1) * Math.PI)} /></g>)}
        {[[CX + 276, 330, 1230, 250]].slice(0, 1).map(([x, y, a, b], i) => <g key={i}><path d={`M${x} ${y}L${a} ${b}H${a + 130}`} stroke="#3b5966" strokeWidth={4} fill="none" strokeDasharray="2 10" strokeLinecap="round" strokeDashoffset={-t * 120} /><circle cx={x} cy={y} r={9 + 3 * wave(t, 3, i * 0.3)} fill="#e4572e" stroke="#fff" strokeWidth={4} /><circle cx={a + 130} cy={b} r={7} fill="#3b5966" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
