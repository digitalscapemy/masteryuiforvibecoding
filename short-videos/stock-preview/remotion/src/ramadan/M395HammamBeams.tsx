import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hammam sebelum raya: cahaya bintang dari lubang kubah menjadi pancaran dalam wap, bintik cahaya merayap di lantai marmar. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(395);
const st = (R: number, q: number, n = 8) => N(n * 2, (i) => { const a = (i / (n * 2)) * TAU - TAU / 4, k = i % 2 ? q : R; return `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('') + 'Z';
const CX = 960, CY = 330; // pusat kubah (bukaan pandangan ke atas)
const HOLES = [...N(1, () => ({x: CX, y: 96, s: 1.5})), ...N(7, (i) => { const a = Math.PI * (0.08 + (i / 6) * 0.84); return {x: CX - Math.cos(a) * 270, y: 236 - Math.sin(a) * 96, s: 1.12}; }), ...N(11, (i) => { const a = Math.PI * (0.03 + (i / 10) * 0.94); return {x: CX - Math.cos(a) * 500, y: 392 - Math.sin(a) * 178, s: 0.9}; })];
const MOTE = N(80, () => ({x: 300 + r() * 1320, y: 200 + r() * 760, p: r(), s: 1 + r() * 3, k: 1 + Math.floor(r() * 2)}));
const FOG = N(16, () => ({x: r(), y: 700 + r() * 330, s: 0.7 + r() * 0.8, k: r() > 0.5 ? 1 : -1}));
export const M395HammamBeams: React.FC = () => {
  const t = useT(), sh = wave(t, 1) * 110; // matahari bergerak: hala pancaran
  const land = (h: {x: number; y: number}) => { const fy = 800 + (h.y - 90) * 0.42 + ((h.x * 7) % 90) * 0.6; return {x: CX + (h.x - CX) * 1.16 + 210 + sh, y: Math.min(1030, fy)}; };
  const arch = (cx: number, by: number, w: number, h: number) => `M${cx - w} ${by}V${by - h * 0.55}A${w} ${w} 0 0 1 ${cx + w} ${by - h * 0.55}V${by}Z`;
  return (
    <AbsoluteFill style={{background: '#20352f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="dm" gradientUnits="userSpaceOnUse" cx={CX} cy={120} r={900}><stop offset="0" stopColor="#8fb3a0" /><stop offset="0.4" stopColor="#55796b" /><stop offset="1" stopColor="#1d332e" /></radialGradient><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a6f62" /><stop offset="1" stopColor="#24413a" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d6" stopOpacity="0.66" /><stop offset="0.55" stopColor="#ffeebb" stopOpacity="0.2" /><stop offset="1" stopColor="#ffeebb" stopOpacity="0.05" /></linearGradient><radialGradient id="fg"><stop offset="0" stopColor="#e6f2e8" stopOpacity="0.42" /><stop offset="1" stopColor="#d6e8de" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></radialGradient>
          <linearGradient id="mb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe8dc" /><stop offset="1" stopColor="#8fa99c" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6358" /><stop offset="1" stopColor="#6f9486" /></linearGradient><radialGradient id="vg" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#0c1a17" stopOpacity="0" /><stop offset="1" stopColor="#0c1a17" stopOpacity="0.75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* kubah */}
        <path d="M240 480C240 60 560 -140 960 -140C1360 -140 1680 60 1680 480Z" fill="url(#dm)" />{N(9, (i) => <path key={i} d={`M${240 + i * 180} 480C${330 + i * 157} ${170} ${620 + i * 85} -40 960 -140`} stroke="#2f4f45" strokeWidth={4} fill="none" opacity={0.42} />)}{[0.3, 0.58, 0.82].map((k) => <path key={k} d={`M${960 - 720 * k} ${480 * k + 20}C${960 - 660 * k} ${40 * k + 60} ${960 + 660 * k} ${40 * k + 60} ${960 + 720 * k} ${480 * k + 20}`} stroke="#b9d3c2" strokeWidth={3} fill="none" opacity={0.18} />)}
        <path d="M214 470H1706V500H214Z" fill="#b9cbb9" /><path d="M214 500H1706V514H214Z" fill="#1d332e" opacity={0.6} />{N(25, (i) => <path key={i} transform={`translate(${244 + i * 60} 486)`} d="M0 -9L9 0L0 9L-9 0Z" fill="#c4823a" />)}
        {/* dinding: gerbang & ceruk */}
        {[[360, 270], [960, 330], [1560, 270]].map(([x, h], i) => <g key={x}><path d={arch(x, 850, i === 1 ? 190 : 150, h + 60)} fill="#a9bfac" /><path d={arch(x, 850, i === 1 ? 164 : 126, h + 26)} fill="#1a2f2a" />{i === 1 ? <g><path d={arch(x, 850, 130, 280)} fill="#c98f52" opacity={0.35 + 0.05 * wave(t, 1)} /><path d="M960 560V640" stroke="#1a2f2a" strokeWidth={5} /><g transform={`translate(960 640) rotate(${wave(t, 2) * 4})`}><circle cy={34} r={120} fill="url(#gl)" opacity={0.4} /><path d="M-20 0H20L34 36L20 72H-20L-34 36Z" fill="#ffe7ae" stroke="#6d4620" strokeWidth={5} /></g></g>
          : <g>{/* kurna + paip tembaga */}<path d={`M${x - 90} 780H${x + 90}C${x + 86} 830 ${x + 50} 846 ${x} 848C${x - 50} 846 ${x - 86} 830 ${x - 90} 780Z`} fill="url(#mb)" /><ellipse cx={x} cy={780} rx={90} ry={16} fill="#eef4ea" /><ellipse cx={x} cy={781} rx={76} ry={11} fill="#5fb0b4" />{N(3, (k) => { const u = (t * 3 + k / 3 + i * 0.1) % 1; return <ellipse key={k} cx={x} cy={781} rx={8 + u * 62} ry={1.5 + u * 9} fill="none" stroke="#e4fbf4" strokeWidth={3 * (1 - u)} />; })}<path d={`M${x - 34} 676H${x + 34}M${x} 664V696Q${x} 710 ${x + 4} 716`} stroke="#c4823a" strokeWidth={13} strokeLinecap="round" fill="none" /><circle cx={x} cy={672} r={17} fill="#e0a45a" /><path d={`M${x + 1} 718C${x + 1 + wave(t, 5) * 1.5} 740 ${x - 1} 760 ${x - 3} 780H${x + 12}C${x + 10} 760 ${x + 9} 740 ${x + 9} 718Z`} fill="#dff6f2" opacity={0.9} />{N(4, (k) => { const u = (t * 7 + k / 4) % 1; return <path key={k} d={`M${x + 3 + (k % 2) * 3} ${720 + u * 46}v14`} stroke="#6fb8ba" strokeWidth={2.6} strokeLinecap="round" />; })}</g>}</g>)}
        {[620, 700, 1220, 1300].map((x, i) => <g key={x}><rect x={x - 17} y={514} width={34} height={336} fill={i % 2 ? '#8fa99a' : '#a9bfac'} /><rect x={x - 10} y={514} width={8} height={336} fill="#dfeadc" opacity={0.5} /><path d={`M${x - 27} 514H${x + 27}L${x + 17} 552H${x - 17}Z`} fill="#c9d8c6" /><rect x={x - 25} y={832} width={50} height={20} fill="#c9d8c6" /></g>)}
        {/* lantai marmar */}
        <path d="M-20 850H1940V1100H-20Z" fill="url(#fl)" />{N(19, (i) => <path key={i} d={`M${CX + (i - 9) * 108} 850L${CX + (i - 9) * 262} 1090`} stroke="#28463d" strokeWidth={3} opacity={0.6} />)}{[876, 912, 962, 1032].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#28463d" strokeWidth={3} opacity={0.6} />)}
        {/* batu perut (gobek tasi) */}
        <path d="M590 926L740 868H1180L1330 926L1180 992H740Z" fill="url(#mb)" /><path d="M590 926L740 992V1034L590 962ZM740 992H1180V1034H740ZM1180 992L1330 926V962L1180 1034Z" fill="#6f8c7e" /><path d="M740 992H1180V1034H740Z" fill="#86a294" />{N(5, (i) => <path key={i} transform={`translate(${800 + i * 80} 1014)`} d={st(13, 8)} fill="#c4823a" />)}<path transform="translate(960 930) scale(1 0.42)" d={st(104, 60, 8)} fill="#c4823a" opacity={0.6} /><path transform="translate(960 930) scale(1 0.42)" d={st(66, 38, 8)} fill="#dfe8dc" />
        {/* baldi tembaga, tuala */}
        <g transform="translate(1150 926)"><path d="M-44 -62H44L34 0Q0 12 -34 0Z" fill="#c4823a" /><path d="M6 -62H44L34 0Q20 7 6 8Z" fill="#8a5220" /><ellipse cy={-62} rx={44} ry={10} fill="#f0bd7a" /><ellipse cy={-61} rx={37} ry={7} fill="#5fb0b4" /><path d="M-44 -62C-40 -118 40 -118 44 -62" stroke="#8a5220" strokeWidth={5} fill="none" /></g><g transform="translate(790 936)">{['#d9604a', '#f3ead2', '#3f8f8a'].map((c, i) => <g key={i}><rect x={-62} y={-24 - i * 21} width={124} height={21} rx={9} fill={c} /><path d={`M-40 ${-24 - i * 21}v21M-28 ${-24 - i * 21}v21`} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>)}</g>
        {/* bintik cahaya di lantai */}
        {HOLES.map((h, i) => { const p = land(h), o = 0.62 + 0.22 * wave(t, 1, i * 0.17); return <g key={i} transform={`translate(${p.x} ${p.y})`}><ellipse rx={74 * h.s} ry={24 * h.s} fill="url(#gl)" opacity={0.5 * o} /><path transform={`scale(1 0.36) rotate(${sh * 0.1})`} d={st(38 * h.s, 24 * h.s)} fill="#fffbe2" opacity={o} /></g>; })}
        {/* pancaran */}
        <g style={{mixBlendMode: 'screen'}}>{HOLES.map((h, i) => { const p = land(h), w0 = 11 * h.s, w1 = 42 * h.s, o = 0.6 + 0.3 * wave(t, 1 + (i % 2), i * 0.21); return <path key={i} d={`M${h.x - w0} ${h.y}H${h.x + w0}L${p.x + w1} ${p.y}Q${p.x} ${p.y + 15} ${p.x - w1} ${p.y}Z`} fill="url(#bm)" opacity={o} />; })}</g>
        {HOLES.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y}) scale(${h.s} ${h.s * 0.82})`}><circle r={62} fill="url(#gl)" opacity={0.6 + 0.1 * wave(t, 2, i * 0.2)} /><path d={st(30, 19)} fill="#2f4f45" /><path d={st(24, 15)} fill="#fffdf0" /></g>)}
        {FOG.map((f, i) => { const u = (f.x + f.k * t + 1) % 1; return <ellipse key={i} cx={-500 + u * (W + 1000)} cy={f.y} rx={430 * f.s} ry={104 * f.s} fill="url(#fg)" opacity={Math.min(1, Math.sin(u * Math.PI) * 2.4)} />; })}
        {MOTE.map((m, i) => { const u = (t * m.k + m.p) % 1; return <circle key={i} cx={m.x + Math.sin(u * TAU) * 26} cy={m.y + 60 - u * 120} r={m.s} fill="#fff8dc" opacity={0.75 * Math.sin(u * Math.PI)} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
