import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cat air: trem bandar dalam hujan, wayar atas berpercik apabila bekalan kuasa diganggu; jalan basah memantul. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const blob = (x: number, y: number, w: number, h: number, s: number, j = 9) => { const r = mulberry32(s), P: number[][] = []; const n = 7; for (let i = 0; i < n; i++) P.push([x + (w * i) / n + (r() - 0.5) * j, y + (r() - 0.5) * j]); for (let i = 0; i < n; i++) P.push([x + w + (r() - 0.5) * j, y + (h * i) / n + (r() - 0.5) * j]); for (let i = 0; i < n; i++) P.push([x + w - (w * i) / n + (r() - 0.5) * j, y + h + (r() - 0.5) * j]); for (let i = 0; i < n; i++) P.push([x + (r() - 0.5) * j, y + h - (h * i) / n + (r() - 0.5) * j]); return 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; };
const Wash: React.FC<{x: number; y: number; w: number; h: number; c: string; s: number; o?: number; j?: number}> = ({x, y, w, h, c, s, o = 0.5, j = 9}) => <g fill={c}><path d={blob(x, y, w, h, s, j)} opacity={o} /><path d={blob(x + 3, y + 3, w - 6, h - 6, s + 50, j * 1.3)} opacity={o * 0.6} /><path d={blob(x, y, w, h, s, j)} fill="none" stroke={c} strokeWidth={4} opacity={o * 0.8} /></g>;
const BD = (() => { const r = mulberry32(9); const o: {x: number; w: number; h: number; c: string; s: number}[] = []; let x = -40, i = 0; while (x < W) { const w = 130 + r() * 110; o.push({x, w, h: 230 + r() * 150 + (x > 1000 ? 150 : 0), c: ['#7f97ac', '#8f9db8', '#6f8ba0', '#a4a6bd', '#8aa7ac'][i % 5], s: 100 + i}); x += w - 6; i++; } return o; })();
const FAR = (() => { const r = mulberry32(2); return Array.from({length: 11}, (_, i) => [i * 190 - 60, 200 + r() * 90, 150 + r() * 90, i]); })();
const RA = (() => { const r = mulberry32(5); return Array.from({length: 190}, () => ({x: r() * 2200, p: r(), k: 9 + Math.floor(r() * 6), l: 30 + r() * 50, o: 0.25 + r() * 0.45})); })();
const RP = (() => { const r = mulberry32(6); return Array.from({length: 46}, () => ({x: r() * W, y: 850 + r() * 210, p: r(), k: 4 + Math.floor(r() * 4)})); })();
const BLT = (() => { const r = mulberry32(12); return Array.from({length: 60}, () => [r() * W, r() * H, 30 + r() * 130, r()]); })();
const SPK = (() => { const r = mulberry32(7); return Array.from({length: 30}, () => [Math.PI * (0.08 + r() * 0.84), 0.4 + r(), r()]); })();
export const Y399TramRainWires: React.FC = () => {
  const t = useT(), al = ss(0.3, 0.4, t) * (1 - ss(0.66, 0.78, t)), fk = al > 0.05 ? (wave(t, 23) + wave(t, 37) > -0.3 ? 1 : 0.35) : 1, bx = 5 * wave(t, 6), tx = 760, ty = 540 + 2.5 * wave(t, 12), sp = al * Math.max(0, wave(t, 14) * 0.5 + 0.6), run = t * 3;
  const Tram = <g>
    <Wash x={0} y={0} w={880} h={150} c="#c8403a" s={1} o={0.85} j={5} /><Wash x={0} y={-112} w={880} h={114} c="#efe2c4" s={2} o={0.95} j={5} /><path d="M20 -112Q40 -150 100 -152H780Q840 -150 862 -112Z" fill="#8c2f30" opacity={0.9} />
    {Array.from({length: 7}, (_, i) => <g key={i}><path d={blob(30 + i * 119, -96, 98, 84, 20 + i, 4)} fill={fk > 0.5 ? '#ffc65c' : '#5e7184'} opacity={0.95} /><path d={blob(36 + i * 119, -92, 40, 74, 30 + i, 5)} fill={fk > 0.5 ? '#ffe9ae' : '#8297a8'} opacity={0.75} /><path d={blob(30 + i * 119, -96, 98, 84, 20 + i, 4)} fill="none" stroke="#4a2a2c" strokeWidth={4} opacity={0.75} /></g>)}
    <path d="M4 16H876M4 122H876" stroke="#f2d27a" strokeWidth={6} opacity={0.9} /><path d={blob(270, 6, 100, 138, 41, 4)} fill="#a8322f" stroke="#5e1f22" strokeWidth={4} opacity={0.8} /><path d={blob(610, 6, 100, 138, 42, 4)} fill="#a8322f" stroke="#5e1f22" strokeWidth={4} opacity={0.8} />
    <path d="M30 150H850V176H30Z" fill="#3b4250" opacity={0.92} />{[130, 220, 660, 750].map((x) => <g key={x} transform={`translate(${x} 182) rotate(${t * 360 * 14})`}><circle r={28} fill="#3b4250" /><circle r={16} fill="#8a94a4" /><path d="M-14 0H14M0 -14V14" stroke="#3b4250" strokeWidth={5} /></g>)}
    <circle cx={872} cy={92} r={15} fill="#fff3c4" opacity={fk} /><circle cx={8} cy={92} r={10} fill="#ff5a4a" />
  </g>;
  return (
    <AbsoluteFill style={{background: '#e8edf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9bccb" /><stop offset="0.5" stopColor="#dfe7ea" /><stop offset="1" stopColor="#c4d0d8" /></linearGradient><radialGradient id="bl"><stop offset="0" stopColor="#8ba3b6" stopOpacity="0.32" /><stop offset="0.8" stopColor="#8ba3b6" stopOpacity="0.13" /><stop offset="0.93" stopColor="#6f8aa0" stopOpacity="0.24" /><stop offset="1" stopColor="#8ba3b6" stopOpacity="0" /></radialGradient><radialGradient id="am"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb648" stopOpacity="0" /></radialGradient><radialGradient id="sg"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#bfe6ff" stopOpacity="0.85" /><stop offset="1" stopColor="#6fb4ff" stopOpacity="0" /></radialGradient><linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8596a5" stopOpacity="0" /><stop offset="1" stopColor="#8fa0ae" stopOpacity="0.9" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />{BLT.map(([x, y, s], i) => <ellipse key={i} cx={x + 14 * wave(t, 1, i * 0.13)} cy={y * 0.6} rx={s * 1.4} ry={s} fill="url(#bl)" />)}
        {/* bangunan jauh + dekat */}
        {FAR.map(([x, h, w, i]) => <path key={i} d={blob(x, 720 - h - 130, w, h + 160, 60 + i, 14)} fill="#9fb2c2" opacity={0.42} />)}
        {BD.map((b, i) => <g key={i}><Wash x={b.x} y={760 - b.h} w={b.w} h={b.h} c={b.c} s={b.s} o={0.62} />{Array.from({length: Math.floor((b.h - 50) / 62)}, (_, k) => [0, 1, 2].map((q) => { const on = (i * 5 + k * 3 + q * 7) % 4 < 2; return <path key={`${k}${q}`} d={blob(b.x + 22 + q * ((b.w - 36) / 3), 760 - b.h + 26 + k * 62, 24, 36, i * 40 + k * 4 + q, 4)} fill={on ? '#ffd07a' : '#56697c'} opacity={on ? (al > 0.1 && (i + k + q) % 2 ? 0.85 - 0.6 * al : 0.75 + 0.12 * wave(t, 2, (i + k) * 0.2)) : 0.5} />; }))}</g>)}
        {/* jalan */}
        <path d="M-20 748H1940V1100H-20Z" fill="#8494a3" opacity={0.95} /><path d={blob(-30, 742, 1980, 40, 77, 12)} fill="#66778a" opacity={0.6} /><path d="M-20 906L1940 880M-20 962L1940 930" stroke="#4d5c6c" strokeWidth={8} opacity={0.7} />{Array.from({length: 15}, (_, i) => { const x = ((i * 160 - run * 160 * 6) % 2400 + 2400) % 2400 - 200; return <path key={i} d={`M${x} ${1024}q50 -7 100 0`} stroke="#dfe7ea" strokeWidth={9} opacity={0.55} strokeLinecap="round" fill="none" />; })}
        {/* pantulan trem */}
        <g transform={`translate(${tx + bx * 0.4} ${ty + 372}) scale(1 -0.85)`} opacity={0.3}>{Tram}</g>{Array.from({length: 11}, (_, i) => <path key={i} d={`M${700 + 26 * wave(t, 2, i * 0.17)} ${776 + i * 25}q240 ${9 * wave(t, 3, i * 0.21)} 480 0t480 0`} stroke="#8fa0ae" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" />)}<rect y={850} width={W} height={230} fill="url(#rf)" opacity={0.6} />
        {/* tiang + wayar */}
        {[0, 1, 2].map((i) => { const x = 2300 - ((run + i / 3) % 1) * 2700; return <g key={i}><path d={`M${x} 790V210`} stroke="#43505e" strokeWidth={15} opacity={0.85} strokeLinecap="round" /><path d={`M${x} 236H${x + 190}M${x} 290L${x + 100} 238`} stroke="#43505e" strokeWidth={8} opacity={0.8} fill="none" strokeLinecap="round" /><path d={`M${x} 214Q${x - 14} 180 ${x - 60} 188`} stroke="#43505e" strokeWidth={9} fill="none" /><circle cx={x - 64} cy={204} r={92} fill="url(#am)" opacity={0.85} /><ellipse cx={x - 64} cy={202} rx={19} ry={12} fill="#fff0c0" /></g>; })}
        <path d={`M-20 330Q480 ${344 + 5 * wave(t, 3)} 1000 ${330 + 5 * wave(t, 5)}T1940 330`} stroke="#3b4654" strokeWidth={6} fill="none" opacity={0.9} /><path d={`M-20 262Q480 ${284 + 4 * wave(t, 2)} 1000 264T1940 262`} stroke="#3b4654" strokeWidth={4} fill="none" opacity={0.65} />
        {/* pantograf + trem */}
        <g transform={`translate(${tx + bx} ${ty})`}>{Tram}<path d={`M380 -152L450 -${152 + (ty - 334 - 152) * 0.5}L400 ${334 - ty + 4}M470 -152L450 -${152 + (ty - 334 - 152) * 0.5}`} stroke="#3b4250" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d={`M340 ${334 - ty}H466`} stroke="#3b4250" strokeWidth={11} strokeLinecap="round" /></g>
        {/* percikan */}
        <g transform={`translate(${tx + bx + 402} 330)`}>{sp > 0.02 && <circle r={190 * sp + 50} fill="url(#sg)" opacity={Math.min(1, sp * 1.3)} />}{SPK.map(([a, v, p], i) => { const k = (t * 12 + p) % 1, d = 240 * v * k; return <path key={i} d={`M${Math.cos(a) * d} ${Math.sin(a) * d * 0.7 + 200 * k * k - 20 * v}l${Math.cos(a) * 19} ${Math.sin(a) * 13 + 14 * k}`} stroke={i % 2 ? '#fff3c4' : '#ffb03a'} strokeWidth={6 * (1 - k) + 1} strokeLinecap="round" opacity={al * (1 - k)} />; })}{al > 0.05 && [0, 1, 2, 3].map((i) => { const s = Math.floor(t * 60) + i * 3, z = (n: number) => 15 * Math.sin(s * 2.3 + n * 1.9); return <path key={i} d={`M0 0L${(i % 2 ? 1 : -1) * 34} ${z(1)}L${(i % 2 ? 1 : -1) * 70} ${z(2)}L${(i % 2 ? 1 : -1) * (110 + i * 10)} ${z(3)}`} stroke="#eaf7ff" strokeWidth={5} fill="none" opacity={al} />; })}</g>
        {/* hujan + riak */}
        {RP.map((q, i) => { const k = (t * q.k + q.p) % 1; return <ellipse key={i} cx={q.x} cy={q.y} rx={6 + 34 * k} ry={2 + 9 * k} fill="none" stroke="#eef4f6" strokeWidth={3} opacity={0.75 * (1 - k)} />; })}
        {RA.map((q, i) => { const k = (t * q.k + q.p) % 1, y = -90 + k * 1260; return <path key={i} d={`M${q.x - k * 170} ${y}l${-q.l * 0.15} ${q.l}`} stroke="#f3f8fa" strokeWidth={3.4} opacity={q.o} strokeLinecap="round" />; })}
        {/* tompok air di tepi */}
        {[[60, 1000, 210], [1850, 90, 190], [1840, 1010, 160]].map(([x, y, s], i) => <ellipse key={i} cx={x} cy={y} rx={s * 1.3} ry={s * (1 + 0.03 * wave(t, 1, i * 0.3))} fill="url(#bl)" />)}
      </svg>
    </AbsoluteFill>
  );
};
