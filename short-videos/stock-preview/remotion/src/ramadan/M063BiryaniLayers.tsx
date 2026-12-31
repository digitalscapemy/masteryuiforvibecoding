import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas periuk biryani: lapisan terangkat dan bercantum semula. */
const CX = 1300, HW = 316;
const rr = (seed: number, n: number, h: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => ({x: (r() - 0.5) * 2 * (HW - 20), y: (r() - 0.5) * (h - 14), a: r() * 180, k: r(), s: 0.7 + r() * 0.6})); };
const RICE1 = rr(1, 190, 84), RICE2 = rr(2, 190, 84), RICE3 = rr(3, 170, 74), HERB = rr(4, 60, 40), ON = rr(5, 44, 44), MEAT = rr(6, 5, 10), SPICE = rr(7, 12, 60);
const slab = (h: number, w: number, t: number, ph: number) => { let a = '', b = ''; for (let i = 0; i <= 24; i++) { const x = -HW + (i / 24) * HW * 2, y = Math.sin(i * 0.9 + w) * 7 + wave(t, 2, i / 24 + ph) * 3; a += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(-h / 2 + y).toFixed(1)}`; b = `L${x.toFixed(1)} ${(h / 2 + y).toFixed(1)}` + b; } return a + b + 'Z'; };
const Rice: React.FC<{g: typeof RICE1; c: string[]}> = ({g, c}) => <>{g.map((q, i) => <rect key={i} x={-15} y={-3.6} width={30 * q.s} height={7.2} rx={3.6} transform={`translate(${q.x} ${q.y}) rotate(${q.a * 0.5 - 45})`} fill={c[Math.floor(q.k * c.length)]} />)}</>;

export const M063BiryaniLayers: React.FC = () => {
  const t = useT(), op = Math.pow(0.5 - 0.5 * Math.cos(TAU * (t + 0.18)), 1.3);
  const L: {h: number; f: string; e: React.ReactNode}[] = [
    {h: 84, f: '#fff0cf', e: <Rice g={RICE1} c={['#ffffff', '#fbe3ab', '#fff7e4', '#e9c987']} />},
    {h: 66, f: '#8c3416', e: <>{MEAT.map((m, i) => <g key={i} transform={`translate(${-250 + i * 125} ${m.y * 0.4}) rotate(${m.a / 6 - 15})`}><path d="M-54 6C-60 -30 -14 -36 10 -30C48 -30 62 -6 50 14C30 34 -44 36 -54 6Z" fill="#b5522a" /><path d="M-38 -4C-34 -20 0 -24 20 -18" stroke="#f0965a" strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={34} cy={10} r={9} fill="#f6dfc0" /></g>)}</>},
    {h: 84, f: '#f7b32b', e: <Rice g={RICE2} c={['#ffd45e', '#ff9f1c', '#fff0b0', '#f9c23a', '#e8850c']} />},
    {h: 44, f: '#2f7a3c', e: <>{HERB.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y * 0.6}) rotate(${q.a * 2}) scale(${q.s})`} d="M0 -20C16 -12 14 10 0 20C-14 10 -16 -12 0 -20Z" fill={['#5fae4a', '#3f9142', '#8cc95a', '#22622f'][Math.floor(q.k * 4)]} />)}</>},
    {h: 46, f: '#5c1f2c', e: <>{ON.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y * 0.6}) rotate(${q.a})`} d="M-26 0Q0 -22 26 0" stroke={['#d9803a', '#a8452a', '#f0a95a'][Math.floor(q.k * 3)]} strokeWidth={8} strokeLinecap="round" fill="none" />)}</>},
    {h: 74, f: '#fff3da', e: <><Rice g={RICE3} c={['#ffffff', '#ffd45e', '#fff7e4', '#ff9f1c']} />{SPICE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y * 0.8}) rotate(${q.a})`}>{q.k > 0.5 ? [0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-11} rx={5} ry={11} fill="#6b3216" />) : <path d="M0 -17C10 -8 10 8 0 17C-10 8 -10 -8 0 -17Z" fill="#6fae4c" />}</g>)}</>},
  ];
  let y = 886; const pos = L.map((l, i) => { const c = y - l.h / 2; y -= l.h; return c - op * (12 + i * 62); });
  return (
    <AbsoluteFill style={{background: '#0d3b34'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><radialGradient id="g" cx="0.68" cy="0.5" r="0.62"><stop offset="0" stopColor="#2c8570" /><stop offset="0.6" stopColor="#14564a" /><stop offset="1" stopColor="#0a3029" /></radialGradient>
          <linearGradient id="cop" x1="0" x2="1"><stop offset="0" stopColor="#f0a868" /><stop offset="0.5" stopColor="#c56a34" /><stop offset="1" stopColor="#8a3d1a" /></linearGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#g)" />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={CX} cy={560} r={300 + i * 110} fill="none" stroke="#f7b32b" strokeWidth={2} opacity={0.14 - i * 0.016} strokeDasharray="3 17" transform={`rotate(${(i % 2 ? 1 : -1) * t * 360 / 12} ${CX} 560)`} />)}
        <rect y={980} width={W} height={100} fill="#08251f" /><rect y={980} width={W} height={5} fill="#f7b32b" opacity={0.6} />
        {/* api & kaki */}
        {[-250, -150, -50, 50, 150, 250].map((x, i) => { const h = 56 + wave(t, 5, i * 0.27) * 12; return <g key={i} transform={`translate(${CX + x} 984)`}><path d={`M-26 0C-32 ${-h * 0.5} ${-6 + wave(t, 4, i * 0.3) * 6} ${-h * 0.6} 0 ${-h}C${8 + wave(t, 4, i * 0.3) * 6} ${-h * 0.6} 32 ${-h * 0.5} 26 0Z`} fill="#ff8a1f" /><path d={`M-13 0C-16 ${-h * 0.3} -2 ${-h * 0.4} 0 ${-h * 0.62}C4 ${-h * 0.4} 16 ${-h * 0.3} 13 0Z`} fill="#ffe27a" /></g>; })}
        {/* dinding belakang periuk */}
        <path d={`M${CX - 340} 520H${CX + 340}V820Q${CX + 340} 910 ${CX + 250} 910H${CX - 250}Q${CX - 340} 910 ${CX - 340} 820Z`} fill="#4a1f10" /><ellipse cx={CX} cy={520} rx={340} ry={32} fill="#6b2f18" />
        {/* wap */}
        {Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1; return <ellipse key={i} cx={CX + ((i * 137) % 500) - 250 + Math.sin(p * 6 + i) * 34} cy={420 - p * 400} rx={60 + p * 70} ry={80 + p * 60} fill="url(#st)" opacity={Math.sin(p * Math.PI) * (0.4 + op * 0.6)} />; })}
        {L.map((l, i) => <g key={i} transform={`translate(${CX} ${pos[i]}) rotate(${op * (i % 2 ? 1.6 : -1.6)})`}><path d={slab(l.h, i, t * 0, 0)} transform="translate(0 10)" fill="#1d0a05" opacity={0.45} /><path d={slab(l.h, i, t, 0)} fill={l.f} />{l.e}</g>)}
        {/* dinding hadapan dipotong */}
        <path d={`M${CX - 372} 506H${CX - 330}V812Q${CX - 330} 892 ${CX - 246} 892H${CX + 246}Q${CX + 330} 892 ${CX + 330} 812V506H${CX + 372}V820Q${CX + 372} 934 ${CX + 256} 934H${CX - 256}Q${CX - 372} 934 ${CX - 372} 820Z`} fill="url(#cop)" />
        <path d={`M${CX - 330} 506V812Q${CX - 330} 892 ${CX - 246} 892H${CX + 246}Q${CX + 330} 892 ${CX + 330} 812V506`} stroke="#ffd9a8" strokeWidth={5} fill="none" />
        {[-1, 1].map((s) => <g key={s}><rect x={CX + s * 351 - 38} y={490} width={76} height={24} rx={12} fill="#f0b47a" /><path d={`M${CX + s * 372} 590C${CX + s * 450} 580 ${CX + s * 450} 690 ${CX + s * 372} 680`} stroke="#d98648" strokeWidth={22} fill="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
