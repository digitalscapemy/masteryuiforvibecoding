import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pintu besi tempa art nouveau dililit melur: dua daun pintu membuka ke taman senja, kelopak gugur. */
const CX = 960, BY = 960, HW = 330, TOP = 210; // bukaan: separuh lebar, puncak lengkung
type Fl = {x: number; y: number; s: number; r: number; p: number; k: number};
const VINE = (() => {
  const r = mulberry32(7), o: Fl[] = [];
  // sepanjang lengkung dan dua tiang
  for (let i = 0; i < 230; i++) { const u = r(), th = Math.PI * (1.04 + u * 0.92), side = r() < 0.52; let x: number, y: number; if (side) { const s = r() < 0.5 ? -1 : 1; x = CX + s * (HW + 62 + (r() - 0.5) * 140); y = 470 + r() ** 1.3 * 480; } else { x = CX + Math.cos(th) * (HW + 66 + (r() - 0.5) * 130); y = 500 + Math.sin(th) * (HW + 34 + (r() - 0.5) * 130); } o.push({x, y, s: 0.5 + r() * 0.62, r: r() * 360, p: r(), k: r() < 0.58 ? 0 : r() < 0.8 ? 1 : 2}); }
  return o.sort((a, b) => (a.k === 0 ? 0 : 1) - (b.k === 0 ? 0 : 1));
})();
const PET = (() => { const r = mulberry32(17); return Array.from({length: 26}, () => ({x: 440 + r() * 1040, p: r(), k: 1 + Math.floor(r() * 2), s: 0.6 + r() * 0.7, q: r()})); })();
const FF = (() => { const r = mulberry32(27); return Array.from({length: 34}, () => ({x: 660 + r() * 600, y: 430 + r() * 470, p: r(), k: 1 + Math.floor(r() * 2)})); })();
const STAR = (() => { const r = mulberry32(37); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 560, s: 0.8 + r() * 2, p: r()})); })();
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const OPEN = `M${CX - HW} ${BY}V500A${HW} ${HW} 0 0 1 ${CX + HW} 500V${BY}Z`;
// lengkung daun pintu kiri dalam koordinat 0 (engsel) .. HW (tengah)
const topY = (x: number) => 500 - Math.sqrt(Math.max(0, HW * HW - (HW - x) ** 2));

const Leaf: React.FC<{dir: number; o: number}> = ({dir, o}) => {
  const a = o * 1.22, c = Math.cos(a), s = Math.sin(a), D = 1500;
  // unjuran perspektif daun membuka ke dalam (menjauh)
  const P = (x: number, y: number) => { const z = x * s, k = D / (D + z), px = -HW + x * c; return [(CX - dir * -px * k).toFixed(1), (560 + (y - 560) * k).toFixed(1)].join(' '); };
  const ln = (p: [number, number][], n = 1) => 'M' + p.flatMap((q, i) => { if (!i) return [P(...q)]; const w = p[i - 1]; return Array.from({length: n}, (_, j) => { const u = (j + 1) / n; return P(w[0] + (q[0] - w[0]) * u, w[1] + (q[1] - w[1]) * u); }); }).join('L');
  const spiral = (x: number, y: number, r: number, d: number, a0: number, tn = 1.6) => 'M' + Array.from({length: 30}, (_, i) => { const u = i / 29, q = a0 + d * u * tn * TAU, rr = r * (1 - u * 0.86); return P(x + Math.cos(q) * rr, y + Math.sin(q) * rr); }).join('L');
  const ar = Array.from({length: 24}, (_, i) => [6 + (i / 23) * (HW - 10), topY(6 + (i / 23) * (HW - 10))] as [number, number]);
  const draw = (col: string, k: number) => <g stroke={col} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={ln([[6, BY - 6], ...ar, [HW - 4, BY - 6], [6, BY - 6]])} strokeWidth={15 * k} />
    {[55, 110, 165, 220, 275].map((x, i) => <path key={x} d={ln([[x, BY - 6], [x, i % 2 ? topY(x) : 700]])} strokeWidth={7 * k} />)}
    <path d={ln([[6, 700], [HW - 4, 700]])} strokeWidth={11 * k} /><path d={ln([[6, 846], [HW - 4, 846]])} strokeWidth={9 * k} />
    {/* sulur besar + sebatan */}
    <path d={spiral(118, 590, 78, 1, 1.4)} strokeWidth={8 * k} /><path d={spiral(232, 500, 72, -1, 1.8)} strokeWidth={8 * k} /><path d={spiral(232, 330, 58, 1, 2.2)} strokeWidth={7 * k} /><path d={spiral(120, 430, 60, -1, 0.9)} strokeWidth={7 * k} />
    {[28, 82, 137, 192, 247, 302].map((x) => <path key={x} d={spiral(x, 774, 25, x % 2 ? 1 : -1, 1.57, 1.2)} strokeWidth={5 * k} />)}
    {[28, 82, 137, 192, 247, 302].map((x) => <path key={x} d={ln([[x, 846], [x, 826]])} strokeWidth={5 * k} />)}
  </g>;
  return <g>{draw('#0b1420', 1)}<g transform={`translate(${-2} -2)`} opacity={0.7}>{draw('#6f93b4', 0.28)}</g></g>;
};

export const M033JasmineGate: React.FC = () => {
  const t = useT(), op = smooth((0.5 - 0.5 * Math.cos(TAU * (t + 0.24))) * 1.1 - 0.05) * 0.92 + 0.06;
  return (
    <AbsoluteFill style={{background: '#1b2f52'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2a55" /><stop offset="0.5" stopColor="#4a5f95" /><stop offset="0.8" stopColor="#d59a9a" /><stop offset="1" stopColor="#f7cf9a" /></linearGradient>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f5a8a" /><stop offset="1" stopColor="#2a3c66" /></linearGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffe7b0" stopOpacity="0.95" /><stop offset="0.4" stopColor="#ffd08a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffd08a" stopOpacity="0" /></radialGradient>
          <linearGradient id="path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdca2" /><stop offset="1" stopColor="#7f6f96" /></linearGradient>
          <radialGradient id="vg" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#0a1226" stopOpacity="0" /><stop offset="1" stopColor="#0a1226" stopOpacity="0.6" /></radialGradient>
          <clipPath id="op"><path d={OPEN} /></clipPath>
        </defs>
        {/* taman di sebalik pintu */}
        <g clipPath="url(#op)">
          <rect x={600} y={140} width={720} height={840} fill="url(#sky)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, s.p)} />)}
          <circle cx={CX} cy={720} r={330} fill="url(#lg)" opacity={0.85 + 0.1 * wave(t, 1)} />
          <path d="M600 760C700 640 780 700 840 660C880 700 920 690 960 740C1010 680 1060 700 1100 650C1170 700 1240 640 1320 760V980H600Z" fill="#3b5a78" />
          {/* pavilion */}
          <g fill="#f8dfb4"><path d="M884 760V676H1036V760ZM872 676C872 606 940 590 960 556C980 590 1048 606 1048 676Z" /><path d="M960 560V532" stroke="#f8dfb4" strokeWidth={6} /></g>{[906, 948, 990].map((x) => <path key={x} d={`M${x} 760V712A12 14 0 0 1 ${x + 24} 712V760Z`} fill="#b5652f" />)}
          {[690, 750, 1170, 1230].map((x, i) => <path key={x} d={`M${x - 20} 800C${x - 34} 690 ${x - 8} 580 ${x + 2 * wave(t, 1, i * 0.2)} ${520 + (i % 2) * 40}C${x + 8} 580 ${x + 34} 690 ${x + 20} 800Z`} fill={i % 2 ? '#223f55' : '#2c4d5f'} />)}
          <path d="M600 800C760 770 1160 770 1320 800V980H600Z" fill="#24485a" /><path d="M930 764H990L1120 980H800Z" fill="url(#path)" />{[790, 824, 872, 930].map((y, i) => <path key={y} d={`M${930 - (y - 764) * 0.6} ${y}H${990 + (y - 764) * 0.6}`} stroke="#5e5378" strokeWidth={2 + i} opacity={0.5} />)}
          {[[846, 850], [1074, 850], [880, 798], [1040, 798]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 26} r={i < 2 ? 60 : 34} fill="url(#lg)" opacity={0.8 + 0.2 * wave(t, 3, i * 0.3)} /><path d={`M${x - 8} ${y}V${y - 26}L${x} ${y - 38}L${x + 8} ${y - 26}V${y}Z`} fill="#fff0c4" /></g>)}
          {FF.map((f, i) => <circle key={i} cx={f.x + 26 * wave(t, f.k, f.p)} cy={f.y + 20 * wave(t, 1, f.p + 0.3)} r={3.4} fill="#fff3a8" opacity={Math.max(0, wave(t, 2 + (i % 2), f.p * 3))} />)}
        </g>
        {/* tembok */}
        <path fillRule="evenodd" d={`M0 0H1920V${BY}H0Z${OPEN}`} fill="url(#wall)" />
        {Array.from({length: 13}, (_, r) => Array.from({length: 13}, (_, c) => { const x = c * 160 - (r % 2) * 80, y = r * 76 - 10, d = Math.hypot(x + 75 - CX, Math.min(0, y - 500)); if (Math.abs(x + 75 - CX) < HW + 90 && (y > 480 || d < HW + 90)) return null; return <rect key={r + '-' + c} x={x} y={y} width={152} height={68} rx={8} fill={['#4a6798', '#43608f', '#51709f'][(r * 3 + c * 5) % 3]} opacity={0.55} />; }))}
        <path d={`M${CX - HW - 34} ${BY}V500A${HW + 34} ${HW + 34} 0 0 1 ${CX + HW + 34} 500V${BY}`} fill="none" stroke="#7f9cc6" strokeWidth={56} /><path d={`M${CX - HW - 6} ${BY}V500A${HW + 6} ${HW + 6} 0 0 1 ${CX + HW + 6} 500V${BY}`} fill="none" stroke="#263a63" strokeWidth={12} />
        {Array.from({length: 15}, (_, i) => { const a = Math.PI * (1 + (i + 0.5) / 15); return <path key={i} d={`M${CX + Math.cos(a) * (HW + 8)} ${500 + Math.sin(a) * (HW + 8)}L${CX + Math.cos(a) * (HW + 60)} ${500 + Math.sin(a) * (HW + 60)}`} stroke="#4a6798" strokeWidth={5} />; })}
        <path d={`M0 ${BY}H1920V1080H0Z`} fill="#22304f" /><path d={`M${CX - HW} ${BY}H${CX + HW}L${CX + HW + 150} 1080H${CX - HW - 150}Z`} fill="#ffd29a" opacity={0.16 + 0.3 * op} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} ${BY + 4}L${CX + (i * 160 - CX) * 1.35} 1080`} stroke="#101b33" strokeWidth={4} opacity={0.5} />)}<path d={`M0 ${BY + 46}H1920`} stroke="#101b33" strokeWidth={4} opacity={0.5} />
        <g clipPath="url(#op)"><Leaf dir={1} o={op} /><Leaf dir={-1} o={op} /></g>
        {/* batang melur */}
        <g fill="none" stroke="#2c5b45" strokeWidth={9} strokeLinecap="round"><path d={`M${CX - HW - 90} ${BY}C${CX - HW - 20} 820 ${CX - HW - 130} 700 ${CX - HW - 50} 560C${CX - HW - 60} 340 ${CX - 220} 170 ${CX - 20} 130`} /><path d={`M${CX + HW + 80} ${BY}C${CX + HW + 20} 840 ${CX + HW + 130} 720 ${CX + HW + 46} 580C${CX + HW + 70} 350 ${CX + 240} 170 ${CX + 30} 136`} /></g>
        {VINE.map((f, i) => { const sw = 7 * wave(t, 2, f.p) + 3 * wave(t, 1, f.p * 2); return <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.r + sw}) scale(${f.s})`}>{f.k === 0 ? <g><path d="M0 0C-26 -20 -28 -62 0 -92C28 -62 26 -20 0 0Z" fill={i % 3 ? '#3f7f5a' : '#59a06a'} /><path d="M0 -4V-82" stroke="#a5d3a0" strokeWidth={3} opacity={0.6} /></g> : f.k === 1 ? <g>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -4C-17 -18 -17 -46 0 -56C17 -46 17 -18 0 -4Z" fill="#fffdf4" stroke="#c9d3ea" strokeWidth={2} />)}<circle r={8} fill="#ffe08a" /></g> : <path d="M0 0C-3 -14 -10 -24 -8 -38C-4 -50 4 -50 8 -38C10 -24 3 -14 0 0Z" fill="#ffeef2" stroke="#e5b8cc" strokeWidth={2} />}</g>; })}
        {PET.map((p, i) => { const u = (t * p.k + p.p) % 1, o = Math.min(1, u * 8, (1 - u) * 8); return <g key={i} transform={`translate(${p.x + 70 * Math.sin(TAU * (u + p.q))} ${170 + u * 850}) rotate(${360 * u * (i % 2 ? 1 : -1) + p.q * 360}) scale(${p.s} ${p.s * (0.45 + 0.55 * Math.abs(Math.cos(TAU * (u * 2 + p.q))))})`} opacity={o}><path d="M0 -16C-14 -8 -14 12 0 20C14 12 14 -8 0 -16Z" fill="#fffdf4" /></g>; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
