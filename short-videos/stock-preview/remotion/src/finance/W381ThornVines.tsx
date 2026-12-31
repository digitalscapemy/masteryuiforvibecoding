import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi botani vintaj: sulur berduri tumbuh melilit tiga jongkong emas dan mengetatkan cengkaman, bunga merah mekar, kemudian berundur. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(381), K = '#24331f';
type P2 = [number, number];
const cr = (p: P2[], n: number): P2[] => { const o: P2[] = []; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]; for (let k = 0; k < n; k++) { const u = k / n; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u ** 3)) as P2); } } o.push(p[p.length - 1]); return o; };
const V: {p: P2[]; w: number; d: number; fr: boolean}[] = ([
  [[[560, 1120], [600, 960], [760, 880], [980, 850], [1090, 760], [980, 660], [780, 640], [560, 600], [470, 480], [580, 380], [760, 360], [900, 300], [880, 190]], 21, 0, true],
  [[[1090, 1120], [1060, 980], [900, 920], [640, 880], [450, 800], [440, 690], [600, 720], [820, 760], [1010, 640], [1050, 500], [940, 430], [790, 460], [690, 540]], 18, 0.05, true],
  [[[330, 1120], [300, 940], [360, 760], [310, 580], [360, 420], [480, 300], [440, 180]], 15, 0.1, false],
  [[[1240, 1120], [1270, 900], [1190, 720], [1230, 520], [1130, 360], [1180, 220]], 15, 0.13, false],
  [[[760, 1120], [800, 1010], [700, 960], [560, 930], [500, 860], [640, 800], [760, 700], [720, 580], [860, 540], [960, 560]], 13, 0.16, true],
] as [P2[], number, number, boolean][]).map(([p, w, d, fr]) => ({p: cr(p, 14), w, d, fr}));
const FOX = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 12, o: 0.04 + r() * 0.1}));
const Bar: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} stroke="#5c3f10" strokeWidth={5} strokeLinejoin="round"><path d="M-176 0L-136 -92H136L176 0Z" fill="url(#g381)" /><path d="M136 -92L204 -124L250 -34L176 0Z" fill="#a9741f" /><path d="M-136 -92L-66 -124H204L136 -92Z" fill="#ffe9a4" /><path d="M-112 -72H112L136 -20H-136Z" fill="none" stroke="#a9741f" strokeWidth={4} /><path d="M-60 -56H60M-70 -38H40" stroke="#8a5f1a" strokeWidth={5} strokeLinecap="round" opacity={0.6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${148 + i * 9} ${-86 - i * 3}l34 66`} stroke="#6d4a12" strokeWidth={2} opacity={0.7} />)}</g>;
export const W381ThornVines: React.FC = () => {
  const t = useT(), z = (t + 0.5) % 1, g = ss((z - 0.04) / 0.5) * (1 - ss((z - 0.74) / 0.24)), sq = Math.sin(TAU * t * 2) * 1.6;
  const vine = (v: (typeof V)[0], i: number) => {
    const G = Math.min(1, Math.max(0.0, 0.26 + (g * 1.1 - v.d) * 0.76)), n = v.p.length, m = Math.max(3, Math.floor(G * n)), sh = v.p.map(([x, y], k): P2 => { const u = k / n; return [x + 5 * Math.sin(TAU * (t + u * 1.4 + i * 0.2)) * u, y + 4 * Math.cos(TAU * (t + u * 1.2 + i * 0.3)) * u]; }), P = sh.slice(0, m), L: string[] = [], R: string[] = [], th: React.ReactNode[] = [];
    P.forEach(([x, y], k) => { const q = P[Math.min(m - 1, k + 1)], o = P[Math.max(0, k - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]), w = v.w * (1 - (k / m) ** 2.2 * 0.9) * (0.75 + 0.25 * (1 - k / n)), nx = -Math.sin(a), ny = Math.cos(a); L.push(`${(x + nx * w * 0.5).toFixed(1)} ${(y + ny * w * 0.5).toFixed(1)}`); R.unshift(`${(x - nx * w * 0.5).toFixed(1)} ${(y - ny * w * 0.5).toFixed(1)}`); const ag = Math.min(1, (m - k) / 14); if (k % 5 === 2) { const s = k % 10 === 2 ? 1 : -1, l = (17 + v.w * 0.7) * ag; th.push(<path key={`t${k}`} transform={`translate(${x + nx * w * 0.4 * s} ${y + ny * w * 0.4 * s}) rotate(${(a * 360) / TAU + (s > 0 ? 180 : 0)})`} d={`M-9 0C-4 ${-l * 0.3} 2 ${-l * 0.7} ${-7 * s * 1} ${-l}C${3} ${-l * 0.62} 9 ${-l * 0.3} 10 0Z`} fill="#8f3a2c" stroke={K} strokeWidth={2.4} />); } if (k % 13 === 8 && k > 10) { const s = k % 26 === 8 ? 1 : -1; th.push(<g key={`l${k}`} transform={`translate(${x} ${y}) rotate(${(a * 360) / TAU + s * 62 + 4 * wave(t, 2, k * 0.03)}) scale(${ag * 0.9})`}><path d="M0 0C24 -34 66 -38 98 -6C66 20 28 22 0 0Z" fill={k % 3 ? '#6b8f4a' : '#86a75c'} stroke={K} strokeWidth={3} /><path d="M4 0C34 -8 60 -10 90 -6M26 -4L38 -22M46 -8L60 -24M30 -2L44 12M52 -6L66 8" stroke={K} strokeWidth={2} fill="none" /></g>); } });
    const [ex, ey] = P[m - 1]; return <g key={i}>{th}<path d={`M${L.join('L')}L${R.join('L')}Z`} fill="#55743c" stroke={K} strokeWidth={4} strokeLinejoin="round" /><path d={`M${P.filter((_, k) => k % 2 === 0).map(([x, y]) => `${(x - 2).toFixed(1)} ${(y - 2).toFixed(1)}`).join('L')}`} stroke="#a3be74" strokeWidth={v.w * 0.17} fill="none" strokeDasharray="14 9" /><path d={`M${ex} ${ey}q12 -16 26 -8t2 22t-18 0`} stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} /></g>;
  };
  const rose = (x: number, y: number, s: number, d: number, k: number) => { const o = ss((g - d) / (1 - d)); return o > 0.01 ? <g key={k} transform={`translate(${x} ${y}) scale(${s * (0.35 + 0.65 * o)}) rotate(${5 * wave(t, 1, d)})`} stroke="#5c1518" strokeWidth={4} strokeLinejoin="round" opacity={Math.min(1, o * 5)}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 0C${-44 * o} -20 ${-46 * o} ${-66 * o - 8} 0 ${-72 * o - 8}C${46 * o} ${-66 * o - 8} ${44 * o} -20 0 0Z`} fill="#c23a3a" />)}{[36, 108, 180, 252, 324].map((a) => <path key={a} transform={`rotate(${a}) scale(.62)`} d="M0 0C-44 -20 -46 -66 0 -72C46 -66 44 -20 0 0Z" fill="#dc5a50" />)}<path d="M-14 4C-16 -16 14 -20 16 0C16 14 -4 16 -6 4C-6 -4 6 -4 6 2" fill="#a32830" /></g> : null; };
  return (
    <AbsoluteFill style={{background: '#f1e6c8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b381" cx=".5" cy=".45" r=".8"><stop offset="0" stopColor="#fbf4de" /><stop offset=".65" stopColor="#f0e3c0" /><stop offset="1" stopColor="#cdb582" /></radialGradient><linearGradient id="g381" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe28a" /><stop offset=".5" stopColor="#e3a92f" /><stop offset="1" stopColor="#b67d1d" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b381)" />{FOX.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill="#9c6b2c" opacity={f.o} />)}
      <path d="M44 44H1876V1036H44Z" fill="none" stroke="#8a6d3a" strokeWidth={3} /><path d="M58 58H1862V1022H58Z" fill="none" stroke="#8a6d3a" strokeWidth={1.4} />
      {vine(V[2], 2)}{vine(V[3], 3)}
      <ellipse cx={780} cy={884} rx={450} ry={26} fill="#8a6d3a" opacity={0.35} />
      <g transform={`translate(${sq * g} 0)`}><Bar x={590} y={870} /><Bar x={950} y={870} /><Bar x={770} y={746} /></g>
      {vine(V[1], 1)}{vine(V[0], 0)}{vine(V[4], 4)}
      {rose(880, 196, 0.95, 0.62, 0)}{rose(438, 184, 0.75, 0.5, 1)}{rose(1184, 224, 0.8, 0.55, 2)}{rose(700, 536, 0.8, 0.72, 3)}
      {/* kajian bahagian di kanan: duri dan daun kecil sahaja */}
      <g transform="translate(1560 850)" opacity={0.8} stroke={K} strokeWidth={3}><g transform={`rotate(${3 * wave(t, 1)})`}><path d="M-60 0C-20 -60 60 -66 120 -10C60 34 -10 36 -60 0Z" fill="#86a75c" /><path d="M-54 0C0 -12 60 -16 112 -10M-20 -6L0 -34M20 -10L44 -40M-14 -4L10 22M30 -10L54 14" fill="none" /></g><path d="M200 26C206 -10 214 -44 196 -74C228 -46 246 -8 250 26Z" fill="#8f3a2c" /></g>
      {[0, 1, 2, 3].map((i) => { const q = (t + i / 4) % 1; return <path key={i} transform={`translate(${1000 + i * 210 + 50 * Math.sin(TAU * q + i)} ${-40 + q * 1160}) rotate(${q * 360 + i * 60})`} d="M-14 0C-10 -16 10 -16 16 0C8 12 -8 12 -14 0Z" fill="#c23a3a" stroke="#5c1518" strokeWidth={2.4} opacity={0.85 * Math.sin(q * Math.PI)} />; })}
    </svg></AbsoluteFill>
  );
};
