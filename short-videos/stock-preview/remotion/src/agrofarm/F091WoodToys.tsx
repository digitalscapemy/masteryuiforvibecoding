import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mainan ternakan kayu ukir bergoyang atas lengkung di meja: lembu walnut, biri-biri beech, itik cat pudar; gerak gelek sebenar (x = Rθ). */
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const r = mulberry32(91);
const RK = 330;
const grain = (n: number) => Array.from({length: n}, (_, i) => { const y = -420 + (i / n) * 520, a = 6 + r() * 22; return `M-300 ${y}C-160 ${y - a} -60 ${y + a} 40 ${y + (r() - 0.5) * 18}S220 ${y - a} 320 ${y + (r() - 0.5) * 16}`; });
/** Lengkung goyang: pusat bulatan di (0,-RK), bawah pada y=0. */
const ROCK = (() => { const p = (a: number, q: number) => `${(Math.sin(a) * q).toFixed(1)} ${(-RK + Math.cos(a) * q).toFixed(1)}`; return `M${p(-0.72, RK)}A${RK} ${RK} 0 0 0 ${p(0.72, RK)}L${p(0.7, RK - 40)}A${RK - 40} ${RK - 40} 0 0 1 ${p(-0.7, RK - 40)}Z`; })();
type Toy = {x: number; s: number; ph: number; amp: number; d: string; c: [string, string, string]; g: string; kind: number; gr: string[]};
const TOYS: Toy[] = [
  {x: 420, s: 1.02, ph: 0, amp: 0.13, kind: 0, c: ['#a06a42', '#6e4227', '#3d2214'], g: '#3d2214', gr: grain(30), d: sp([[-190, -250], [-150, -286], [-40, -280], [70, -284], [120, -330], [150, -352], [196, -346], [246, -300], [250, -270], [222, -254], [186, -256], [172, -200], [150, -160], [146, -60], [92, -60], [84, -136], [-70, -132], [-84, -60], [-140, -60], [-150, -160], [-186, -200]])},
  {x: 1000, s: 0.92, ph: 0.36, amp: 0.16, kind: 1, c: ['#f0d3a4', '#d9ae74', '#a87843'], g: '#a87843', gr: grain(34), d: sp([[-170, -200], [-186, -262], [-140, -306], [-80, -330], [-10, -324], [50, -336], [100, -312], [130, -330], [180, -326], [222, -284], [216, -254], [176, -244], [150, -220], [136, -160], [122, -132], [118, -60], [72, -60], [64, -124], [-58, -122], [-66, -60], [-114, -60], [-122, -140]])},
  {x: 1520, s: 0.98, ph: 0.7, amp: 0.14, kind: 2, c: ['#f6cf5a', '#e2a92f', '#a8741a'], g: '#a86f1a', gr: grain(28), d: sp([[-220, -240], [-170, -220], [-110, -240], [-10, -246], [44, -262], [58, -320], [106, -366], [164, -358], [192, -310], [180, -262], [160, -210], [140, -130], [80, -74], [-20, -60], [-120, -84], [-180, -150]])},
];

export const F091WoodToys: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e7dccb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7efe1" /><stop offset="0.6" stopColor="#e2d3bd" /><stop offset="1" stopColor="#c4ae92" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a68" /><stop offset="1" stopColor="#8a5c36" /></linearGradient>
          {TOYS.map((q, i) => <linearGradient key={i} id={`w${i}`} x1="0.1" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor={q.c[0]} /><stop offset="0.55" stopColor={q.c[1]} /><stop offset="1" stopColor={q.c[2]} /></linearGradient>)}
          {TOYS.map((q, i) => <clipPath key={i} id={`c${i}`}><path d={q.d} /></clipPath>)}<clipPath id="rk"><path d={ROCK} /></clipPath>
          <linearGradient id="rw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6bf8a" /><stop offset="0.5" stopColor="#c99559" /><stop offset="1" stopColor="#8f6035" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3a2010" stopOpacity="0.6" /><stop offset="1" stopColor="#3a2010" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* bayang daun tingkap di dinding */}
        <g transform={`translate(${wave(t, 1) * 14} ${wave(t, 1, 0.25) * 6})`}>{[0, 1, 2].map((k) => <path key={k} d={`M${200 + k * 330} -60H${470 + k * 330}L${760 + k * 330} 760H${490 + k * 330}Z`} fill="#fffaf0" opacity={0.5} />)}{Array.from({length: 15}, (_, i) => { const x = 960 + (i % 5) * 120, y = 60 + Math.floor(i / 5) * 150; return <path key={i} transform={`translate(${x} ${y}) rotate(${30 + i * 41 + wave(t, 2, i * 0.13) * 6})`} d="M0 0C30 -46 90 -50 130 0C90 40 30 40 0 0Z" fill="#a8926f" opacity={0.17} />; })}</g>
        {/* meja */}
        <rect y={790} width={W} height={300} fill="url(#tb)" /><rect y={786} width={W} height={10} fill="#f0cb98" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-20 ${806 + i * 11.5}C${400 + (i % 5) * 70} ${800 + i * 11.5 + (i % 3) * 7} ${1100 + (i % 4) * 90} ${818 + i * 11.5} 1960 ${804 + i * 11.5}`} stroke={i % 3 ? '#7a4c2a' : '#e3b784'} strokeWidth={i % 3 ? 2 : 3} opacity={0.35} fill="none" />)}
        {/* bongkah kayu di belakang */}
        {[[770, 700, 92, '#d97a5a', 8], [846, 716, 76, '#7fae9c', -5], [800, 618, 78, '#e8c26a', 3 + wave(t, 2) * 1.5], [1772, 700, 92, '#7a9cc0', -6], [1836, 724, 70, '#e8c26a', 10]].map(([x, y, s, c, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-(s as number) / 2} y={-(s as number) / 2} width={s as number} height={s as number} rx={9} fill={c as string} /><rect x={-(s as number) / 2 + 9} y={-(s as number) / 2 + 9} width={(s as number) - 18} height={(s as number) - 18} rx={5} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} />{[-20, -6, 9, 22].map((q) => <path key={q} d={`M${-(s as number) / 2 + 4} ${q}q${(s as number) / 2} ${q * 0.3} ${(s as number) - 8} 0`} stroke="#3a2010" strokeWidth={1.8} opacity={0.25} fill="none" />)}<path d={`M${-(s as number) / 2} ${(s as number) / 2 - 8}H${(s as number) / 2}V${(s as number) / 2}H${-(s as number) / 2}Z`} fill="#3a2010" opacity={0.2} /></g>)}
        {TOYS.map((q, i) => {
          const a = Math.sin(TAU * (t * 4 + q.ph)) * q.amp, x = q.x + RK * q.s * a, lag = Math.sin(TAU * (t * 4 + q.ph - 0.12)) * q.amp;
          return (
            <g key={i}>
              <ellipse cx={x + 26} cy={952} rx={(210 - Math.abs(a) * 300) * q.s} ry={20} fill="url(#sh)" /><ellipse cx={x + 6} cy={948} rx={64} ry={9} fill="#2a1408" opacity={0.45} />
              <g transform={`translate(${x} ${946}) scale(${q.s}) translate(0 ${-RK}) rotate(${(a * 180) / Math.PI}) translate(0 ${RK})`}>
                <path d={q.d} fill={q.c[2]} transform="translate(13 9)" /><path d={ROCK} fill="#6e4524" transform="translate(12 7)" />
                <path d={ROCK} fill="url(#rw)" /><g clipPath="url(#rk)">{q.gr.slice(20).map((g, k) => <path key={k} d={g} stroke="#7a4c2a" strokeWidth={2.4} opacity={0.45} fill="none" transform={`translate(0 ${-20 + k * 5})`} />)}</g>
                <path d={q.d} fill={`url(#w${i})`} />
                <g clipPath={`url(#c${i})`}>{q.gr.map((g, k) => <path key={k} d={g} stroke={k % 4 ? q.g : '#fff'} strokeWidth={k % 4 ? 2.6 : 2} opacity={k % 4 ? 0.36 : 0.22} fill="none" />)}
                  <ellipse cx={-60} cy={-210} rx={26} ry={15} fill="none" stroke={q.g} strokeWidth={3} opacity={0.4} /><ellipse cx={-60} cy={-210} rx={12} ry={6} fill={q.g} opacity={0.4} />
                  {q.kind === 0 && <g fill="#f3e2c6" opacity={0.92}><path d={sp([[-150, -290], [-90, -290], [-60, -240], [-100, -200], [-160, -220]])} /><path d={sp([[10, -230], [70, -240], [90, -180], [40, -150], [0, -180]])} /><path d={sp([[210, -300], [260, -290], [260, -250], [214, -250], [200, -270]])} /></g>}
                  {q.kind === 2 && <path d={sp([[-240, -170], [-120, -130], [0, -110], [150, -160], [150, -40], [-220, -40]])} fill="#f7ead0" opacity={0.75} />}
                  <path d={q.d} fill="none" stroke="#fff" strokeWidth={13} opacity={0.34} transform="translate(6 8)" /><path d={q.d} fill="none" stroke="#2a1408" strokeWidth={15} opacity={0.26} transform="translate(-6 -8)" /></g>
                {q.kind === 0 && <g><path d="M136 -346C120 -380 126 -402 146 -412C142 -390 150 -372 166 -356ZM176 -352C184 -384 204 -398 222 -394C206 -384 200 -366 200 -346Z" fill="#f3e2c6" stroke="#a87843" strokeWidth={3} /><g transform={`rotate(${lag * -80} -186 -240)`}><path d="M-184 -250C-214 -220 -220 -180 -214 -130" stroke="#d9b98a" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-214} cy={-124} r={14} fill="#c8553a" /></g><circle cx={196} cy={-304} r={9} fill="#1d0f08" /><circle cx={199} cy={-307} r={3} fill="#fff" /></g>}
                {q.kind === 1 && <g>{[[-120, -270], [-60, -290], [0, -284], [60, -290], [-130, -210], [-70, -230], [-10, -224], [50, -230], [-90, -170], [-30, -176], [30, -174], [90, -240]].map(([x, y], k) => <path key={k} d={`M${x - 20} ${y}A20 20 0 1 1 ${x + 14} ${y + 14}A11 11 0 1 1 ${x - 4} ${y - 4}`} stroke="#9a6c3a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />)}<path d={sp([[136, -326], [176, -328], [222, -288], [218, -254], [180, -246], [146, -262]])} fill="#5f3a26" /><g transform={`rotate(${lag * 70} 136 -306)`}><path d={sp([[140, -312], [108, -306], [86, -276], [104, -268], [134, -286]])} fill="#5f3a26" /></g><circle cx={182} cy={-296} r={7} fill="#f7ead0" /><circle cx={184} cy={-296} r={3.6} fill="#1d0f08" /></g>}
                {q.kind === 2 && <g><path d="M184 -326L250 -306L186 -286Z" fill="#d9693a" stroke="#8f3d1c" strokeWidth={3} strokeLinejoin="round" /><circle cx={136} cy={-318} r={11} fill="#1d0f08" /><circle cx={139} cy={-322} r={3.6} fill="#fff" /><path d="M70 -262Q118 -238 172 -258" stroke="#4f8f86" strokeWidth={17} fill="none" /><g transform={`rotate(${lag * 60} 10 -190)`}><path d={sp([[30, -212], [-40, -220], [-130, -200], [-160, -170], [-90, -140], [0, -146], [40, -176]])} fill="#e2a92f" stroke="#8f5f14" strokeWidth={4} /><path d="M-120 -176Q-60 -160 0 -170M-90 -196Q-40 -184 6 -190" stroke="#8f5f14" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={14} cy={-186} r={8} fill="#6e4227" /></g></g>}
                <path d="M-126 -44H-60M60 -44H140" stroke="#5f3a1c" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
