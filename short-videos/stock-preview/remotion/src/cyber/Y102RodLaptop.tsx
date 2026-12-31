import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: joran keluar dari skrin laptop, memancing di kolam berisi sampul. */
const P = (x: number, y: number, z = 0): [number, number] => [860 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const poly = (...p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (
  <g><polygon points={poly([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} />
    <polygon points={poly([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} />
    <polygon points={poly([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>
);
const Mail: React.FC<{x: number; y: number; z: number; s: number; c: string; f: string}> = ({x, y, z, s, c, f}) => (
  <g><polygon points={poly([x, y, z - 8], [x + s * 1.5, y, z - 8], [x + s * 1.5, y + s, z - 8], [x, y + s, z - 8])} fill="#2b1a78" opacity={0.35} transform="translate(0 14)" />
    <polygon points={poly([x, y + s, z], [x + s * 1.5, y + s, z], [x + s * 1.5, y + s, z - 9], [x, y + s, z - 9])} fill={f} /><polygon points={poly([x + s * 1.5, y, z], [x + s * 1.5, y + s, z], [x + s * 1.5, y + s, z - 9], [x + s * 1.5, y, z - 9])} fill={f} />
    <polygon points={poly([x, y, z], [x + s * 1.5, y, z], [x + s * 1.5, y + s, z], [x, y + s, z])} fill={c} />
    <polyline points={poly([x, y, z], [x + s * 0.75, y + s * 0.58, z], [x + s * 1.5, y, z])} fill="none" stroke={f} strokeWidth={5} strokeLinejoin="round" /></g>
);
const MAILS = [[-40, 330, 86, 0], [170, 520, 74, 0.3], [-250, 480, 78, 0.6], [330, 330, 70, 0.15], [-120, 640, 82, 0.8], [250, 690, 66, 0.5], [-330, 680, 62, 0.9]];

export const Y102RodLaptop: React.FC = () => {
  const t = useT();
  const tug = Math.max(0, wave(t, 2)) ** 2 * 46 + wave(t, 1) * 10;
  const bob = 10 + wave(t, 2, 0.05) * 12;
  const tip = P(-60, 330, 520 - tug), a = P(60, -190, 190), m = P(10, 40, 560 - tug * 0.2), fl = P(-110, 420, bob);
  return (
    <AbsoluteFill style={{background: '#6a4be0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a6bf5" /><stop offset="1" stopColor="#4a2fbd" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#53d6ee" /><stop offset="1" stopColor="#2a8ede" /></linearGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c9" /><stop offset="1" stopColor="#ffc845" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#24107a" stopOpacity=".55" /><stop offset="1" stopColor="#24107a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <polygon key={i} points={poly([-1500 + i * 420, -1400], [-1430 + i * 420, -1400], [-1430 + i * 420, 1700], [-1500 + i * 420, 1700])} fill="#fff" opacity={0.045} />)}
        <g transform="translate(300 112) scale(0.76)">
        <ellipse cx={860} cy={1000} rx={1000} ry={240} fill="url(#sh)" />
        {/* tasik */}
        <Box x={-460} y={180} z={-70} w={920} d={620} h={60} c={['#3b22a5', '#ffd35a', '#e0a92c']} />
        <polygon points={poly([-440, 200, -10], [440, 200, -10], [440, 780, -10], [-440, 780, -10])} fill="url(#wt)" />
        <clipPath id="cw"><polygon points={poly([-440, 200, -10], [440, 200, -10], [440, 780, -10], [-440, 780, -10])} /></clipPath>
        <g clipPath="url(#cw)">
          {Array.from({length: 12}, (_, i) => <polyline key={i} fill="none" stroke="#d6fbff" strokeWidth={4} opacity={0.32} points={Array.from({length: 30}, (_, k) => P(-440 + k * 31, 215 + i * 50 + Math.sin(TAU * (k / 9 + i * 0.37 + t)) * 9, -10).join(',')).join(' ')} />)}
          {[0, 1, 2].map((k) => { const u = (t * 2 + k / 3) % 1; return <ellipse key={k} cx={fl[0]} cy={P(-110, 420, -10)[1]} rx={20 + u * 190} ry={(20 + u * 190) * 0.55} fill="none" stroke="#fff" strokeWidth={6 * (1 - u)} opacity={1 - u} />; })}
        </g>
        {/* laptop */}
        <Box x={-330} y={-250} z={-70} w={660} d={410} h={36} c={['#f5f1ff', '#c9bdf2', '#a897e3']} />
        <g>{Array.from({length: 5}, (_, j) => Array.from({length: 12}, (_, i) => <polygon key={`${i}-${j}`} points={poly([-290 + i * 49, -170 + j * 40, -33], [-290 + i * 49 + 40, -170 + j * 40, -33], [-290 + i * 49 + 40, -170 + j * 40 + 31, -33], [-290 + i * 49, -170 + j * 40 + 31, -33])} fill={(i * 7 + j * 3) % 11 === 0 ? '#ffc845' : '#7a62d6'} />))}
          <polygon points={poly([-90, 60, -33], [90, 60, -33], [90, 140, -33], [-90, 140, -33])} fill="#d8cdf8" /></g>
        <polygon points={poly([-330, -250, -40], [330, -250, -40], [330, -250, 400], [-330, -250, 400])} fill="#efe9ff" />
        <polygon points={poly([330, -250, -40], [330, -272, -40], [330, -272, 400], [330, -250, 400])} fill="#9a87dc" /><polygon points={poly([-330, -250, 400], [330, -250, 400], [330, -272, 400], [-330, -272, 400])} fill="#fff" />
        <polygon points={poly([-304, -250, -10], [304, -250, -10], [304, -250, 374], [-304, -250, 374])} fill="url(#sc)" />
        <polygon points={poly([-304, -250, 326], [304, -250, 326], [304, -250, 374], [-304, -250, 374])} fill="#ef5b6b" />
        {[0, 1, 2].map((i) => <circle key={i} cx={P(-275 + i * 34, -250, 350)[0]} cy={P(-275 + i * 34, -250, 350)[1]} r={9} fill="#fff" />)}
        {[0, 1, 2].map((i) => <polygon key={i} points={poly([-270, -250, 250 - i * 46], [-270 + 210 - i * 50, -250, 250 - i * 46], [-270 + 210 - i * 50, -250, 270 - i * 46], [-270, -250, 270 - i * 46])} fill="#e09a1c" opacity={0.65} />)}
        <ellipse cx={P(60, -250, 170)[0]} cy={P(60, -250, 170)[1]} rx={74} ry={96} fill="#7a4a05" transform={`rotate(-14 ${P(60, -250, 170)[0]} ${P(60, -250, 170)[1]})`} /><ellipse cx={P(66, -250, 166)[0]} cy={P(66, -250, 166)[1]} rx={56} ry={78} fill="#2d1457" transform={`rotate(-14 ${P(66, -250, 166)[0]} ${P(66, -250, 166)[1]})`} />
        {MAILS.map(([x, y, s, p], i) => { const z = 8 + wave(t, 2, p) * 9; return <Mail key={i} x={x + wave(t, 1, p) * 12} y={y} z={z} s={s} c={i === 0 ? '#ffffff' : i % 3 === 1 ? '#ffe3e6' : '#fff'} f={i % 3 === 1 ? '#ef5b6b' : '#b7a8ea'} />; })}
        {/* joran */}
        <path d={`M${a[0] + 6} ${a[1] + 60}L${a[0] - 60} ${a[1] + 60}`} stroke="none" />
        <path d={`M${P(60, -250, 160).join(' ')}Q${m.join(' ')} ${tip.join(' ')}`} fill="none" stroke="#2d1457" strokeWidth={26} strokeLinecap="round" />
        <path d={`M${P(60, -250, 160).join(' ')}Q${m.join(' ')} ${tip.join(' ')}`} fill="none" stroke="#ff8a3d" strokeWidth={14} strokeLinecap="round" />
        <path d={`M${tip.join(' ')}Q${tip[0] - 24 + wave(t, 2) * 14} ${(tip[1] + fl[1]) / 2} ${fl[0]} ${fl[1] - 44}`} stroke="#fff" strokeWidth={4} fill="none" />
        <g transform={`translate(${fl[0]} ${fl[1]}) rotate(${wave(t, 2, 0.2) * 7})`}><path d="M0 -58V-34" stroke="#2d1457" strokeWidth={8} /><path d="M-30 0A30 34 0 0 1 30 0Z" fill="#ef3f55" /><path d="M-30 0H30A30 24 0 0 1 -30 0Z" fill="#fff" /><path d="M-18 -10A20 22 0 0 1 -4 -26" stroke="#ffb3bb" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
