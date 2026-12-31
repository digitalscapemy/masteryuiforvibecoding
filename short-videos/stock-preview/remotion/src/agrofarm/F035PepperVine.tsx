import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Plat botani lama: tiang lada hitam, tangkai buah masak bergilir hijau-merah-hitam, butir gugur ke bakul rotan. */
const PX = 640, INK = '#3b2a1c';
const VINE = (y: number): [number, number, number] => { const a = (y / 210) * TAU; return [PX + 50 * Math.sin(a), y, Math.cos(a)]; };
const seg = (front: boolean) => { let d = '', on = false; for (let y = 60; y <= 930; y += 6) { const [x, , z] = VINE(y), f = z > -0.12; if (f === front) { d += `${on ? 'L' : 'M'}${x.toFixed(1)} ${y}`; on = true; } else on = false; } return d; };
const LEAVES = (() => { const r = mulberry32(35), o: {x: number; y: number; d: number; s: number; a: number; c: number; p: number}[] = []; for (let i = 0; i < 26; i++) { const y = 90 + i * 32, d = i % 2 ? 1 : -1; o.push({x: VINE(y)[0], y, d, s: 0.72 + r() * 0.4, a: 20 + r() * 58, c: Math.floor(r() * 3), p: r()}); } return o; })();
const SPIKE = (() => { const r = mulberry32(36); return Array.from({length: 10}, (_, i) => ({y: 140 + i * 62, d: i % 2 ? 1 : -1, l: 9 + Math.floor(r() * 5), p: i / 11, o: 58 + r() * 90})); })();
const PAPER = (() => { const r = mulberry32(37); return Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 20 + r() * 130, o: 0.02 + r() * 0.05})); })();
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`;
const ripe = (u: number) => u < 0.4 ? mix([120, 150, 62], [120, 150, 62], 0) : u < 0.6 ? mix([120, 150, 62], [196, 62, 34], (u - 0.4) / 0.2) : u < 0.78 ? mix([196, 62, 34], [48, 34, 30], (u - 0.6) / 0.18) : u < 0.94 ? 'rgb(48,34,30)' : mix([48, 34, 30], [120, 150, 62], (u - 0.94) / 0.06);
const Berry: React.FC<{x: number; y: number; r: number; u: number}> = ({x, y, r, u}) => <g><circle cx={x} cy={y} r={r} fill={ripe(u)} stroke={INK} strokeWidth={2} /><path d={`M${x + r * 0.1} ${y + r * 0.75}A${r * 0.8} ${r * 0.8} 0 0 0 ${x + r * 0.76} ${y - r * 0.1}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} /><circle cx={x - r * 0.34} cy={y - r * 0.36} r={r * 0.24} fill="#fff" opacity={0.75} /></g>;
const LeafS: React.FC<{c: number; f?: boolean}> = ({c}) => { const g = [['#6f8c4a', '#4f6d38'], ['#86a05a', '#5f7c40'], ['#5c7a48', '#405c34']][c]; return <g><path d="M0 0C-52 -10 -74 -60 -52 -104C-38 -134 -12 -150 0 -182C12 -150 38 -134 52 -104C74 -60 52 -10 0 0Z" fill={g[0]} stroke={INK} strokeWidth={3} /><path d="M0 0C52 -10 74 -60 52 -104C38 -134 12 -150 0 -182Z" fill={g[1]} opacity={0.75} /><path d="M0 0V-172M0 -8C-30 -30 -42 -70 -36 -112M0 -8C30 -30 42 -70 36 -112M0 -30C-16 -56 -20 -96 -12 -140M0 -30C16 -56 20 -96 12 -140" stroke="#dfe3b4" strokeWidth={2.600} fill="none" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${20 + i * 3} ${-30 - i * 12}l${16 - i * 0.6} -10`} stroke={INK} strokeWidth={1.500} opacity={0.5} />)}</g>; };

export const F035PepperVine: React.FC = () => {
  const t = useT();
  const drops = SPIKE.filter((s) => s.y > 330).flatMap((s, i) => [0, 1, 2].map((q) => ({s, i, q})));
  return (
    <AbsoluteFill style={{background: '#efe0bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f35p" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f8eed3" /><stop offset="0.65" stopColor="#eedfb9" /><stop offset="1" stopColor="#c9a56c" /></radialGradient>
          <linearGradient id="f35b"><stop offset="0" stopColor="#6b4c30" /><stop offset="0.35" stopColor="#b28a5c" /><stop offset="1" stopColor="#5a3e26" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#f35p)" />{PAPER.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill="#9a6d35" opacity={p.o} />)}
        <path d={`M44 44H${W - 44}V${H - 44}H44Z`} fill="none" stroke={INK} strokeWidth={5} opacity={0.7} /><path d={`M58 58H${W - 58}V${H - 58}H58Z`} fill="none" stroke={INK} strokeWidth={2} opacity={0.6} />
        {/* tanah + bayang garis */}
        {Array.from({length: 22}, (_, i) => <path key={i} d={`M${300 + ((i * 67) % 160)} ${936 + i * 4.500}h${560 - ((i * 41) % 220)}`} stroke={INK} strokeWidth={2} opacity={0.4} />)}
        {/* sulur belakang */}
        <path d={seg(false)} stroke={INK} strokeWidth={19} fill="none" /><path d={seg(false)} stroke="#5f7040" strokeWidth={13} fill="none" />
        {/* tiang */}
        <path d={`M${PX - 34} 960L${PX - 28} 74Q${PX} 56 ${PX + 28} 74L${PX + 34} 960Z`} fill="url(#f35b)" stroke={INK} strokeWidth={3.500} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${PX - 24 + ((i * 17) % 46)} ${90 + i * 21}q4 16 -1 34`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} />)}
        <path d={seg(true)} stroke={INK} strokeWidth={21} fill="none" strokeLinecap="round" /><path d={seg(true)} stroke="#7b8f50" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={seg(true)} stroke="#b7c583" strokeWidth={4} fill="none" transform="translate(-3 0)" />
        {Array.from({length: 13}, (_, i) => { const y = 82 + i * 66, [x, , z] = VINE(y); return z > -0.1 ? <g key={i}><circle cx={x} cy={y} r={12} fill="#8fa05c" stroke={INK} strokeWidth={2.500} />{[-1, 1].map((d) => <path key={d} d={`M${x} ${y}q${d * 10} 8 ${d * 24} 4`} stroke={INK} strokeWidth={2.500} fill="none" />)}</g> : null; })}
        {/* daun + tangkai buah */}
        {LEAVES.map((l, i) => { const sw = 3.500 * wave(t, 2, l.p); return <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.d * (l.a + 36) + sw})`}><path d="M0 0Q6 -20 0 -42" stroke={INK} strokeWidth={6} fill="none" /><g transform={`translate(0 -38) scale(${l.s})`}><LeafS c={l.c} /></g></g>; })}
        {SPIKE.map((s, i) => { const [x] = VINE(s.y), ax = x + s.d * s.o, u0 = (t + s.p) % 1, sw = 5 * wave(t, 2, s.p); return <g key={i}><path d={`M${x} ${s.y}C${x + s.d * s.o * 0.5} ${s.y - 26} ${ax} ${s.y - 20} ${ax} ${s.y + 12}`} stroke={INK} strokeWidth={6.500} fill="none" /><path d={`M${x} ${s.y}C${x + s.d * s.o * 0.5} ${s.y - 26} ${ax} ${s.y - 20} ${ax} ${s.y + 12}`} stroke="#9fae68" strokeWidth={3} fill="none" /><g transform={`translate(${ax} ${s.y + 10}) rotate(${sw})`}><path d={`M0 0Q4 ${s.l * 7} 0 ${s.l * 15}`} stroke={INK} strokeWidth={4} fill="none" />{Array.from({length: s.l}, (_, q) => [-1, 1, 0].map((d) => { const u = (u0 + q * 0.012 + (d + 1) * 0.008) % 1; return <Berry key={q + '_' + d} x={d * 11.500} y={12 + q * 14.500 + (d === 0 ? 6 : 0)} r={9.200 - q * 0.16} u={u} />; }))}</g></g>; })}
        {/* pucuk menjalar di atas */}
        <g transform={`translate(${VINE(60)[0]} 64) rotate(${6 * wave(t, 1)})`}><path d="M0 0C10 -20 40 -20 60 -6" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M0 0C10 -20 40 -20 60 -6" stroke="#9fb468" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        {/* butir gugur */}
        {drops.map(({s, i, q}) => { const u = (3 * t + i * 0.29 + q / 3) % 1, [vx] = VINE(s.y), x0 = vx + s.d * s.o, k = u * u, x1 = 1040 + ((i * 53 + q * 31) % 150) - 75; if (s.d < 0) return null; const y0 = s.y + 90, y = y0 + (884 - y0) * k - 120 * u * (1 - u); return <g key={i + '-' + q} opacity={Math.min(1, u * 10)}><Berry x={x0 + (x1 - x0) * u} y={y} r={10} u={0.85} /></g>; })}
        {/* bakul rotan */}
        <g transform="translate(1040 900)"><path d="M-150 -40C-130 -190 130 -190 150 -40" stroke={INK} strokeWidth={17} fill="none" /><path d="M-150 -40C-130 -190 130 -190 150 -40" stroke="#c49a5c" strokeWidth={10} fill="none" strokeDasharray="14 4" />
          <ellipse cy={-30} rx={166} ry={42} fill="#4a3320" stroke={INK} strokeWidth={4} />{Array.from({length: 84}, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 84), h = 26 * (1 - r * r); return <Berry key={i} x={148 * r * Math.cos(a)} y={-32 + 32 * r * Math.sin(a) - h + (i % 9 === Math.floor(t * 9) % 9 ? 0 : 0)} r={9.500} u={i % 7 === 0 ? 0.62 : 0.85} />; })}
          <path d="M-168 -30C-160 30 -140 80 -118 104C-60 122 60 122 118 104C140 80 160 30 168 -30C120 24 -120 24 -168 -30Z" fill="#c79c5e" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((r) => <g key={r}>{Array.from({length: 15}, (_, i) => { const w = 156 - r * 9, x = -w + (i + (r % 2) * 0.5) * (2 * w / 15), y = 14 + r * 20 + 14 * (1 - (x / w) ** 2); return <path key={i} d={`M${x} ${y}q${w / 15} -9 ${2 * w / 15 - 2} 0q${-w / 15} 9 ${-2 * w / 15 + 2} 0Z`} fill={(i + r) % 2 ? '#e3bf83' : '#a87a42'} stroke={INK} strokeWidth={2} />; })}</g>)}
          <path d="M-170 -34C-120 24 120 24 170 -34" stroke={INK} strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-170 -34C-120 24 120 24 170 -34" stroke="#d9b070" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="17 4" /></g>
        {/* gambar perincian di kanan (tanpa huruf) */}
        <g transform="translate(1610 270)"><circle r={118} fill="#f8eed3" stroke={INK} strokeWidth={3} /><circle r={86} fill="#5a3a2a" stroke={INK} strokeWidth={4} /><circle r={70} fill="#d9b98a" stroke={INK} strokeWidth={2.500} /><circle r={56} fill="#f3e3bd" stroke={INK} strokeWidth={2.500} />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -20V-52" stroke={INK} strokeWidth={1.800} opacity={0.5} transform={`rotate(${i * 15 + 15 * t})`} />)}<circle r={15 + 2 * wave(t, 2)} fill="#c99a5a" stroke={INK} strokeWidth={2.500} />{Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU; return <path key={i} d={`M${72 * Math.cos(a)} ${72 * Math.sin(a)}q6 -4 ${12 * Math.cos(a + 0.4)} ${12 * Math.sin(a + 0.4)}`} stroke="#d9b98a" strokeWidth={2.500} fill="none" />; })}</g>
        <g transform={`translate(1720 560) rotate(${24 + 3 * wave(t, 1, 0.3)}) scale(1.050)`}><path d="M0 0Q8 30 0 64" stroke={INK} strokeWidth={6} fill="none" /><LeafS c={1} /></g>
        <g transform="translate(1520 640)">{[0, 0.5, 0.66, 0.85].map((u, i) => <g key={i} transform={`translate(${i * 0} ${i * 0})`}><Berry x={-30 + i * 46} y={-10 + (i % 2) * 6 - 8 * pulse(t, i / 4, 0.1)} r={19} u={u} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
