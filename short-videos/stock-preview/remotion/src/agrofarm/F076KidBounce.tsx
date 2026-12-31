import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Anak kambing plastisin melompat dari satu gelendong kayu ke yang berikut; enam lompatan setiap loop, susunan berpusing penuh. */
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const r = mulberry32(76);
const PX = [-230, 246, 722, 1198, 1674, 2150], PY = [800, 780, 690, 800, 720, 800];
type K = {a: string; b: string; c: string; spot?: string};
const KIDS: K[] = [{a: '#fff6e8', b: '#efd9bd', c: '#c7a27c'}, {a: '#d98a55', b: '#b9683a', c: '#7e4024', spot: '#fff1dc'}, {a: '#8d8a96', b: '#6c6876', c: '#45424f', spot: '#f3eee6'}, {a: '#fbe3c0', b: '#e9bf8b', c: '#b98653', spot: '#a8603a'}, {a: '#f4efe6', b: '#dccfbe', c: '#a8937d', spot: '#5b5663'}, {a: '#b56a43', b: '#94502f', c: '#5f2f1c'}];
const PRINT = (cx: number, cy: number, s: number, n = 6) => Array.from({length: n}, (_, i) => `M${cx - s * (0.3 + i * 0.12)} ${cy + s * 0.2}A${s * (0.3 + i * 0.12)} ${s * (0.24 + i * 0.1)} 0 0 1 ${cx + s * (0.3 + i * 0.12)} ${cy + s * 0.1}`).join('');
const DENT = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 20 + r() * 60, a: r() * 360}));
const TUFT = Array.from({length: 26}, (_, i) => ({x: i * 78 - 20 + r() * 40, y: 1020 + r() * 60, s: 0.7 + r() * 0.8, c: i % 3}));

const Clay: React.FC<{d: string; f: string; sh?: string}> = ({d, f}) => <g><path d={d} fill={`url(#${f})`} /><path d={d} fill="url(#hi)" /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={3} transform="translate(-1.5 -2)" /></g>;
const Kid: React.FC<{i: number; air: number; vy: number; t: number}> = ({i, air, vy, t}) => {
  const k = KIDS[i], f = `k${i}`, tuck = air * 26, ear = vy * 26 + wave(t, 5, i * 0.17) * 5;
  const leg = (x: number, d: number, bk?: boolean) => <g transform={`rotate(${d * air} ${x} 40)`}><path d={`M${x - 19} 20C${x - 22} 60 ${x - 20} ${96 - tuck} ${x - 18} ${118 - tuck}H${x + 18}C${x + 20} ${96 - tuck} ${x + 22} 60 ${x + 19} 20Z`} fill={bk ? k.b : `url(#${f})`} /><path d={`M${x - 20} ${108 - tuck}H${x + 20}V${128 - tuck}Q${x} ${136 - tuck} ${x - 20} ${128 - tuck}Z`} fill="#4a3a3a" /></g>;
  return (
    <g>
      {leg(-62, 34, true)}{leg(74, -40, true)}
      <g transform={`rotate(${-30 + wave(t, 6, i * 0.2) * 20} -112 -20)`}><Clay d={sp([[-104, -18], [-124, -50], [-122, -78], [-104, -74], [-92, -34]])} f={f} /></g>
      <Clay d={sp([[-124, 0], [-112, -48], [-50, -66], [30, -64], [92, -50], [118, -4], [100, 44], [30, 60], [-60, 58], [-112, 40]])} f={f} />
      {k.spot && <g fill={k.spot} opacity={0.95}><path d={sp([[-80, -40], [-30, -58], [4, -34], [-14, 4], [-62, 8], [-90, -10]])} /><path d={sp([[40, 10], [74, 2], [84, 30], [56, 46], [34, 34]])} /></g>}
      <path d={PRINT(-20, 6, 60)} stroke={k.c} strokeWidth={1.8} opacity={0.3} fill="none" />
      {leg(-88, 40)}{leg(48, -46)}
      <g transform={`rotate(${-vy * 12} 90 -50)`}>
        <Clay d={sp([[70, -20], [78, -80], [112, -120], [148, -104], [140, -50], [112, 0]])} f={f} />
        {[0, 14].map((q) => <path key={q} d={`M${122 + q} -168q-14 -20 ${-22} -44q20 -2 ${38} 38Z`} fill="#8a6b52" stroke="#5f4636" strokeWidth={2} />)}
        <Clay d={sp([[92, -120], [98, -166], [136, -184], [178, -170], [214, -140], [222, -112], [200, -92], [158, -86], [112, -90]])} f={f} />
        {k.spot && <path d={sp([[128, -182], [164, -174], [206, -144], [196, -132], [156, -148], [126, -160]])} fill={k.spot} />}
        <path d={sp([[196, -128], [220, -124], [226, -108], [206, -94], [190, -102]])} fill="#f0b6a4" /><ellipse cx={217} cy={-114} rx={4} ry={3} fill="#7a3f3a" /><path d="M208 -98Q190 -92 176 -100" stroke="#7a4a3a" strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={164} cy={-140} r={11} fill="#221814" /><circle cx={161} cy={-144} r={4} fill="#fff" />
        <g transform={`rotate(${ear} 112 -150)`}><Clay d={sp([[118, -160], [92, -156], [56, -130], [46, -104], [66, -100], [98, -116], [120, -140]])} f={f} /><path d={sp([[106, -148], [86, -142], [62, -118], [66, -110], [94, -126]])} fill="#eeb0a0" opacity={0.8} /></g>
      </g>
    </g>
  );
};
const ease = (u: number) => u * u * (3 - 2 * u);

export const F076KidBounce: React.FC = () => {
  const t = useT(), h = t * 6, n0 = Math.floor(h);
  return (
    <AbsoluteFill style={{background: '#a9dbe8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ccfe2" /><stop offset="1" stopColor="#fbe9d2" /></linearGradient>
          <radialGradient id="hi" cx="0.32" cy="0.18" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="0.75" stopColor="#3a1c10" stopOpacity="0" /><stop offset="1" stopColor="#3a1c10" stopOpacity="0.32" /></radialGradient>
          {KIDS.map((k, i) => <linearGradient key={i} id={`k${i}`} x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor={k.a} /><stop offset="0.6" stopColor={k.b} /><stop offset="1" stopColor={k.c} /></linearGradient>)}
          {[['h1', '#a8d68a', '#6fae62'], ['h2', '#8cc56c', '#4f9450'], ['h3', '#74b258', '#3b7a40'], ['wd', '#f0b878', '#a5663a'], ['we', '#ffd9a2', '#c98a54'], ['cl', '#ffffff', '#dfeaf0']].map(([i, a, b]) => <linearGradient key={i} id={i} x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {DENT.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.s} ry={d.s * 0.5} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill={i % 2 ? '#fff' : '#3f7f96'} opacity={0.05} />)}
        {[[330, 190, 1.2, 0], [1040, 120, 0.85, 0.4], [1620, 230, 1.05, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y + wave(t, 2, p) * 6}) scale(${s})`}>{[[-90, 14, 52], [-34, -18, 66], [44, -12, 60], [98, 16, 46], [4, 24, 60]].map(([a, b, q], k) => <g key={k}><circle cx={a} cy={b} r={q} fill="url(#cl)" /><circle cx={a} cy={b} r={q} fill="url(#hi)" opacity={0.5} /></g>)}</g>)}
        <Clay d={sp([[-80, 1200], [-80, 660], [220, 590], [620, 680], [1020, 600], [1460, 670], [2000, 580], [2000, 1200]])} f="h1" />
        {[140, 520, 940, 1440, 1800].map((x, i) => <g key={x} transform={`translate(${x} ${660 + (i % 2) * 20}) rotate(${wave(t, 1, i * 0.2) * 2})`}><rect x={-11} y={-60} width={22} height={90} rx={9} fill="#a5663a" /><g><circle cy={-110} r={66} fill="url(#h2)" /><circle cx={-40} cy={-76} r={44} fill="url(#h2)" /><circle cx={42} cy={-80} r={46} fill="url(#h2)" /><circle cy={-110} r={66} fill="url(#hi)" /></g></g>)}
        <Clay d={sp([[-80, 1200], [-80, 800], [300, 760], [760, 810], [1240, 770], [1640, 820], [2000, 770], [2000, 1200]])} f="h2" />
        {/* gelendong kayu */}
        {PX.map((x, i) => { const y = PY[i], land = Math.max(0, 1 - Math.abs(((h % 1) + 1 - 0.86) % 1) * 9) * 6; return (
          <g key={i}><ellipse cx={x + 24} cy={1008} rx={170} ry={26} fill="#254a26" opacity={0.35} />
            <g transform={`translate(0 ${land})`}><rect x={x - 84} y={y + 30} width={168} height={970 - y - 20} fill="url(#wd)" />{[-56, -28, 0, 28, 56].map((q) => <path key={q} d={`M${x + q} ${y + 40}V970`} stroke="#8a4f2c" strokeWidth={5} opacity={0.5} />)}
              <path d={`M${x - 146} ${y + 14}V${y + 40}A146 34 0 0 0 ${x + 146} ${y + 40}V${y + 14}Z`} fill="url(#wd)" /><ellipse cx={x} cy={y + 14} rx={146} ry={34} fill="url(#we)" /><ellipse cx={x} cy={y + 14} rx={104} ry={23} fill="none" stroke="#b87a48" strokeWidth={4} opacity={0.6} /><ellipse cx={x} cy={y + 14} rx={62} ry={13} fill="none" stroke="#b87a48" strokeWidth={4} opacity={0.6} /><ellipse cx={x} cy={y + 14} rx={22} ry={6} fill="#7a4628" /></g>
            <path d={`M${x - 146} 966V990A146 34 0 0 0 ${x + 146} 990V966A146 34 0 0 1 ${x - 146} 966Z`} fill="url(#wd)" /></g>); })}
        {/* anak kambing */}
        {KIDS.map((_, i) => {
          const pos = (i + n0) % 6, nx = (pos + 1) % 6, lag = pos * 0.035, u = Math.max(0, Math.min(1, ((h % 1) - 0.22 - lag) / 0.5)), e = u, a = Math.sin(Math.PI * u);
          const pre = Math.max(0, 1 - Math.abs((h % 1) - 0.17 - lag) / 0.12), post = Math.max(0, 1 - Math.abs((h % 1) - 0.78 - lag) / 0.1), sq = 1 - 0.22 * pre - 0.2 * post + 0.1 * a;
          const wrap = nx === 0, x = PX[pos] + ((wrap ? 2626 : PX[nx]) - PX[pos]) * e, y = PY[pos] + (PY[nx] - PY[pos]) * ease(u) - a * 250, vy = Math.cos(Math.PI * u) * (u > 0 && u < 1 ? 1 : 0);
          return <g key={i}><ellipse cx={x} cy={(u < 0.5 ? PY[pos] : PY[nx]) + 16} rx={104 * (1 - a * 0.5)} ry={17 * (1 - a * 0.5)} fill="#5f2f18" opacity={(u < 0.5 ? Math.max(0, 0.35 - u * 4) : Math.max(0, 0.35 - (1 - u) * 4))} /><g transform={`translate(${x} ${y + 14}) rotate(${-vy * 13}) scale(${1.06 * (2 - sq)} ${1.06 * sq}) translate(0 -128)`}><Kid i={i} air={a} vy={vy} t={t} /></g></g>;
        })}
        <Clay d={sp([[-80, 1200], [-80, 1040], [320, 1020], [820, 1046], [1300, 1024], [1720, 1050], [2000, 1024], [2000, 1200]])} f="h3" />
        {TUFT.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y + 14}) scale(${q.s}) rotate(${wave(t, 2, i * 0.09) * 5})`}>{q.c ? <path d="M-22 10C-24 -20 -34 -34 -30 -44C-14 -36 -8 -20 -6 0C-6 -30 -4 -54 6 -60C16 -46 14 -20 12 0C18 -20 28 -32 38 -32C36 -14 28 0 24 10Z" fill="url(#h1)" /> : <g><path d="M0 10V-40" stroke="#3b7a40" strokeWidth={8} strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 15} cy={-46 + Math.sin((a * Math.PI) / 180) * 15} r={11} fill={i % 2 ? '#ffb1b8' : '#fff'} />)}<circle cy={-46} r={9} fill="#f7c04a" /></g>}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
