import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Rumah batu cerobong pari-pari waktu subuh: tingkap menyala bergilir, belon udara naik perlahan. Low-poly gouache. */
type V = [number, number];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`; };
// kon batu berfaset
const cone = (x: number, y: number, w: number, h: number, seed: number, L: string, D: string) => {
  const r = mulberry32(seed), rows = 6, cols = 5, P: V[][] = []; for (let j = 0; j <= rows; j++) { const v = j / rows, hw = w * (0.1 + 0.9 * Math.pow(1 - v, 0.8)) * (j === rows ? 0.35 : 1); P.push(Array.from({length: cols + 1}, (_, i) => [x + (i / cols * 2 - 1) * hw + (i && i < cols ? (r() - 0.5) * hw * 0.3 : (r() - 0.5) * hw * 0.12), y - h * v + (r() - 0.5) * h * 0.05 * (j ? 1 : 0)] as V)); }
  const o: {d: string; c: string}[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i + 1], d = P[j + 1][i], s = (i + 0.5) / cols; for (const [q, e] of [[[a, b, d], 0], [[b, c, d], 0.09]] as [V[], number][]) o.push({d: 'M' + q.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', c: mix(L, D, Math.max(0, Math.min(1, s * 0.95 + e + (r() - 0.5) * 0.22 + (1 - j / rows) * 0.06)))}); }
  return o;
};
type CN = {x: number; y: number; w: number; h: number; s: number; cap: boolean; n: number; z: number};
const CS: CN[] = [{x: 760, y: 730, w: 74, h: 250, s: 1, cap: true, n: 2, z: 1}, {x: 910, y: 744, w: 92, h: 320, s: 2, cap: false, n: 3, z: 1}, {x: 1700, y: 730, w: 100, h: 300, s: 3, cap: true, n: 3, z: 1}, {x: 1840, y: 750, w: 86, h: 230, s: 4, cap: false, n: 2, z: 1},
  {x: 1120, y: 880, w: 150, h: 500, s: 5, cap: true, n: 6, z: 2}, {x: 1370, y: 900, w: 190, h: 610, s: 6, cap: false, n: 9, z: 2}, {x: 1610, y: 890, w: 160, h: 460, s: 7, cap: true, n: 6, z: 2}, {x: 1840, y: 960, w: 170, h: 520, s: 8, cap: false, n: 5, z: 2}, {x: 930, y: 930, w: 120, h: 300, s: 9, cap: false, n: 4, z: 2}];
const GEO = CS.map((c) => cone(c.x, c.y, c.w, c.h, c.s, c.z === 1 ? '#f4c3b4' : '#ffd9b8', c.z === 1 ? '#9a86b8' : '#84608f'));
const CAPS = CS.map((c) => cone(c.x, c.y - c.h * 0.93, c.w * 0.44, c.h * 0.2, c.s + 50, '#b98a86', '#4e3a64'));
const WIN = CS.map((c) => { const r = mulberry32(c.s + 90); return Array.from({length: c.n}, (_, i) => { const v = 0.1 + (i / c.n) * 0.66 + r() * 0.03, hw = c.w * (0.1 + 0.9 * Math.pow(1 - v, 0.8)); return {x: c.x + (r() - 0.55) * hw * 1.0, y: c.y - c.h * v, s: c.z === 1 ? 0.52 : 0.9 + r() * 0.4, p: r(), door: i === 0}; }); });
const BAL = [{x: 420, y: 0.0, s: 1.15, c: ['#e8604c', '#ffd9a0'], k: 1}, {x: 690, y: 0.36, s: 0.62, c: ['#3f8fae', '#fff0d2'], k: 1}, {x: 180, y: 0.62, s: 0.8, c: ['#e0a02c', '#8a3f6a'], k: 1}, {x: 1130, y: 0.8, s: 0.42, c: ['#6b5bb0', '#ffc9b0'], k: 1}, {x: 1560, y: 0.2, s: 0.36, c: ['#d9527a', '#fff0d2'], k: 1}];
const TEX = (() => { const r = mulberry32(40); return Array.from({length: 260}, () => ({x: r() * W, y: r() * H, w: 20 + r() * 110, h: 2 + r() * 6, k: r(), o: 0.05 + r() * 0.1})); })();

const Balloon: React.FC<{b: typeof BAL[0]; t: number; i: number}> = ({b, t, i}) => {
  const u = (t + b.y) % 1, y = 1250 - u * 1440, x = b.x + 26 * wave(t, 1, b.y), burn = Math.max(0, wave(t, 5, b.y)) ** 2;
  return <g transform={`translate(${x} ${y}) scale(${b.s}) rotate(${2 * wave(t, 1, b.y + 0.2)})`}>
    {Array.from({length: 8}, (_, k) => { const a = -1 + k / 4, c = a + 0.25, q = (v: number) => Math.sin((v * Math.PI) / 2) * 92; return <path key={k} d={`M0 -112C${q(a) * 1.24} -112 ${q(a) * 1.3} -14 ${a * 22} 62H${c * 22}C${q(c) * 1.3} -14 ${q(c) * 1.24} -112 0 -112Z`} fill={mix(b.c[k % 2], '#4e3a64', Math.max(0, a) * 0.42)} />; })}
    <path d="M-62 -34C-30 -20 30 -20 62 -34" stroke="#fff" strokeWidth={7} opacity={0.55} fill="none" /><ellipse cy={40} rx={28} ry={34} fill="#ffe28a" opacity={0.25 + burn * 0.6} />
    <path d="M-20 62L-12 94M20 62L12 94M0 62V94" stroke="#4e3a64" strokeWidth={2.6} /><path d="M-15 94H15L12 116H-12Z" fill="#8a5a3c" /><path d="M-16 92H16V98H-16Z" fill="#d99a5a" />
  </g>;
};
export const M035CappadociaStone: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cdb6de'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d86c4" /><stop offset="0.4" stopColor="#cbb0da" /><stop offset="0.7" stopColor="#ffcdb6" /><stop offset="1" stopColor="#ffe6bf" /></linearGradient><radialGradient id="wg"><stop offset="0" stopColor="#ffd987" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb45a" stopOpacity="0" /></radialGradient><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeadb" stopOpacity="0" /><stop offset="0.5" stopColor="#ffeadb" stopOpacity="0.8" /><stop offset="1" stopColor="#ffeadb" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {/* poligon awan */}
        {[[300, 170, 1], [960, 110, 1.3], [1620, 230, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} opacity={0.6}><path d="M-170 20L-90 -14L-20 -34L60 -18L160 14L40 28Z" fill="#fff0ea" /><path d="M-170 20L-90 -14L-20 22Z" fill="#ffdcd0" /><path d="M60 -18L160 14L40 28Z" fill="#e3c4dc" /></g>)}
        {/* mesa jauh */}
        <path d="M0 640L120 560L260 556L330 600L470 590L560 530L820 524L900 590L1080 600L1200 540L1500 536L1580 580L1760 570L1920 520V800H0Z" fill="#c3a3c9" /><path d="M560 530L820 524L900 590L700 640ZM1200 540L1500 536L1460 640L1290 620ZM120 560L260 556L240 640Z" fill="#dfb6c6" opacity={0.75} />
        {BAL.filter((b) => b.s < 0.5).map((b, i) => <Balloon key={i} b={b} t={t} i={i} />)}
        <path d="M0 720L200 660L420 700L640 650L900 710L1200 670L1500 720L1920 660V1080H0Z" fill="#a98ab6" /><path d="M200 660L420 700L300 780ZM640 650L900 710L720 800ZM1200 670L1500 720L1330 800Z" fill="#c39cba" opacity={0.75} />
        {[1, 2].map((z) => <g key={z}>
          {z === 2 && <rect y={650} width={W} height={150} fill="url(#ms)" opacity={0.75 + 0.15 * wave(t, 1)} />}
          {z === 2 && <path d="M560 960L760 850L1000 880L1300 840L1600 870L1920 830V1080H560Z" fill="#8c6a92" />}
          {CS.map((c, i) => c.z === z && <g key={i}><path d={`M${c.x - c.w * 0.9} ${c.y - 6}H${c.x + c.w * 1.7}L${c.x + c.w * 0.9} ${c.y + 18}Z`} fill="#4e3a64" opacity={0.3} />{GEO[i].map((g, k) => <path key={k} d={g.d} fill={g.c} stroke={g.c} strokeWidth={1.2} />)}{c.cap && CAPS[i].map((g, k) => <path key={k} d={g.d} fill={g.c} stroke={g.c} strokeWidth={1.2} />)}
            {WIN[i].map((w, k) => { const on = 0.1 + 0.9 * Math.min(1, pulse(t, w.p, 0.2) * 1.4); return <g key={k} transform={`translate(${w.x} ${w.y}) scale(${w.s})`}><circle r={74} cy={-12} fill="url(#wg)" opacity={on} />{w.door ? <><path d="M-21 24V-22C-21 -44 21 -44 21 -22V24Z" fill="#5a3f66" /><path d="M-15 24V-20C-15 -36 15 -36 15 -20V24Z" fill={mix('#6b4a6e', '#ffe08c', on)} /><path d="M0 -32V24" stroke="#5a3f66" strokeWidth={4} /></> : <><path d="M-15 12V-16C-15 -32 15 -32 15 -16V12Z" fill="#5a3f66" /><path d="M-10 8V-14C-10 -25 10 -25 10 -14V8Z" fill={mix('#6b4a6e', '#ffe08c', on)} /><path d="M-19 12H19V18H-19Z" fill="#f6cfae" /></>}</g>; })}
          </g>)}
        </g>)}
        {/* tangga + lereng depan */}
        <path d="M0 960L240 890L520 930L760 900L1080 960L1420 930L1700 990L1920 950V1080H0Z" fill="#6b4c7c" /><path d="M240 890L520 930L380 1040ZM760 900L1080 960L860 1050ZM1420 930L1700 990L1500 1060Z" fill="#85628f" opacity={0.8} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${1250 - i * 26} ${914 + i * 17}h${66 + i * 5}l-10 15h-${66 + i * 5}Z`} fill={mix('#ffd9b8', '#84608f', i / 11)} />)}
        {BAL.filter((b) => b.s >= 0.5).map((b, i) => <Balloon key={i} b={b} t={t} i={i} />)}
        {/* poplar/semak faset depan */}
        {[[90, 1000, 1.2], [560, 1030, 0.9], [640, 1050, 1.1], [1760, 1050, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) skewX(${2 * wave(t, 1, i * 0.3)})`}><path d="M0 30L-34 -30L-20 -110L0 -170Z" fill="#6f8f86" /><path d="M0 30L34 -30L20 -110L0 -170Z" fill="#3f5a6b" /></g>)}
        {TEX.map((q, i) => <ellipse key={i} cx={q.x} cy={q.y} rx={q.w} ry={q.h} fill={q.k > 0.5 ? '#fff' : '#4e3a64'} opacity={q.o * 0.7} />)}
      </svg>
    </AbsoluteFill>
  );
};
