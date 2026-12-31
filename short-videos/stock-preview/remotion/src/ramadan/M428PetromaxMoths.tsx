import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Komik halftone: lampu petromaks di beranda, kelkatu mengelilingi cahaya. */
const LX = 610, LY = 500, INK = '#101426';
const R = mulberry32(1955);
const G = 34;
const HT = (() => { const o: {x: number; y: number; d: number; a: number}[] = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 66; i++) { const x = i * G * 0.92 + (j % 2) * G * 0.46, y = j * G * 0.8; o.push({x, y, d: Math.hypot(x - LX, (y - LY) * 1.05), a: Math.atan2(y - LY, x - LX)}); } return o.filter((q) => q.d < 1050); })();
const MOTH = Array.from({length: 11}, (_, i) => ({rx: 210 + R() * 270, ry: 130 + R() * 210, p: i / 11 + R() * 0.05, k: i % 3 === 0 ? 2 : 1, d: i % 2 ? 1 : -1, t: R() * 1.2 - 0.6, s: 0.55 + R() * 0.65, w: 11 + Math.floor(R() * 5), c: ['#ffe7b8', '#f7b26a', '#d9e3f0'][i % 3], y: R() * 80 - 60}));
const Moth: React.FC<{f: number; c: string}> = ({f, c}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[1, -1].map((s) => <g key={s} transform={`scale(${s * f} 1)`}><path d="M4 -4C22 -50 66 -58 78 -40C82 -14 50 10 6 8Z" fill={c} /><path d="M5 4C34 8 48 26 40 44C22 52 8 34 3 16Z" fill={c} /><circle cx={50} cy={-28} r={8} fill="#c8553d" strokeWidth={3} /><path d="M20 -14L60 -44" strokeWidth={2.5} /></g>)}
    <path d="M0 -22C9 -14 9 22 0 36C-9 22 -9 -14 0 -22Z" fill="#7a4a34" /><path d="M-3 -22C-8 -36 -16 -40 -22 -40M3 -22C8 -36 16 -40 22 -40" fill="none" strokeWidth={3} />
  </g>
);
export const M428PetromaxMoths: React.FC = () => {
  const t = useT(), hs = 1 + 0.035 * wave(t, 8) + 0.03 * wave(t, 13, 0.2), sw = wave(t, 1) * 1.6;
  const ms = MOTH.map((m, i) => { const a = TAU * (m.p + m.d * m.k * t), z = Math.sin(a), X = Math.cos(a) * m.rx, Y0 = z * m.ry * 0.5 + 26 * wave(t, 3, m.p), x = LX + X * Math.cos(m.t) - Y0 * Math.sin(m.t), y = LY + m.y + X * Math.sin(m.t) * 0.7 + Y0 * Math.cos(m.t); return {i, x, y, z, s: m.s * (0.85 + 0.3 * z), f: 0.55 + 0.45 * wave(t, m.w * 4, m.p), r: (-Math.sin(a) * m.d * 26) + 10 * wave(t, 2, m.p), c: m.c}; });
  const draw = (m: (typeof ms)[0]) => <g key={m.i} transform={`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.s})`}><Moth f={m.f} c={m.c} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#1b2550" />
        {/* papan dinding */}
        {Array.from({length: 9}, (_, i) => <g key={i}><rect y={i * 112} width={W} height={106} fill={i % 2 ? '#212d5e' : '#1f2a58'} /><path d={`M0 ${i * 112 + 108}H${W}`} stroke={INK} strokeWidth={7} /><path d={`M${(i * 431) % 1700} ${i * 112 + 40}h${120 + (i * 53) % 160}M${(i * 911) % 1700} ${i * 112 + 72}h${90 + (i * 31) % 120}`} stroke={INK} strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g>)}
        {/* cahaya halftone */}
        <circle cx={LX} cy={LY} r={330 * hs} fill="#ffcf4d" /><circle cx={LX} cy={LY} r={215 * hs} fill="#fff0a8" />
        <g fill="#ffcf4d">{HT.map((q, i) => { const k = 1 - (q.d - 250) / (640 + 60 * wave(t, 2, q.d / 420)), r = q.d < 300 ? 0 : 19 * Math.max(0, k) * hs; return r > 1 && <circle key={i} cx={q.x} cy={q.y} r={r} />; })}</g>
        <g fill="#f08a3c">{HT.map((q, i) => { const r = q.d < 215 || q.d > 400 ? 0 : 9 * Math.sin(((q.d - 215) / 185) * Math.PI); return r > 1 && <circle key={i} cx={q.x} cy={q.y} r={r} />; })}</g>
        {/* garis aksi */}
        <g stroke={INK} strokeLinecap="round">{Array.from({length: 40}, (_, i) => { const a = (i * TAU) / 40, l = 1 + 0.35 * wave(t, 5, (i * 7) / 40), r0 = 430 + (i % 3) * 40; return <path key={i} d={`M${LX + Math.cos(a) * r0} ${LY + Math.sin(a) * r0}L${LX + Math.cos(a) * (r0 + 70 * l)} ${LY + Math.sin(a) * (r0 + 70 * l)}`} strokeWidth={6 - (i % 3)} opacity={0.55} />; })}</g>
        {/* rasuk + cangkuk */}
        <rect x={-20} y={-10} width={W + 40} height={92} fill="#7a4326" stroke={INK} strokeWidth={9} /><path d={`M0 30H700M860 52H${W}M300 58H620`} stroke={INK} strokeWidth={5} opacity={0.6} /><path d={`M0 12H${W}`} stroke="#c47a45" strokeWidth={9} opacity={0.8} />
        {ms.filter((m) => m.z < 0).map(draw)}
        <g transform={`rotate(${sw} ${LX} 90)`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${LX} 76V130C${LX} 158 ${LX + 34} 158 ${LX + 34} 134`} fill="none" strokeWidth={15} />
          <path d={`M${LX - 124} 560C${LX - 190} 330 ${LX - 100} 150 ${LX + 8} 148C${LX + 110} 150 ${LX + 190} 330 ${LX + 124} 560`} fill="none" strokeWidth={13} /><path d={`M${LX - 124} 560C${LX - 190} 330 ${LX - 100} 150 ${LX + 8} 148C${LX + 110} 150 ${LX + 190} 330 ${LX + 124} 560`} fill="none" stroke="#c9d3e6" strokeWidth={5} />
          {/* tudung */}
          <path d={`M${LX - 60} 270C${LX - 60} 226 ${LX + 60} 226 ${LX + 60} 270Z`} fill="#d9e0ee" /><path d={`M${LX - 104} 320C${LX - 96} 276 ${LX + 96} 276 ${LX + 104} 320Z`} fill="#aeb9d2" /><path d={`M${LX - 150} 352C${LX - 130} 316 ${LX + 130} 316 ${LX + 150} 352Z`} fill="#d9e0ee" /><path d={`M${LX - 40} 246H${LX + 20}M${LX - 74} 300H${LX + 30}`} stroke="#fff" strokeWidth={8} />
          {/* kaca + mantel */}
          <path d={`M${LX - 100} 352H${LX + 100}L${LX + 108} 590H${LX - 108}Z`} fill="#fff6c4" /><path d={`M${LX - 44} 410C${LX - 74} 460 ${LX - 60} 540 ${LX} 548C${LX + 60} 540 ${LX + 74} 460 ${LX + 44} 410Z`} fill="#ffffff" stroke="#f0a03c" strokeWidth={7} transform={`translate(${LX} 480) scale(${hs}) translate(${-LX} -480)`} /><path d={`M${LX - 28} 440Q${LX} 470 ${LX + 28} 440M${LX - 40} 476Q${LX} 506 ${LX + 40} 476M${LX - 34} 514Q${LX} 536 ${LX + 34} 514`} stroke="#f0a03c" strokeWidth={4} fill="none" /><path d={`M${LX - 34} 352V408H${LX + 34}V352`} fill="#aeb9d2" />
          <path d={`M${LX - 66} 356V586M${LX + 66} 356V586`} strokeWidth={5} /><path d={`M${LX - 84} 380V540`} stroke="#fff" strokeWidth={10} />
          {/* tangki */}
          <path d={`M${LX - 124} 590H${LX + 124}V622H${LX - 124}Z`} fill="#aeb9d2" /><path d={`M${LX - 158} 700C${LX - 164} 640 ${LX - 120} 622 ${LX} 622C${LX + 120} 622 ${LX + 164} 640 ${LX + 158} 700C${LX + 150} 760 ${LX + 90} 772 ${LX} 772C${LX - 90} 772 ${LX - 150} 760 ${LX - 158} 700Z`} fill="#d43f32" /><path d={`M${LX + 60} 626C${LX + 150} 640 ${LX + 162} 660 ${LX + 158} 700C${LX + 150} 760 ${LX + 90} 772 ${LX + 30} 772C${LX + 90} 750 ${LX + 110} 690 ${LX + 60} 626Z`} fill="#8f2430" stroke="none" /><path d={`M${LX - 126} 672C${LX - 112} 652 ${LX - 80} 646 ${LX - 50} 646`} stroke="#ffb0a0" strokeWidth={13} fill="none" />
          <circle cx={LX - 10} cy={704} r={32} fill="#fff6e0" /><path d={`M${LX - 10} 704L${LX - 10 + 21 * Math.sin(0.6 + 0.3 * wave(t, 3))} ${704 - 21 * Math.cos(0.6 + 0.3 * wave(t, 3))}`} strokeWidth={6} /><path d={`M${LX + 154} 690H${LX + 214}M${LX + 206} 668V712`} strokeWidth={15} /><path d={`M${LX - 100} 772V796H${LX + 100}V772`} fill="#aeb9d2" />
        </g>
        {ms.filter((m) => m.z >= 0).map(draw)}
        {/* pagar beranda */}
        <g stroke={INK} strokeWidth={9} strokeLinejoin="round">{Array.from({length: 17}, (_, i) => <path key={i} d={`M${20 + i * 120} 940C${-6 + i * 120} 976 ${-6 + i * 120} 1010 ${20 + i * 120} 1090H${64 + i * 120}C${90 + i * 120} 1010 ${90 + i * 120} 976 ${64 + i * 120} 940Z`} fill="#93522c" />)}<rect x={-20} y={890} width={W + 40} height={58} fill="#b5683a" /><path d={`M0 906H${W}`} stroke="#ffcf7a" strokeWidth={8} opacity={0.85} /></g>
      </svg>
    </AbsoluteFill>
  );
};
