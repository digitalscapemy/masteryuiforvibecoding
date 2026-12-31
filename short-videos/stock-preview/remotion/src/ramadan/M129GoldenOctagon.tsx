import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas koyak dan foil: kubah emas bangunan segi lapan, awan melintas di langit dan dipantulkan melengkung pada foil. */
const CX = 780, DY = 540, RX = 268, RH = 330;
const r = mulberry32(90);
const torn = (pts: [number, number][], j: number, seed: number) => { const q = mulberry32(seed); let d = ''; pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length], L = Math.hypot(n[0] - p[0], n[1] - p[1]), k = Math.max(1, Math.round(L / 16)); for (let s = 0; s < k; s++) { const u = s / k; d += `${d ? 'L' : 'M'}${(p[0] + (n[0] - p[0]) * u + (q() - 0.5) * j).toFixed(1)} ${(p[1] + (n[1] - p[1]) * u + (q() - 0.5) * j).toFixed(1)}`; } }); return d + 'Z'; };
const CLOUDP = 'M-150 26C-170 -4 -132 -30 -100 -20C-88 -66 -22 -74 0 -36C34 -66 88 -44 86 -12C126 -22 156 4 142 28C90 40 -100 40 -150 26Z';
const DOME = `M${CX - RX} ${DY}C${CX - RX - 16} ${DY - RH * 0.5} ${CX - RX * 0.62} ${DY - RH * 0.86} ${CX} ${DY - RH}C${CX + RX * 0.62} ${DY - RH * 0.86} ${CX + RX + 16} ${DY - RH * 0.5} ${CX + RX} ${DY}Q${CX} ${DY + 44} ${CX - RX} ${DY}Z`;
const CR = Array.from({length: 90}, () => { const x = CX - RX + r() * RX * 2, y = DY - r() * RH; return {d: `M${x} ${y}l${(r() - 0.5) * 60} ${(r() - 0.5) * 50}l${(r() - 0.5) * 50} ${(r() - 0.5) * 46}Z`, w: r() > 0.5, o: 0.08 + r() * 0.2, p: r()}; });
const CL = [{y: 170, s: 1.25, p: 0, c: '#fffaf0', sd: 1}, {y: 330, s: 0.85, p: 0.36, c: '#f3e9dc', sd: 2}, {y: 110, s: 0.7, p: 0.62, c: '#fff4e6', sd: 3}, {y: 430, s: 1, p: 0.8, c: '#fffaf0', sd: 4}];
const HILLS = [torn([[-40, 760], [220, 690], [560, 730], [900, 700], [1300, 640], [1640, 690], [1980, 650], [1980, 1100], [-40, 1100]], 9, 5), torn([[-40, 860], [400, 850], [900, 868], [1400, 838], [1980, 830], [1980, 1100], [-40, 1100]], 9, 6)];
const LEAFS = Array.from({length: 150}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 230, y: Math.sin(a) * d * 150, a: r() * 360, s: 0.7 + r() * 0.8, c: ['#6f8a4a', '#8ea660', '#4f6b3a', '#b5c08a'][Math.floor(r() * 4)], p: r()}; });
const FACE = [{x0: CX - 420, x1: CX - 190, d0: 34, d1: 0, l: 1}, {x0: CX - 190, x1: CX + 190, d0: 0, d1: 0, l: 0.9}, {x0: CX + 190, x1: CX + 420, d0: 0, d1: 34, l: 0.66}];

export const M129GoldenOctagon: React.FC = () => {
  const t = useT();
  const cl = (k: typeof CL[0]) => ((t + k.p) % 1) * (W + 520) - 260;
  return (
    <AbsoluteFill style={{background: '#7fb9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8701a" /><stop offset="0.2" stopColor="#ffdf7e" /><stop offset="0.34" stopColor="#fff4c4" /><stop offset="0.5" stopColor="#f0b638" /><stop offset="0.8" stopColor="#b87a1c" /><stop offset="1" stopColor="#7a4a10" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fffbe0" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <clipPath id="dc"><path d={DOME} /></clipPath>
          <pattern id="fb" width="120" height="96" patternUnits="userSpaceOnUse"><path d="M8 12l14 4M60 30l18 -5M30 70l10 6M96 60l12 2M84 88l16 -4M14 44l8 -6" stroke="#23405a" strokeWidth="1.6" opacity="0.2" /><path d="M40 20l10 3M70 74l14 -3M104 16l8 5" stroke="#fff" strokeWidth="1.6" opacity="0.5" /></pattern>
          <pattern id="tl" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#1c5aa0" /><path d="M24 2L46 24L24 46L2 24Z" fill="#2f8fc0" /><path d="M24 12L36 24L24 36L12 24Z" fill="#f4ead2" /><circle cx="24" cy="24" r="5" fill="#e0a32e" /><path d="M0 0L8 8M48 0L40 8M0 48L8 40M48 48L40 40" stroke="#e0a32e" strokeWidth="4" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#7fb9cf" /><rect width={W} height={H} fill="url(#fb)" />
        <path d={torn([[-40, 520], [600, 480], [1200, 540], [1980, 470], [1980, 1100], [-40, 1100]], 10, 9)} fill="#fff" /><path d={torn([[-40, 532], [600, 492], [1200, 552], [1980, 482], [1980, 1100], [-40, 1100]], 10, 9)} fill="#a9d3d6" />
        {/* matahari kertas */}
        <g transform="translate(1560 300)"><circle r={118} fill="#fff" /><circle r={110} fill="#f6c65a" />{Array.from({length: 16}, (_, i) => <path key={i} d="M-9 -134L0 -178L9 -134Z" fill="#f0a93a" transform={`rotate(${i * 22.5 + t * 22.5})`} />)}</g>
        {CL.map((k, i) => <g key={i} transform={`translate(${cl(k)} ${k.y}) scale(${k.s})`}><path d={CLOUDP} fill="#3a6f86" opacity={0.28} transform="translate(9 13)" /><path d={CLOUDP} fill="#fff" /><path d={CLOUDP} fill={k.c} transform="translate(3 5) scale(0.95)" /><path d="M-92 14Q-40 -12 8 10T96 12" stroke="#c9d8d8" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        <path d={HILLS[0]} fill="#fff" transform="translate(0 -7)" /><path d={HILLS[0]} fill="#d9c08a" />
        {[[80, 720], [190, 706], [1280, 668], [1420, 676], [1560, 690], [1720, 680]].map(([x, y], i) => <g key={x}><path d={torn([[x - 44, y + 40], [x - 44, y - 30], [x + 44, y - 34], [x + 44, y + 40]], 4, 30 + i)} fill={['#f4e6c8', '#e6cfa0', '#f0dcb4'][i % 3]} stroke="#fff" strokeWidth={3} /><path d={`M${x - 8} ${y + 24}v-22q8 -14 16 0v22Z`} fill="#4a6a80" />{i % 2 === 0 && <path d={`M${x - 26} ${y - 30}Q${x} ${y - 74} ${x + 26} ${y - 32}Z`} fill="#cfb98a" stroke="#fff" strokeWidth={3} />}</g>)}
        <path d={HILLS[1]} fill="#fff" transform="translate(0 -7)" /><path d={HILLS[1]} fill="#c7a56a" /><path d={HILLS[1]} fill="url(#fb)" />
        {/* badan segi lapan */}
        <path d={`M${CX - 400} 900H${CX + 470}V944H${CX - 340}Z`} fill="#6b4a2c" opacity={0.35} />
        {FACE.map((f, i) => { const y = (x: number, v: number) => { const k = (x - f.x0) / (f.x1 - f.x0), d = f.d0 + (f.d1 - f.d0) * k; return v - d * (v > 760 ? 1 : 0.35); }, p = (x: number, v: number) => `${x.toFixed(1)} ${y(x, v).toFixed(1)}`, q = (a: number, b: number, v0: number, v1: number) => `M${p(f.x0 + (f.x1 - f.x0) * a, v0)}L${p(f.x0 + (f.x1 - f.x0) * b, v0)}L${p(f.x0 + (f.x1 - f.x0) * b, v1)}L${p(f.x0 + (f.x1 - f.x0) * a, v1)}Z`, n = i === 1 ? 5 : 4; return (
          <g key={i}><path d={q(0, 1, 640, 912)} fill="#fff" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d={q(0, 1, 640, 780)} fill="url(#tl)" /><path d={q(0, 1, 780, 912)} fill="#efe3ca" /><path d={q(0, 1, 640, 660)} fill="#123c74" /><path d={q(0, 1, 776, 788)} fill="#e0a32e" />
            {Array.from({length: n}, (_, k) => { const a = (k + 0.5) / n, w = 0.32 / n, m = i === 1 && k === 2, x0 = f.x0 + (f.x1 - f.x0) * (a - w), x1 = f.x0 + (f.x1 - f.x0) * (a + w), xm = (x0 + x1) / 2; return <g key={k}><path d={`M${p(x0, m ? 912 : 768)}L${p(x0, 716)}Q${p(x0, 684)} ${p(xm, 676)}Q${p(x1, 684)} ${p(x1, 716)}L${p(x1, m ? 912 : 768)}Z`} fill={m ? '#e0a32e' : '#fff'} /><path d={`M${p(x0 + 6, m ? 912 : 762)}L${p(x0 + 6, 718)}Q${p(x0 + 6, 692)} ${p(xm, 685)}Q${p(x1 - 6, 692)} ${p(x1 - 6, 718)}L${p(x1 - 6, m ? 912 : 762)}Z`} fill={m ? '#1f5a4a' : '#17406e'} />{!m && <path d={q(a - w * 1.05, a + w * 1.05, 806, 896)} fill={k % 2 ? '#d7c4a4' : '#c4a98a'} stroke="#fff" strokeWidth={3} />}</g>; })}
            <path d={q(0, 1, 640, 912)} fill="#1b2a4a" opacity={(1 - f.l) * 0.7} /></g>); })}
        {/* gendang */}
        <path d={`M${CX - 252} 560V622Q${CX} 660 ${CX + 252} 622V560Z`} fill="#fff" stroke="#fff" strokeWidth={9} /><path d={`M${CX - 252} 560V622Q${CX} 660 ${CX + 252} 622V560Z`} fill="url(#tl)" />{Array.from({length: 11}, (_, i) => { const a = ((i + 0.5) / 11) * Math.PI, x = CX - Math.cos(a) * 246, w = 5 + Math.sin(a) * 11; return <path key={i} d={`M${x - w} ${614 + Math.sin(a) * 16}V${586 + Math.sin(a) * 14}Q${x} ${564 + Math.sin(a) * 14} ${x + w} ${586 + Math.sin(a) * 14}V${614 + Math.sin(a) * 16}Z`} fill="#0f3560" stroke="#f4ead2" strokeWidth={3} />; })}<path d={`M${CX + 80} 560V650Q${CX + 180} 640 ${CX + 252} 622V560Z`} fill="#1b2a4a" opacity={0.35} />
        {/* kubah foil */}
        <path d={DOME} fill="#1b2a4a" opacity={0.3} transform="translate(12 12)" /><path d={DOME} fill="url(#gd)" stroke="#fff" strokeWidth={8} />
        <g clipPath="url(#dc)">
          {CR.map((c, i) => <path key={i} d={c.d} fill={c.w ? '#fff6cc' : '#7a4a10'} opacity={c.o * (0.7 + 0.5 * wave(t, 1, c.p))} />)}
          {/* awan terpantul: mampat di tepi, melengkung */}
          {CL.map((k, i) => { const u = (cl(k) - CX) / 1100, s = Math.sin(Math.max(-1.5, Math.min(1.5, u * 1.5))), sq = Math.cos(Math.max(-1.5, Math.min(1.5, u * 1.5))); return <path key={i} d={CLOUDP} fill="#fffbe6" opacity={0.62 * sq} transform={`translate(${CX + s * RX} ${DY - 60 - (1 - (k.y - 90) / 380) * 200 * (0.6 + 0.4 * sq)}) rotate(${s * 38}) scale(${0.95 * k.s * Math.max(0.05, sq)} ${0.62 * k.s})`} />; })}
          <path d={`M${CX - RX} ${DY}Q${CX} ${DY + 44} ${CX + RX} ${DY}V${DY - 36}Q${CX} ${DY + 8} ${CX - RX} ${DY - 36}Z`} fill="#7a4a10" opacity={0.4} />
          {[-0.78, -0.42, 0, 0.42, 0.78].map((k) => <path key={k} d={`M${CX + k * RX} ${DY + 20}C${CX + k * (RX + 16)} ${DY - RH * 0.5} ${CX + k * RX * 0.62} ${DY - RH * 0.86} ${CX} ${DY - RH}`} stroke="#8a5a14" strokeWidth={2.4} fill="none" opacity={0.45} />)}
          <rect x={CX - 760 + ((t * 2) % 1) * 1500} y={150} width={150} height={460} fill="url(#sh)" transform={`skewX(-12)`} opacity={0.75} />
        </g>
        <g transform={`translate(${CX} ${DY - RH})`}><path d="M-9 6L-4 -26H4L9 6Z" fill="#e0a32e" stroke="#fff" strokeWidth={4} /><circle cy={-30} r={10} fill="#f6cf62" stroke="#fff" strokeWidth={3} /><path d="M0 -92A26 26 0 1 0 0.1 -92M0 -84A18 18 0 1 1 -0.1 -84" fill="#e0a32e" fillRule="evenodd" stroke="#fff" strokeWidth={3} /></g>
        {/* zaitun depan kanan */}
        <g transform="translate(1660 1010)"><path d="M-26 90C-20 -40 -60 -110 -110 -190L-84 -200C-50 -130 -10 -120 0 -70C16 -140 60 -170 100 -220L124 -204C80 -140 40 -90 34 90Z" fill="#fff" transform="translate(-3 -5) scale(1.06 1)" /><path d="M-26 90C-20 -40 -60 -110 -110 -190L-84 -200C-50 -130 -10 -120 0 -70C16 -140 60 -170 100 -220L124 -204C80 -140 40 -90 34 90Z" fill="#7a5a3a" />
          {LEAFS.map((l, i) => <path key={i} d="M-26 0Q0 -13 26 0Q0 13 -26 0Z" fill={l.c} stroke="#fff" strokeWidth={1.6} transform={`translate(${l.x + 8 + wave(t, 1, l.x / 900) * 7} ${l.y - 260 + wave(t, 2, l.p) * 3}) rotate(${l.a + wave(t, 2, l.p) * 9}) scale(${l.s * 1.25})`} />)}{Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-170 + i * 27 + wave(t, 1, i / 9) * 7} cy={-330 + ((i * 71) % 170)} rx={9} ry={12} fill="#3f3a5a" stroke="#fff" strokeWidth={2} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
