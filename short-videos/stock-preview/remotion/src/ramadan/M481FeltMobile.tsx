import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mobile bayi felt berjahit: gelang kayu berputar, sabit, bintang, tanglung, unta dan awan tergantung, bayang di dinding. */
const CX = 1040, RY = 150, RX = 400;
const star = (R: number, q: number, n = 5) => { const p = Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return [Math.cos(a) * k, Math.sin(a) * k + 90]; }); return p.map((v, i) => { const l = p[(i + n * 2 - 1) % (n * 2)], m = p[(i + 1) % (n * 2)]; return `${i ? 'L' : 'M'}${(v[0] * 0.8 + l[0] * 0.2).toFixed(1)} ${(v[1] * 0.8 + l[1] * 0.2).toFixed(1)}Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${(v[0] * 0.8 + m[0] * 0.2).toFixed(1)} ${(v[1] * 0.8 + m[1] * 0.2).toFixed(1)}`; }).join('') + 'Z'; };
const SH: Record<string, string> = {
  star: star(86, 0.54), cloud: 'M-92 118C-124 112 -122 66 -86 66C-86 26 -34 10 -12 40C10 4 70 16 68 60C108 54 118 108 84 118Z',
  lamp: 'M0 2L18 22H-18ZM-30 30H30L52 66V128L32 158H-32L-52 128V66Z', dome: 'M-84 160V84H-60C-66 40 -20 34 0 -2C20 34 66 40 60 84H84V160Z',
  camel: 'M-86 150V92C-94 60 -70 50 -56 48C-44 20 -28 14 -14 34C-4 48 6 48 20 48C34 46 38 32 38 14C36 -8 58 -14 76 -6C92 0 92 16 76 18C64 20 66 30 66 48C64 78 54 88 44 94V150H24V104H-54V150Z',
};
const FUZZ = (() => { const r = mulberry32(3); return Array.from({length: 260}, () => { const x = -110 + r() * 220, y = -10 + r() * 180, a = r() * TAU, l = 5 + r() * 10; return `M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)} ${(Math.cos(a + 1) * l).toFixed(1)} ${(Math.sin(a + 1) * l).toFixed(1)}`; }); })();
const IT = [{k: 'star', c: '#e6b04a', d: '#b98124', l: 250}, {k: 'camel', c: '#c9976b', d: '#8f6039', l: 330}, {k: 'cloud', c: '#fbf4e8', d: '#cbbda6', l: 230}, {k: 'lamp', c: '#8aa583', d: '#5d7a59', l: 310}, {k: 'star', c: '#e08e76', d: '#ad5b45', l: 270}, {k: 'dome', c: '#7f9fb0', d: '#527385', l: 320}, {k: 'cloud', c: '#f0d9c4', d: '#c39f7f', l: 220}];
const Felt: React.FC<{i: number}> = ({i}) => { const it = IT[i], p = SH[it.k]; return <g><path d={p} fill={it.d} transform="translate(5 6)" /><path d={p} fill={it.c} /><g clipPath={`url(#f${i})`}><path d={FUZZ.slice(0, 130).join('')} stroke="#fff" strokeWidth={1.8} fill="none" opacity={0.28} /><path d={FUZZ.slice(130).join('')} stroke={it.d} strokeWidth={1.8} fill="none" opacity={0.4} /></g><path d={p} fill="none" stroke={it.c} strokeWidth={7} strokeDasharray="2 5" opacity={0.65} /><g transform="translate(0 0)"><path d={p} fill="none" stroke="#fffaf0" strokeWidth={3.6} strokeDasharray="11 8" strokeLinecap="round" transform="translate(0 78) scale(.86) translate(0 -78)" /></g>{it.k === 'camel' && <><path d="M-48 52Q-28 40 0 50L4 84Q-24 92 -50 84Z" fill="#c9564a" /><path d="M-44 78Q-22 86 2 78" stroke="#ffe0a0" strokeWidth={4} strokeDasharray="6 5" fill="none" /><circle cx={66} cy={3} r={4} fill="#3d2616" /></>}{it.k === 'dome' && <path d="M-18 160V122Q-18 104 0 94Q18 104 18 122V160Z" fill="#e6b04a" />}{it.k === 'lamp' && <path d="M0 62L16 96L0 130L-16 96Z" fill="#f2d38a" stroke="#5d7a59" strokeWidth={3} strokeDasharray="5 4" />}{it.k === 'cloud' && <><circle cx={-34} cy={82} r={7} fill={it.d} opacity={0.5} /><circle cx={34} cy={82} r={7} fill={it.d} opacity={0.5} /></>}</g>; };

export const M481FeltMobile: React.FC = () => {
  const t = useT(), N = IT.length;
  const pos = IT.map((it, i) => { const a = TAU * (t + i / N), z = Math.cos(a); return {i, z, x: CX + Math.sin(a) * RX, y: RY + z * 52, l: it.l, sp: Math.cos(TAU * (t * 1 + i * 0.37)) , sw: 3 * wave(t, 2, i * 0.21)}; }).sort((p, q) => p.z - q.z);
  const Hang = ({p}: {p: (typeof pos)[0]}) => { const s = 0.92 + 0.2 * p.z, w = Math.sign(p.sp || 1) * Math.max(0.28, Math.abs(p.sp)); return <g transform={`translate(${p.x} ${p.y}) rotate(${p.sw})`}><path d={`M0 0V${p.l}`} stroke="#b59a78" strokeWidth={3} />{[0.42, 0.62].map((q, j) => <circle key={j} cy={p.l * q} r={j ? 10 : 13} fill={['#e8c79c', '#e08e76', '#8aa583'][(p.i + j) % 3]} />)}{[0.42, 0.62].map((q, j) => <circle key={'h' + j} cx={-3} cy={p.l * q - 4} r={3.5} fill="#fff" opacity={0.6} />)}<g transform={`translate(0 ${p.l - 4}) scale(${(w * s).toFixed(3)} ${s.toFixed(3)})`}><Felt i={p.i} /></g></g>; };
  const ring = (f: boolean) => <g fill="none"><path d={`M${CX - RX} ${RY}A${RX} 52 0 0 ${f ? 0 : 1} ${CX + RX} ${RY}`} stroke="#9c6b3f" strokeWidth={24} strokeLinecap="round" /><path d={`M${CX - RX} ${RY - 3}A${RX} 52 0 0 ${f ? 0 : 1} ${CX + RX} ${RY - 3}`} stroke="#e2b683" strokeWidth={13} strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#efe3d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".24" cy=".2" r="1"><stop offset="0" stopColor="#fdf7ec" /><stop offset=".5" stopColor="#f0e4d1" /><stop offset="1" stopColor="#d6c2a5" /></radialGradient>
          {IT.map((it, i) => <clipPath key={i} id={'f' + i}><path d={SH[it.k]} /></clipPath>)}<clipPath id="mn"><path d="M30 -150A154 154 0 1 0 146 84A124 124 0 1 1 30 -150Z" /></clipPath>
          <filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="#cdb893" opacity={0.26}>{Array.from({length: 84}, (_, i) => <path key={i} transform={`translate(${(i % 14) * 146 + (Math.floor(i / 14) % 2) * 73} ${Math.floor(i / 14) * 184 + 60})`} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" />)}</g>
        <g filter="url(#bl)" opacity={0.17} transform="translate(120 70)" fill="#5b3f22"><ellipse cx={CX} cy={RY} rx={RX} ry={52} fill="none" stroke="#5b3f22" strokeWidth={20} />{pos.map((p) => <g key={p.i} transform={`translate(${p.x} ${p.y + p.l}) scale(${(Math.sign(p.sp || 1) * Math.max(0.28, Math.abs(p.sp)) * (0.92 + 0.2 * p.z)).toFixed(3)} 1)`}><path d={SH[IT[p.i].k]} /></g>)}<g transform={`translate(${CX} 650)`}><path d="M30 -150A154 154 0 1 0 146 84A124 124 0 1 1 30 -150Z" /></g></g>
        <path d={`M${CX} -10V40M${CX} 40L${CX - RX * Math.cos(TAU * t)} ${RY + 52 * Math.sin(TAU * t)}M${CX} 40L${CX + RX * Math.cos(TAU * t)} ${RY - 52 * Math.sin(TAU * t)}M${CX} 40L${CX - RX * Math.sin(TAU * t)} ${RY - 52 * Math.cos(TAU * t)}M${CX} 40L${CX + RX * Math.sin(TAU * t)} ${RY + 52 * Math.cos(TAU * t)}`} stroke="#b59a78" strokeWidth={3.5} fill="none" /><circle cx={CX} cy={40} r={17} fill="#d9a56c" /><circle cx={CX - 5} cy={34} r={5} fill="#fff" opacity={0.6} />
        {ring(false)}{pos.filter((p) => p.z < 0).map((p) => <Hang key={p.i} p={p} />)}
        <g transform={`translate(${CX} 40) rotate(${1.6 * wave(t, 1)})`}><path d="M0 0V430" stroke="#b59a78" strokeWidth={3.5} />{[330, 362, 396].map((y, i) => <circle key={y} cy={y} r={[12, 16, 12][i]} fill={['#8aa583', '#e6b04a', '#8aa583'][i]} />)}<g transform={`translate(0 610) rotate(${-10 + 5 * wave(t, 1, 0.2)})`}><path d="M30 -150A154 154 0 1 0 146 84A124 124 0 1 1 30 -150Z" fill="#a97b32" transform="translate(7 9)" /><path d="M30 -150A154 154 0 1 0 146 84A124 124 0 1 1 30 -150Z" fill="#efc367" /><g clipPath="url(#mn)" transform="scale(1)"><g transform="translate(-60 -120) scale(1.5)"><path d={FUZZ.join('')} stroke="#fff3cf" strokeWidth={1.6} fill="none" opacity={0.45} /></g><g transform="translate(0 60) scale(1.5)"><path d={FUZZ.join('')} stroke="#a97b32" strokeWidth={1.4} fill="none" opacity={0.35} /></g></g><path d="M8 -132A137 137 0 1 0 122 98A142 142 0 0 1 8 -132" fill="none" stroke="#fffaf0" strokeWidth={4.5} strokeDasharray="14 10" strokeLinecap="round" /><path d="M-92 -8q14 14 28 0" stroke="#7a5418" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-96} cy={26} r={13} fill="#e08e76" opacity={0.7} /></g></g>
        {ring(true)}{pos.filter((p) => p.z >= 0).map((p) => <Hang key={p.i} p={p} />)}
      </svg>
    </AbsoluteFill>
  );
};
