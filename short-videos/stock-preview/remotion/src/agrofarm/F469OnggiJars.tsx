import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: tempayan tanah liat memeram kicap dan taucu di halaman bukit; penutup terangkat, wap keluar bergilir. */
const RND = mulberry32(469);
const wob = (seed: number, pts: [number, number][], j: number) => { const r = mulberry32(seed), p = pts.map(([x, y]) => [x + (r() - 0.5) * j, y + (r() - 0.5) * j]); let d = `M${(p[0][0] + p[p.length - 1][0]) / 2} ${(p[0][1] + p[p.length - 1][1]) / 2}`; for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length]; d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + n[0]) / 2).toFixed(1)} ${((p[i][1] + n[1]) / 2).toFixed(1)}`; } return d + 'Z'; };
const ridge = (y: number, a: number, seed: number): [number, number][] => { const r = mulberry32(seed), n = 16; return [...Array.from({length: n + 1}, (_, i) => [-80 + (i / n) * 2080, y - a * (0.5 + 0.5 * Math.sin(i * 1.3 + seed)) - r() * a * 0.5] as [number, number]), [2000, 1200], [-80, 1200]]; };
const Wash: React.FC<{pts: [number, number][]; c: string; s: number; o?: number; j?: number}> = ({pts, c, s, o = 0.4, j = 26}) => <g>{[0, 1, 2].map((k) => <path key={k} d={wob(s + k * 7, pts, j * (1 + k * 0.5))} fill={c} opacity={o} />)}<path d={wob(s, pts, j)} fill="none" stroke={c} strokeWidth={3.5} opacity={0.5} /></g>;
type J = {x: number; y: number; s: number; p: number; c: number; k: number};
const JARS: J[] = [];
[[640, 0.5, 9, 330, 190], [745, 0.7, 7, 250, 262], [900, 1.02, 5, 160, 400]].forEach(([y, s, n, x0, dx], r) => { for (let i = 0; i < n; i++) JARS.push({x: x0 + i * dx + (RND() - 0.5) * 30, y: y + (RND() - 0.5) * 14, s: s * (0.9 + RND() * 0.2), p: RND(), c: Math.floor(RND() * 3), k: r * 10 + i}); });
const COL = [['#8a4b2f', '#5a2c22', '#d99a6a'], ['#6f4438', '#3f2528', '#c08a74'], ['#9c5a34', '#66321f', '#e8b07a']];
const body: [number, number][] = [[-60, -210], [-118, -170], [-140, -90], [-112, -22], [-74, 0], [0, 6], [74, 0], [112, -22], [140, -90], [118, -170], [60, -210], [0, -214]];
const Jar: React.FC<{j: J; t: number}> = ({j, t}) => {
  const [c, d, h] = COL[j.c], cy = (t * 1 + j.p) % 1, lift = Math.max(0, Math.sin(Math.PI * Math.min(1, cy / 0.42))) * 34 * (cy < 0.42 ? 1 : 0), tilt = lift * 0.22 * (j.k % 2 ? 1 : -1) + (cy < 0.42 ? 1.6 * wave(t, 12, j.p) * (lift / 34) : 0);
  return (
    <g transform={`translate(${j.x} ${j.y}) scale(${j.s})`}>
      <path d={wob(j.k, [[-150, -6], [-60, -22], [90, -20], [230, 4], [190, 26], [30, 30], [-110, 20]], 12)} fill="#33416b" opacity={0.34} />
      <path d={wob(j.k + 3, body, 7)} fill={c} opacity={0.92} /><path d={wob(j.k + 9, body, 12)} fill={c} opacity={0.4} />
      <path d={wob(j.k + 5, [[20, -206], [70, -200], [120, -165], [138, -90], [108, -20], [70, 0], [10, 2], [60, -60], [74, -130]], 9)} fill={d} opacity={0.62} />
      <path d={wob(j.k + 6, [[-96, -160], [-70, -170], [-74, -120], [-92, -70], [-112, -88]], 6)} fill={h} opacity={0.8} /><path d="M-76 -150C-90 -124 -94 -104 -92 -88" stroke="#fff3e2" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
      <path d="M-134 -110C-80 -92 70 -92 136 -112M-128 -128C-70 -112 70 -112 128 -130" stroke={d} strokeWidth={4} fill="none" opacity={0.55} /><path d={`M-60 -52C-40 -76 -20 -34 0 -56C20 -78 40 -36 60 -58`} stroke={h} strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />
      <ellipse cy={-210} rx={62} ry={15} fill="#2a1517" /><ellipse cy={-206} rx={50} ry={9} fill="#7a3320" opacity={0.75} />
      {cy < 0.75 && Array.from({length: 5}, (_, i) => { const q = Math.min(1, Math.max(0, (cy - 0.06 - i * 0.05) / 0.5)); return <path key={i} transform={`translate(${(i - 2) * 17 + 24 * q * wave(t, 2, i * 0.2 + j.p)} ${-222 - q * 190}) scale(${0.4 + q * 1.5})`} d="M-26 6C-34 -12 -14 -26 0 -20C16 -30 36 -12 26 6C14 18 -16 18 -26 6Z" fill="#fffdf8" opacity={0.62 * Math.sin(Math.PI * q)} />; })}
      <g transform={`translate(0 ${-216 - lift}) rotate(${tilt})`}><path d={wob(j.k + 2, [[-88, 4], [-78, -14], [-40, -26], [0, -30], [40, -26], [78, -14], [88, 4], [40, 14], [-40, 14]], 5)} fill={c} /><path d={wob(j.k + 4, [[10, -26], [44, -24], [80, -12], [86, 4], [40, 12], [20, 0]], 5)} fill={d} opacity={0.6} /><path d="M-58 -12C-40 -20 -22 -22 -4 -23" stroke="#fff3e2" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.65} /><ellipse cy={-32} rx={15} ry={8} fill={d} /></g>
    </g>
  );
};
const PET = Array.from({length: 22}, () => ({x: RND() * 2100 - 60, p: RND(), k: 1 + Math.floor(RND() * 2), s: 0.7 + RND() * 0.7, d: RND()}));
const SPL = Array.from({length: 60}, () => [RND() * W, RND() * H, 1 + RND() * 5, RND()] as const);

export const F469OnggiJars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbf7ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="pap" width="120" height="120" patternUnits="userSpaceOnUse">{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 47.7) % 120} cy={(i * 83.3) % 120} r={1 + (i % 3) * 0.6} fill={i % 2 ? '#8c7b66' : '#fff'} opacity={0.13} />)}</pattern>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb7cf" stopOpacity="0.75" /><stop offset="0.6" stopColor="#f5d7c4" stopOpacity="0.6" /><stop offset="1" stopColor="#fbf7ee" stopOpacity="0" /></linearGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf7ee" stopOpacity="0" /><stop offset="0.5" stopColor="#fbf7ee" stopOpacity="0.85" /><stop offset="1" stopColor="#fbf7ee" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={620} fill="url(#sk)" />
        {[[260, 130, 0], [1180, 90, 0.4], [1640, 210, 0.7]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y})`}>{[0, 1, 2].map((k) => <path key={k} d={wob(i * 5 + k, [[-200, 20], [-130, -30], [-40, -20], [30, -60], [120, -30], [220, 0], [150, 36], [-60, 40]], 34)} fill="#fff" opacity={0.42} />)}</g>)}
        <Wash pts={ridge(420, 170, 3)} c="#8ea7c4" s={11} o={0.3} /><Wash pts={ridge(500, 120, 7)} c="#6e92a0" s={12} o={0.34} />
        <rect y={440} width={W} height={120} fill="url(#mist)" transform={`translate(0 ${8 * wave(t, 1)})`} />
        <Wash pts={ridge(570, 60, 5)} c="#7d9a72" s={13} o={0.4} />
        {/* tembok batu + bumbung */}
        <Wash pts={[[-60, 480], [200, 440], [420, 474], [440, 500], [-60, 520]]} c="#3e4a63" s={21} o={0.55} j={10} /><Wash pts={[[-60, 510], [390, 500], [390, 620], [-60, 640]]} c="#e3c8a2" s={22} o={0.5} j={8} />{[60, 190, 310].map((x) => <path key={x} d={wob(x, [[x - 34, 530], [x + 34, 528], [x + 34, 604], [x - 34, 606]], 5)} fill="#f6e6c4" stroke="#7a5236" strokeWidth={5} opacity={0.85} />)}
        <Wash pts={[[-80, 600], [500, 590], [1100, 604], [2000, 590], [2000, 1160], [-80, 1160]]} c="#d8bd96" s={31} o={0.4} /><Wash pts={[[-80, 800], [600, 780], [1300, 800], [2000, 770], [2000, 1160], [-80, 1160]]} c="#b99b7a" s={32} o={0.22} />
        {Array.from({length: 46}, (_, i) => <path key={i} d={wob(i + 60, [[-26, 0], [-8, -9], [20, -5], [28, 5], [0, 10]], 7)} transform={`translate(${(i * 217) % W} ${640 + ((i * 97) % 420)}) scale(${0.5 + ((i * 97) % 420) / 420})`} fill="#8b745f" opacity={0.2} />)}
        {JARS.sort((a, b) => a.y - b.y).map((j) => <Jar key={j.k} j={j} t={t} />)}
        {/* dahan bunga kanan atas */}
        <g transform={`rotate(${1.2 * wave(t, 1)} 1940 80)`}><path d="M1950 60C1820 90 1700 150 1580 160C1520 164 1470 190 1430 220M1760 118C1720 170 1690 200 1640 230M1660 148C1620 120 1580 90 1530 84" stroke="#5a3a34" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} />{Array.from({length: 34}, (_, i) => { const u = i / 34, x = 1900 - u * 470 + ((i * 37) % 50) - 25, y = 80 + u * 140 + ((i * 61) % 90) - 45; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50}) scale(${0.8 + (i % 4) * 0.14})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-13} rx={9.5} ry={13} transform={`rotate(${a})`} fill={i % 3 ? '#f3a9b4' : '#fbd3d6'} opacity={0.75} />)}<circle r={4.5} fill="#c4475d" opacity={0.8} /></g>; })}</g>
        {PET.map((p, i) => { const q = (p.p + t * p.k) % 1; return <path key={i} transform={`translate(${p.x + 90 * wave(t, 1, p.d)} ${-30 + q * 1140}) rotate(${360 * (p.d + t * 2)}) scale(${p.s})`} d="M0 -12C9 -8 10 6 0 12C-10 6 -9 -8 0 -12Z" fill="#ee94a4" opacity={0.75} />; })}
        {SPL.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#6e92a0' : '#b36a4a'} opacity={0.05 + o * 0.1} />)}
        <rect width={W} height={H} fill="url(#pap)" />
      </svg>
    </AbsoluteFill>
  );
};
