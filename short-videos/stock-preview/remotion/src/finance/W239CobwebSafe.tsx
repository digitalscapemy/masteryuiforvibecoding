import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lakaran arang: peti besi kosong terbuka, labah-labah turun naik pada benang dan habuk dalam alur cahaya. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const HT = many(3, 520, (r) => ({x: r() * W, y: r() * H, l: 30 + r() * 120, o: 0.05 + r() * 0.12, a: 58 + r() * 10}));
const jit = (seed: number, p: number[][], n = 2) => { const r = mulberry32(seed); return seq(n).map(() => 'M' + p.flatMap((q, i) => { const b = p[(i + 1) % p.length]; return i === p.length - 1 ? [] : [[q[0] + (r() - 0.5) * 6, q[1] + (r() - 0.5) * 6], [(q[0] + b[0]) / 2 + (r() - 0.5) * 7, (q[1] + b[1]) / 2 + (r() - 0.5) * 7], [b[0] + (r() - 0.5) * 6, b[1] + (r() - 0.5) * 6]]; }).map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L')).join(''); };
const DU = many(9, 70, (r) => ({x: 200 + r() * 1100, p: r(), s: 1.4 + r() * 4, k: 1, w: r()}));
const hatch = (seed: number, x: number, y: number, w: number, h: number, g: number) => { const r = mulberry32(seed); let s = ''; for (let i = -h; i < w; i += g) { const a = Math.max(0, i), b = Math.min(w, i + h); s += `M${x + a + r() * 4} ${y + (a - i) + r() * 4}L${x + b - r() * 5} ${y + (b - i) - r() * 5}`; } return s; };
const sq = (x: number, y: number, w: number, h: number) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];

export const W239CobwebSafe: React.FC = () => {
  const t = useT();
  const sy = 470 + wave(t, 1, 0.75) * 130, sx = 470 + wave(t, 2) * 8, K = '#26221f', dr = wave(t, 1) * 5;
  return (
    <AbsoluteFill style={{background: '#e6dfd0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('pp', '#f3eee2', '#ddd4c2 .7', '#b7ac98')}{L('dk', 2, '#1c1917', '#3a3530')}{L('ry', 1, '#fffaf0 0 .7', '#fffaf0 1 0')}{L('fr', 2, '#8f887c', '#5a544c')}{L('dr', 0, '#6b655b', '#a39b8d')}
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{HT.map((h, i) => <path key={i} transform={`translate(${h.x} ${h.y}) rotate(${-h.a})`} d={`M0 0h${h.l}`} stroke={i % 3 ? K : '#fff'} strokeWidth={2.4} opacity={h.o} />)}
        <path d="M0 860Q900 838 1920 866V1080H0Z" fill="#a39b8d" opacity={0.6} /><path d={hatch(4, 0, 872, 1920, 210, 26)} stroke={K} strokeWidth={3} opacity={0.22} /><path d="M0 858Q900 836 1920 864" stroke={K} strokeWidth={5} fill="none" opacity={0.7} />
        <path d="M140 900H1260L1420 1000H240Z" fill={K} opacity={0.35} />
        <rect x={190} y={190} width={700} height={700} rx={12} fill="url(#fr)" /><rect x={250} y={250} width={580} height={580} fill="url(#dk)" /><path d="M250 250L340 330V750L250 830Z" fill="#0f0d0c" /><path d="M250 830L340 750H740L830 830Z" fill="#57514a" /><path d="M740 330H340L250 250H830Z" fill="#141210" /><rect x={340} y={330} width={400} height={420} fill="#2a2622" /><path d="M250 545L340 535H740L830 545V566H250Z" fill="#8f887c" />
        <path d={hatch(8, 340, 330, 400, 200, 13)} stroke="#6b655b" strokeWidth={2.4} opacity={0.5} /><path d={hatch(9, 340, 570, 400, 180, 13)} stroke="#6b655b" strokeWidth={2.4} opacity={0.4} /><path d={hatch(10, 196, 196, 50, 690, 15)} stroke={K} strokeWidth={2.6} opacity={0.4} /><path d={hatch(11, 836, 196, 50, 690, 15)} stroke={K} strokeWidth={2.6} opacity={0.55} />
        <path d="M300 -20L620 -20L980 1000L420 1000Z" fill="url(#ry)" opacity={0.42 + 0.08 * wave(t, 1)} />
        {[jit(1, sq(190, 190, 700, 700), 3), jit(2, sq(250, 250, 580, 580), 3), jit(3, [[250, 830], [340, 750], [740, 750], [830, 830]], 2)].map((d, i) => <path key={i} d={d} stroke={K} strokeWidth={5} fill="none" opacity={0.85} strokeLinecap="round" />)}
        <g transform={`translate(0 ${dr * 0.2})`}>
          <path d={`M890 200L${1330 + dr} 120V960L890 884Z`} fill="url(#dr)" /><path d={`M${1330 + dr} 120l44 10V950l-44 10Z`} fill="#3a3530" /><path d={`M950 256L${1274 + dr} 204V868L950 826Z`} fill="#b7ae9f" /><path d={hatch(12, 956, 262, 300, 560, 17)} stroke={K} strokeWidth={2.6} opacity={0.28} />
          <path d={jit(5, [[890, 200], [1330 + 0, 120], [1330, 960], [890, 884], [890, 200]], 3) + jit(6, [[950, 256], [1274, 204], [1274, 868], [950, 826], [950, 256]], 2)} stroke={K} strokeWidth={5} fill="none" opacity={0.85} />
          <ellipse cx={1112} cy={540} rx={86} ry={104} fill="#8f887c" stroke={K} strokeWidth={6} />{[0, 1, 2].map((i) => { const a = i * 60 / 57.3 + 0.3; return <path key={i} d={`M${1112 - Math.cos(a) * 104} ${540 - Math.sin(a) * 124}L${1112 + Math.cos(a) * 104} ${540 + Math.sin(a) * 124}`} stroke={K} strokeWidth={11} strokeLinecap="round" />; })}<ellipse cx={1112} cy={540} rx={24} ry={29} fill="#d9d0bf" stroke={K} strokeWidth={6} />{[350, 540, 730].map((y) => <rect key={y} x={1318} y={y} width={78} height={34} rx={6} fill="#b7ae9f" stroke={K} strokeWidth={5} />)}
        </g>
        <g stroke="#f3eee2" strokeWidth={2.6} fill="none" opacity={0.85}>{seq(6).map((i) => { const a = i * 18 / 57.3; return <path key={i} d={`M252 252L${252 + Math.cos(a) * 270} ${252 + Math.sin(a) * 270}`} />; })}{[70, 120, 175, 235].map((R, j) => <path key={R} d={seq(6).map((i) => { const a = i * 18 / 57.3, x = 252 + Math.cos(a) * R, y = 252 + Math.sin(a) * R, b = (i - 0.5) * 18 / 57.3, q = R * 0.9 + wave(t, 2, j * 0.2) * 2; return i ? `Q${252 + Math.cos(b) * q} ${252 + Math.sin(b) * q} ${x} ${y}` : `M${x} ${y}`; }).join('')} />)}
          {seq(4).map((i) => <path key={'r' + i} d={`M828 828L${828 - 190 * Math.cos(i * 0.5)} ${828 - 190 * Math.sin(i * 0.5)}`} />)}{[60, 105, 155].map((R) => <path key={'q' + R} d={seq(4).map((i) => `${i ? 'L' : 'M'}${828 - R * Math.cos(i * 0.5)} ${828 - R * Math.sin(i * 0.5)}`).join('')} />)}</g>
        <path d={`M470 252Q${470 + wave(t, 2) * 4} ${(252 + sy) / 2} ${sx} ${sy}`} stroke="#f3eee2" strokeWidth={2.6} fill="none" />
        <g transform={`translate(${sx} ${sy}) rotate(${wave(t, 2, 0.1) * 6})`}>{[-1, 1].map((s) => [0, 1, 2, 3].map((i) => <path key={`${s}${i}`} d={`M0 ${14 + i * 4}Q${s * (30 + i * 3)} ${-22 + i * 16 + wave(t, 6, i * 0.2) * 5} ${s * (44 + (i % 2) * 8)} ${8 + i * 17 + wave(t, 6, i * 0.2) * 7}`} stroke="#0d0b0a" strokeWidth={5} fill="none" strokeLinecap="round" />))}<ellipse cy={36} rx={20} ry={25} fill="#0d0b0a" /><circle cy={9} r={13} fill="#0d0b0a" /><ellipse cx={-6} cy={28} rx={5} ry={8} fill="#8f887c" /><path d="M-13 -2L-17 -15L-5 -7L5 -7L17 -15L13 -2Z" fill="none" /></g>
        {DU.map((d, i) => { const u = fr(d.p + t), y = 60 + u * 860; return <circle key={i} cx={d.x * 0.6 + 200 + u * 260 + wave(t, 1, d.w) * 24} cy={y} r={d.s} fill="#fffaf0" opacity={Math.sin(u * Math.PI) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
