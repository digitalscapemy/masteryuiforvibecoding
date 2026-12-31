import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buku cerita pensel warna: baldi ceri diturun naikkan dengan takal pada dahan, tangga bersandar. Ruang teks kanan. */
const hatch = (seed: number, n: number, f: (r: () => number) => [number, number, number] | null, c: string[], w = 3, a = -0.9) => { const r = mulberry32(seed), by: Record<string, string> = {}; for (let i = 0; i < n; i++) { const q = f(r); if (!q) continue; const [x, y, l] = q, k = c[Math.floor(r() * c.length)], an = a + (r() - 0.5) * 0.35; by[k] = (by[k] ?? '') + `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(an) * l).toFixed(1)} ${(Math.sin(an) * l).toFixed(1)}`; } return Object.entries(by).map(([k, d]) => <path key={k + seed} d={d} stroke={k} strokeWidth={w} strokeLinecap="round" fill="none" opacity={0.6} />); };
const CLUMP = [[520, 250, 250, 165], [300, 330, 190, 140], [760, 330, 200, 145], [430, 420, 210, 110], [660, 200, 190, 120], [380, 210, 180, 120]];
const inC = (x: number, y: number) => CLUMP.some(([a, b, c, d]) => ((x - a) / c) ** 2 + ((y - b) / d) ** 2 < 1);
const Leaves = CLUMP.map(([a, b, c, d], i) => <g key={i}>{hatch(i + 10, 260, (r) => { const q = r() * TAU, m = Math.sqrt(r()); return [a + Math.cos(q) * m * c, b + Math.sin(q) * m * d, 18 + r() * 22]; }, ['#3f7a3e', '#6aa04a', '#94c05a', '#2c5f3a', '#b8d470'], 5)}</g>);
const CH = (() => { const r = mulberry32(6), o: number[][] = []; while (o.length < 58) { const x = 130 + r() * 820, y = 130 + r() * 380; if (inC(x, y) && o.every((q) => Math.hypot(q[0] - x, q[1] - y) > 40)) o.push([x, y, r()]); } return o; })();
const Cherry: React.FC<{x: number; y: number; s?: number; sw?: number}> = ({x, y, s = 1, sw = 0}) => <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`}><path d="M0 -26C-2 -14 -8 -8 -10 0M0 -26C4 -14 10 -6 12 4" stroke="#4f6b2c" strokeWidth={3} fill="none" /><circle cx={-10} cy={9} r={12} fill="#d2323c" /><circle cx={13} cy={13} r={12} fill="#b8202e" /><path d="M-18 15l9 6M-14 19l7 -14M6 20l11 3M10 23l9 -14" stroke="#7a1220" strokeWidth={2} opacity={0.6} /><circle cx={-14} cy={4} r={3.4} fill="#ffd2cc" /><circle cx={9} cy={8} r={3.4} fill="#ffd2cc" /></g>;

export const F143OrchardPulley: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), e = u * u * (3 - 2 * u), PX = 812, PY = 470, by = 560 + e * 300, cw = 850 - e * 270, rot = (e * 300) / 34; // rad roda takal
  const sway = wave(t, 2) * 2.2 * Math.sin(TAU * t) ** 2;
  return (
    <AbsoluteFill style={{background: '#fbf3df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="pp" width="180" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 150}, (_, i) => <circle key={i} cx={(i * 71.3) % 180} cy={(i * 43.9) % 180} r={0.8 + (i % 4) * 0.35} fill={i % 2 ? '#fff' : '#a88a5a'} opacity={i % 2 ? 0.6 : 0.16} />)}</pattern></defs>
        <rect width={W} height={H} fill="#fbf3df" />
        {hatch(1, 620, (r) => { const x = r() * W, y = r() * 640; return r() < 1 - y / 700 ? [x, y, 40 + r() * 60] : null; }, ['#a8d4e4', '#c4e4ee', '#8cc4dc'], 6, -0.5)}
        {/* awan */}
        {[[1260, 190, 1, 0], [1650, 300, 0.75, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y}) scale(${s})`}><path d="M-150 30C-180 -10 -120 -40 -90 -26C-70 -76 0 -80 20 -44C50 -70 110 -56 108 -18C150 -20 160 24 130 34C40 50 -90 48 -150 30Z" fill="#fffdf6" stroke="#8cb4c8" strokeWidth={4} strokeDasharray="34 7 60 5" /><path d="M-90 20q40 14 84 6M10 10q40 12 84 4" stroke="#b8d8e4" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        {/* bukit */}
        <path d={`M0 760C300 680 640 720 960 740C1300 690 1620 700 ${W} 760V${H}H0Z`} fill="#cfe0a0" />{hatch(2, 460, (r) => [r() * W, 770 + r() * 90, 26 + r() * 34], ['#a8c878', '#8cb464', '#dcea b0'.replace(' ', '')], 5, -0.35)}
        {[[1180, 742, 0.8], [1330, 726, 0.6], [1500, 722, 0.85], [1690, 736, 0.7], [1830, 752, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 0L-4 -50H5L8 0Z" fill="#8a6242" /><circle cy={-78} cx={wave(t, 1, i / 5) * 3} r={46} fill="#8cb85a" />{[[-20, -90], [12, -100], [20, -66], [-14, -58]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={6} fill="#d2323c" />)}<path d="M-30 -60l20 -34M-12 -50l28 -48M8 -48l24 -40" stroke="#4f8a42" strokeWidth={4} strokeLinecap="round" opacity={0.6} /></g>)}
        <path d={`M0 880C500 850 1400 900 ${W} 870V${H}H0Z`} fill="#a8cc6c" />{hatch(3, 900, (r) => [r() * W, 900 + r() * 180, 20 + r() * 34], ['#7aac4a', '#5f9440', '#c4dc80'], 5, -1.3)}
        <ellipse cx={540} cy={960} rx={420} ry={34} fill="#4f7a3a" opacity={0.45} />
        {/* batang */}
        <path d="M430 970C470 900 480 760 470 640C460 560 400 500 340 430L372 412C430 470 480 510 510 560C530 500 540 440 536 360H580C584 450 580 520 590 560C640 500 720 474 860 452L862 480C760 500 660 540 624 640C606 740 620 900 668 970C600 950 500 950 430 970Z" fill="#9a6a44" stroke="#5a3a26" strokeWidth={5} strokeDasharray="90 6 50 4" />{hatch(4, 170, (r) => [476 + r() * 136, 560 + r() * 390, 30 + r() * 40], ['#6b4630', '#c4946a', '#5a3a26'], 4, 1.45)}
        <g transform={`translate(${wave(t, 1) * 4} 0)`}>{CLUMP.map(([a, b, c, d], i) => <ellipse key={i} cx={a} cy={b} rx={c * 1.02} ry={d * 1.04} fill={i % 2 ? '#7fb050' : '#6a9e48'} />)}{Leaves}</g>
        {CH.map((c, i) => <Cherry key={i} x={c[0] + wave(t, 1) * 4} y={c[1]} sw={wave(t, 2, c[2]) * 9} s={0.95} />)}
        {/* tangga */}
        <g><path d="M170 976L372 470M262 976L446 476" stroke="#5a3a26" strokeWidth={21} strokeLinecap="round" /><path d="M170 976L372 470M262 976L446 476" stroke="#d8a86a" strokeWidth={14} strokeLinecap="round" />{Array.from({length: 8}, (_, i) => { const k = 0.07 + i * 0.122, a = [170 + 202 * k, 976 - 506 * k], b = [262 + 184 * k, 976 - 500 * k]; return <g key={i}><path d={`M${a}L${b}`} stroke="#5a3a26" strokeWidth={16} strokeLinecap="round" /><path d={`M${a}L${b}`} stroke="#ecc48a" strokeWidth={9} strokeLinecap="round" /></g>; })}</g>
        {/* takal */}
        <path d={`M${PX} 452V${PY + 16}`} stroke="#4a4a52" strokeWidth={9} /><path d={`M${PX - 34} ${PY + 26}V${cw - 40}`} stroke="#b8935a" strokeWidth={7} /><path d={`M${PX + 34} ${PY + 26}V${by - 74}`} stroke="#b8935a" strokeWidth={7} /><path d={`M${PX - 34} ${PY + 26}V${cw - 40}M${PX + 34} ${PY + 26}V${by - 74}`} stroke="#7a5a30" strokeWidth={7} strokeDasharray="3 11" strokeDashoffset={0} />
        <g transform={`translate(${PX} ${PY + 26})`}><circle r={39} fill="#c8503a" stroke="#4a2a22" strokeWidth={5} /><g transform={`rotate(${(rot * 180) / Math.PI})`}>{[0, 60, 120].map((a) => <path key={a} d="M-31 0H31" stroke="#f4d8b0" strokeWidth={7} transform={`rotate(${a})`} />)}</g><path d="M-34 0A34 34 0 0 1 34 0" stroke="#b8935a" strokeWidth={8} fill="none" /><circle r={9} fill="#4a4a52" /></g>
        {/* pemberat: guni */}
        <g transform={`translate(${PX - 34} ${cw}) rotate(${-sway})`}><path d="M-14 -42C-30 -30 -40 0 -40 30C-40 54 -22 60 0 60C22 60 40 54 40 30C40 0 30 -30 14 -42Z" fill="#dcc090" stroke="#6b4a2a" strokeWidth={5} /><path d="M-17 -40H17" stroke="#c8503a" strokeWidth={9} strokeLinecap="round" /><path d="M-26 10l18 -34M-20 36l34 -60M2 44l26 -46M-24 -2l6 -10" stroke="#a8804a" strokeWidth={4} strokeLinecap="round" opacity={0.6} /></g>
        {/* baldi */}
        <g transform={`translate(${PX + 34} ${by - 76}) rotate(${sway})`}><path d="M-50 76C-46 10 -10 0 0 0C10 0 46 10 50 76" stroke="#5a5a62" strokeWidth={6} fill="none" />{[[-34, 66], [-12, 56], [12, 60], [34, 68], [0, 72], [-22, 78], [24, 80], [-4, 44]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill={i % 2 ? '#d2323c' : '#b8202e'} stroke="#7a1220" strokeWidth={2.4} /><circle cx={x - 5} cy={y - 5} r={4} fill="#ffd2cc" /></g>)}<path d="M-56 76H56L42 158C20 168 -20 168 -42 158Z" fill="#7fb4c4" stroke="#2f5a6c" strokeWidth={5} strokeLinejoin="round" /><path d="M14 82H50L38 154C28 158 18 160 8 160Z" fill="#4f8a9c" opacity={0.6} /><path d="M-44 90l10 58M-30 90l8 62" stroke="#d0ecf2" strokeWidth={5} strokeLinecap="round" /><path d="M-58 76H58" stroke="#2f5a6c" strokeWidth={11} strokeLinecap="round" /></g>
        {/* peti ceri + bunga */}
        <g transform="translate(990 880)">{[[-66, -10], [-34, -22], [0, -14], [34, -24], [66, -10], [-16, -36], [20, -40]].map(([x, y], i) => <Cherry key={i} x={x} y={y} />)}<path d="M-100 0H100V78H-100Z" fill="#e0b478" stroke="#5a3a26" strokeWidth={5} /><path d="M-100 26H100M-100 52H100M-78 0V78M78 0V78" stroke="#8a5e38" strokeWidth={4} /></g>
        {Array.from({length: 22}, (_, i) => { const x = 60 + ((i * 397) % 1800), y = 960 + ((i * 61) % 90), s = wave(t, 2, i * 0.17) * 5; return <g key={i}><path d={`M${x} ${y + 30}Q${x + s} ${y + 14} ${x + s} ${y}`} stroke="#4f8a42" strokeWidth={4} fill="none" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x + s} cy={y - 7} rx={5} ry={7} transform={`rotate(${a} ${x + s} ${y})`} fill={['#f4c84a', '#ffffff', '#e88aa0'][i % 3]} />)}<circle cx={x + s} cy={y} r={4} fill="#d8782e" /></g>; })}
        {[0, 0.5].map((p, i) => { const a = TAU * (t + p), x = 1180 + Math.cos(a) * 260, y = 420 + Math.sin(a * 2) * 70, f = wave(t, 10, p); return <g key={i} transform={`translate(${x} ${y}) scale(${-Math.sign(Math.sin(a)) || 1} 1)`}><path d="M-22 0C-10 -12 14 -12 26 0C14 10 -10 10 -22 0Z" fill="#4f7aa8" /><path d={`M-4 -4Q0 ${-34 * f - 6} -22 ${-40 * f}Q-14 -10 8 -2Z`} fill="#7aa4cc" /><path d="M-20 0l-16 -7v13Z" fill="#4f7aa8" /><path d="M26 0l10 2l-11 4Z" fill="#e8a83a" /></g>; })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
