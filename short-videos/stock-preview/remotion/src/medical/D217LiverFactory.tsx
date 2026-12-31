import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, H, wave} from '../lib';

/** Isometrik: hati sebagai kilang penapis. Bola toksin berduri masuk dari kiri, bola bersih keluar di kanan. */
const C = Math.cos(Math.PI / 6), S = 0.5;
const P = (x: number, y: number, z = 0) => `${((x - y) * C).toFixed(1)} ${((x + y) * S - z).toFixed(1)}`;
const XY = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, a, b, h, c}) => (
  <g strokeLinejoin="round">
    <path d={`M${P(x, y + b, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[1]} />
    <path d={`M${P(x + a, y, z)}L${P(x + a, y + b, z)}L${P(x + a, y + b, z + h)}L${P(x + a, y, z + h)}Z`} fill={c[2]} />
    <path d={`M${P(x, y, z + h)}L${P(x + a, y, z + h)}L${P(x + a, y + b, z + h)}L${P(x, y + b, z + h)}Z`} fill={c[0]} />
  </g>
);
// garis luar hati di atas tapak
const raw = [[-250, -90], [-210, -170], [-120, -205], [-10, -195], [90, -200], [190, -180], [262, -130], [270, -70], [220, -20], [140, 10], [70, 40], [10, 95], [-60, 150], [-150, 165], [-220, 120], [-255, 20]];
const LIV: number[][] = [];
raw.forEach((p, i) => {const n = raw.length, a = raw[(i + n - 1) % n], c = raw[(i + 1) % n], d = raw[(i + 2) % n]; for (let k = 0; k < 5; k++) {const f = k / 5, q = (m: number) => 0.5 * (2 * p[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * p[m] + 4 * c[m] - d[m]) * f * f + (3 * p[m] - a[m] - 3 * c[m] + d[m]) * f ** 3); LIV.push([q(0), q(1)]);}});
const poly = (z: number, k = 1) => 'M' + LIV.map(([x, y]) => P(x * k, y * k, z)).join('L') + 'Z';
const HH = 150;

export const D217LiverFactory: React.FC = () => {
  const t = useT();
  const belt = (x0: number, x1: number, y: number, key: string) => (
    <g key={key}>
      {[0.12, 0.5, 0.88].map((q) => <Box key={q} x={x0 + (x1 - x0) * q - 6} y={y + 18} a={12} b={12} h={44} c={['#8aa0b0', '#6d8494', '#546a7a']} />)}
      <Box x={x0} y={y - 34} z={44} a={x1 - x0} b={68} h={14} c={['#3f5566', '#2f4252', '#263744']} />
      {Array.from({length: Math.round((x1 - x0) / 24)}, (_, i) => {const x = x0 + ((i + t * 12) % Math.round((x1 - x0) / 24)) * 24; return <path key={i} d={`M${P(x, y - 30, 58.5)}L${P(x, y + 30, 58.5)}`} stroke="#5f7b8e" strokeWidth={3} />;})}
      <path d={`M${P(x0, y + 34, 58)}L${P(x1, y + 34, 58)}`} stroke="#ffc44d" strokeWidth={5} />
    </g>
  );
  const tox = (i: number) => {const u = (i / 6 + t) % 1, x = -640 + u * 460, [a, b] = XY(x, 40, 86), s = Math.min(1, u * 9, (1 - u) * 12); return <g key={i} transform={`translate(${a} ${b}) scale(${s}) rotate(${t * 720 + i * 60})`}>{Array.from({length: 8}, (_, k) => <path key={k} d="M-6 -18L0 -36L6 -18Z" transform={`rotate(${k * 45})`} fill="#5a3d7a" />)}<circle r={24} fill="#7a529f" /><circle r={9} cx={7} cy={5} fill="#5a3d7a" /><circle r={6} cx={-9} cy={-8} fill="#b390d6" /></g>;};
  const cln = (i: number) => {const u = (i / 6 + t) % 1, x = 190 + u * 480, [a, b] = XY(x, -60, 86), s = Math.min(1, (1 - u) * 9, u * 12); return <g key={i} transform={`translate(${a} ${b}) scale(${s})`}><circle r={26} fill="#2fb58a" /><circle r={26} fill="#7fe5bf" clipPath="inset(0 40% 40% 0)" opacity={0.55} /><path d="M-10 1L-3 9L12 -8" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 0)" /></g>;};
  const smoke = (x: number, y: number, z: number, p: number) => Array.from({length: 5}, (_, i) => {const u = (t * 2 + i / 5 + p) % 1, [a, b] = XY(x, y, z + 10 + u * 210); return <circle key={i} cx={a + Math.sin(u * 5 + p * 6) * 20 + u * 34} cy={b} r={(16 + u * 34) * Math.min(1, (1 - u) * 3, u * 8)} fill="#ffffff" opacity={0.92} />;});
  const trees = (back: boolean) => [[330, 200], [-330, 240], [380, 280], [-370, -250], [330, -270]].filter((q) => q[1] < 0 === back).map(([x, y], i) => {const [a, b] = XY(x, y), s = wave(t, 2, i * 0.2) * 3; return <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={30} ry={13} fill="#4b8c72" /><rect x={-5} y={-34} width={10} height={36} fill="#7a5237" /><circle cx={s} cy={-62} r={34} fill="#3f9a78" /><circle cx={-9 + s} cy={-72} r={19} fill="#69c194" /></g>;});
  const hot = 0.5 + 0.5 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#cfeee6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e4f7ef" /><stop offset="1" stopColor="#a9ddd4" /></linearGradient><linearGradient id="rf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e87b63" /><stop offset="1" stopColor="#c44f45" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(1010 560) scale(1.04)">
          <path d={`M${P(-420, -330, -46)}L${P(470, -330, -46)}L${P(470, 360, -46)}L${P(-420, 360, -46)}Z`} fill="#6fb3a4" opacity={0.5} transform="translate(0 40)" />
          <Box x={-430} y={-330} z={-40} a={900} b={690} h={40} c={['#8fd0a4', '#5fa585', '#4b8c72']} />
          <path d={`M${P(-400, -300)}L${P(440, -300)}L${P(440, 330)}L${P(-400, 330)}Z`} fill="none" stroke="#c4ecc9" strokeWidth={4} strokeDasharray="16 14" />
          {/* konveyor keluar (belakang kanan) */}
          {belt(170, 680, -60, 'o')}
          {[0, 1, 2, 3, 4, 5].map(cln)}
          {trees(true)}
          {/* bangunan hati */}
          <path d={poly(-2, 1.05)} fill="#2f6d5c" opacity={0.35} transform="translate(-14 16)" />
          {Array.from({length: HH / 6}, (_, i) => <path key={i} d={poly(i * 6)} fill={i % 8 === 7 ? '#8e2f33' : '#a93b3b'} />)}
          <path d={poly(HH)} fill="url(#rf)" stroke="#f4a48c" strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${P(40, -195, HH)}Q${P(20, -60, HH)} ${P(20, 88, HH)}`} stroke="#9c3437" strokeWidth={9} fill="none" /><path d={`M${P(40, -195, HH + 3)}Q${P(20, -60, HH + 3)} ${P(20, 88, HH + 3)}`} stroke="#f4a48c" strokeWidth={3} fill="none" />
          {/* tingkap depan melekat pada dinding (sebelah y+) */}
          {[[-216, 130], [-150, 166], [-80, 156], [-10, 112], [60, 54], [140, 20]].map(([x, y], i) => {const [a, b] = XY(x, y, 78); return <g key={i} transform={`translate(${a} ${b})`}><path d={`M-15 -22L15 -22V24H-15Z`} fill="#5b1c24" transform="skewY(4)" /><path d="M-11 -18H11V20H-11Z" fill="#ffd97a" opacity={0.55 + 0.45 * wave(t, 3, i * 0.17)} transform="skewY(4)" /></g>;})}
          {/* tangki & cerobong atas bumbung */}
          {[[-150, -90, 90], [-80, -130, 120], [130, -140, 100]].map(([x, y, h], i) => {const [a, b] = XY(x, y, HH), q = i === 1 ? 26 : 32; return (
            <g key={i}><path d={`M${a - q} ${b}V${b - h}H${a + q}V${b}A${q} ${q * 0.5} 0 0 1 ${a - q} ${b}Z`} fill={i === 1 ? '#f2f5f4' : '#dfe8e8'} /><path d={`M${a + q * 0.3} ${b + q * 0.45}V${b - h}H${a + q}V${b}A${q} ${q * 0.5} 0 0 1 ${a + q * 0.3} ${b + q * 0.45}Z`} fill="#adc0c4" /><path d={`M${a - q} ${b - h * 0.6}A${q} ${q * 0.5} 0 0 0 ${a + q} ${b - h * 0.6}V${b - h * 0.6 - 20}A${q} ${q * 0.5} 0 0 1 ${a - q} ${b - h * 0.6 - 20}Z`} fill="#2fb58a" /><ellipse cx={a} cy={b - h} rx={q} ry={q * 0.5} fill="#7e949a" /><ellipse cx={a} cy={b - h} rx={q * 0.72} ry={q * 0.34} fill="#465a62" />{smoke(x, y, HH + h, i * 0.31)}</g>);})}
          {/* kipas penapis */}
          {[[-60, 40], [60, -60]].map(([x, y], i) => {const [a, b] = XY(x, y, HH + 16); return <g key={i} transform={`translate(${a} ${b})`}><path d="M-66 0V16A66 34 0 0 0 66 16V0Z" fill="#7f2b32" /><ellipse rx={66} ry={34} fill="#5b1c24" /><g transform="scale(1 0.52)"><g transform={`rotate(${t * 720 * (i ? -1 : 1)})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M0 0C10 -30 40 -46 54 -24C44 -8 20 2 0 0Z" transform={`rotate(${k * 90})`} fill="#ffc44d" />)}<circle r={12} fill="#fff3d0" /></g></g><ellipse rx={66} ry={34} fill="none" stroke="#f4a48c" strokeWidth={5} /></g>;})}
          {/* konveyor masuk (depan kiri) */}
          {belt(-680, -170, 40, 'i')}{[0, 1, 2, 3, 4, 5].map(tox)}
          <Box x={-230} y={-10} z={30} a={50} b={100} h={110} c={['#ffd06a', '#e29a2c', '#c47f1c']} />
          {/* paip hijau depan */}
          <path d={`M${P(-60, 176, 40)}L${P(-60, 250, 40)}L${P(260, 250, 40)}L${P(260, 60, 40)}`} stroke="#1f7d64" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${P(-60, 176, 42)}L${P(-60, 250, 42)}L${P(260, 250, 42)}L${P(260, 60, 42)}`} stroke="#5fd3a8" strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${P(-60, 176, 42)}L${P(-60, 250, 42)}L${P(260, 250, 42)}L${P(260, 60, 42)}`} stroke="#e0fff1" strokeWidth={7} fill="none" strokeDasharray="26 34" strokeDashoffset={-t * 600} />
          {trees(false)}
          <circle cx={XY(-205, 40, 160)[0]} cy={XY(-205, 40, 160)[1]} r={11} fill="#ff5f4d" opacity={0.4 + hot * 0.6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
