import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola salji berisi masjid kecil; serpih emas berpusar dalam cecair. */
const CX = 660, CY = 470, RB = 350;
const R = mulberry32(231);
const FL = Array.from({length: 190}, () => ({r: 30 + Math.sqrt(R()) * 300, y: R(), a: R() * TAU, k: 1 + Math.floor(R() * 2), p: R(), s: 2.4 + R() * 6, g: R() > 0.45, v: 1 + Math.floor(R() * 2)}));
const BK = Array.from({length: 30}, () => ({x: 1000 + R() * 940, y: R() * 640, r: 16 + R() * 60, p: R(), c: ['#ffcf8a', '#ff9d6a', '#ffe7c0', '#e8718a'][Math.floor(R() * 4)]}));
const Tower: React.FC<{x: number; h: number; s?: number}> = ({x, h, s = 1}) => <g transform={`translate(${x} 0) scale(${s} 1)`}><rect x={-15} y={-h} width={30} height={h} fill="url(#wl)" /><rect x={-21} y={-h * 0.72} width={42} height={12} fill="#f3e2c6" /><rect x={-21} y={-h - 4} width={42} height={12} fill="#f3e2c6" /><path d={`M-13 ${-h - 4}C-22 ${-h - 34} -6 ${-h - 44} 0 ${-h - 74}C6 ${-h - 44} 22 ${-h - 34} 13 ${-h - 4}Z`} fill="url(#dm)" /><path d={`M-5 ${-h * 0.5}v-22q5 -10 10 0v22ZM-5 ${-h * 0.86}v-16q5 -10 10 0v16Z`} fill="#ffcf6b" /></g>;
export const M431SnowGlobe: React.FC = () => {
  const t = useT();
  const flake = (f: (typeof FL)[0], i: number) => {
    const q = (f.y - t * f.v * 0 + 1) % 1, v = (f.p + t * f.k) % 1, a = f.a + TAU * t * f.k, rise = Math.sin(TAU * v), y = CY + 40 - 250 * (q - 0.3) + rise * 90, lim = Math.sqrt(Math.max(0, (RB - 26) ** 2 - (y - CY) ** 2)), rr = Math.min(f.r, lim), x = CX + Math.cos(a) * rr, z = Math.sin(a), tw = Math.abs(wave(t, 5 + (i % 4), f.p));
    if (y > CY + 196) return null; return {x, y, z, i, el: <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(f.s * (0.8 + 0.4 * z) / 5).toFixed(3)}) rotate(${i * 50 + t * 360})`} opacity={0.55 + 0.45 * tw}>{f.g ? <path d="M0 -6L1.5 -1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5 -1.5Z" fill={tw > 0.6 ? '#fffbe0' : '#ffd36b'} /> : <circle r={4.4} fill="#fff" />}</g>};
  };
  const fl = FL.map(flake).filter((q): q is NonNullable<ReturnType<typeof flake>> => !!q);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d0d1d" /><stop offset="0.55" stopColor="#7c1f33" /><stop offset="1" stopColor="#4a1022" /></linearGradient>
          <radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={760}><stop offset="0" stopColor="#ffb98a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffb98a" stopOpacity={0} /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.6" r="0.62"><stop offset="0" stopColor="#8fd3f0" /><stop offset="0.55" stopColor="#3d7fb8" /><stop offset="1" stopColor="#12305f" /></radialGradient>
          <radialGradient id="gs" cx="0.36" cy="0.28" r="0.78"><stop offset="0" stopColor="#fff" stopOpacity={0.34} /><stop offset="0.35" stopColor="#fff" stopOpacity={0.04} /><stop offset="0.82" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#e6f6ff" stopOpacity={0.6} /></radialGradient>
          <linearGradient id="wl"><stop offset="0" stopColor="#fff8ea" /><stop offset="1" stopColor="#cdb8a8" /></linearGradient>
          <linearGradient id="dm"><stop offset="0" stopColor="#ffe9a6" /><stop offset="0.5" stopColor="#e2a23a" /><stop offset="1" stopColor="#8f5a18" /></linearGradient>
          <linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#3b170e" /><stop offset="0.3" stopColor="#a65c34" /><stop offset="0.6" stopColor="#7b3c20" /><stop offset="1" stopColor="#2c0f09" /></linearGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a2c" /><stop offset="1" stopColor="#3a180e" /></linearGradient>
          <clipPath id="gc"><circle cx={CX} cy={CY} r={RB - 6} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={0.09 + 0.06 * wave(t, 1 + (i % 2), b.p)} />)}
        <rect width={W} height={H} fill="url(#lt)" />
        <path d={`M0 905H${W}V${H}H0Z`} fill="url(#sf)" /><path d={`M0 907H${W}`} stroke="#d98f5e" strokeWidth={5} opacity={0.7} /><path d={Array.from({length: 6}, (_, i) => `M0 ${936 + i * 25}C600 ${926 + i * 25} 1200 ${946 + i * 25} ${W} ${932 + i * 25}`).join('')} stroke="#2a0f08" strokeWidth={3} fill="none" opacity={0.4} />
        <ellipse cx={CX} cy={952} rx={420} ry={30} fill="#1b0708" opacity={0.65} /><ellipse cx={CX + 40} cy={985} rx={300} ry={18} fill="#9fdcff" opacity={0.16 + 0.04 * wave(t, 2)} />
        <circle cx={CX} cy={CY} r={RB} fill="url(#in)" />
        <g clipPath="url(#gc)">
          {fl.filter((f) => f.z < 0).map((f) => f.el)}
          <path d={`M${CX - 360} ${CY + 210}C${CX - 200} ${CY + 130} ${CX - 60} ${CY + 170} ${CX + 60} ${CY + 150}C${CX + 200} ${CY + 130} ${CX + 300} ${CY + 170} ${CX + 380} ${CY + 200}V${CY + 400}H${CX - 360}Z`} fill="#d8ecf7" />
          <g transform={`translate(${CX} ${CY + 190})`}>
            <Tower x={-176} h={190} s={0.86} /><Tower x={176} h={190} s={0.86} /><Tower x={-112} h={270} /><Tower x={112} h={270} />
            <path d="M-88 -120C-104 -190 -52 -214 0 -276C52 -214 104 -190 88 -120Z" fill="url(#dm)" /><path d="M-60 -130C-68 -180 -34 -204 -6 -238" stroke="#fff6d2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /><path d="M0 -276V-306" stroke="#e2a23a" strokeWidth={6} /><path d="M10 -334A17 17 0 1 0 12 -306A13 13 0 1 1 10 -334Z" fill="#ffe08a" />
            <rect x={-150} y={-124} width={300} height={130} fill="url(#wl)" /><rect x={-158} y={-134} width={316} height={16} fill="#f3e2c6" />
            {[-110, -58, 58, 110].map((x, i) => <path key={x} d={`M${x - 15} 6V-54C${x - 15} -76 ${x - 4} -80 ${x} -92C${x + 4} -80 ${x + 15} -76 ${x + 15} -54V6Z`} fill="#ffc95e" opacity={0.82 + 0.18 * wave(t, 3, i * 0.25)} />)}<path d="M-28 6V-56C-28 -84 -8 -90 0 -106C8 -90 28 -84 28 -56V6Z" fill="#8a4f22" /><path d="M-18 6V-52C-18 -72 -4 -78 0 -88C4 -78 18 -72 18 -52V6Z" fill="#ffdf8f" />
            {[-228, 222].map((x, i) => <g key={x} transform={`translate(${x} 10)`}><path d="M0 -130L38 -50H18L48 0H-48L-18 -50H-38Z" fill="#2c6d63" /><path d="M0 -130L16 -96L4 -100L-10 -92L-16 -96ZM-24 -50L-6 -58L10 -48L28 -56L38 -50H-38Z" fill="#fff" opacity={i ? 0.95 : 0.9} /></g>)}
          </g>
          <path d={`M${CX - 380} ${CY + 230}C${CX - 240} ${CY + 176} ${CX - 80} ${CY + 200} ${CX + 40} ${CY + 196}C${CX + 180} ${CY + 190} ${CX + 300} ${CY + 200} ${CX + 380} ${CY + 240}V${CY + 420}H${CX - 380}Z`} fill="#fff" /><path d={`M${CX - 300} ${CY + 214}C${CX - 160} ${CY + 186} ${CX - 60} ${CY + 206} ${CX + 60} ${CY + 200}`} stroke="#bfe0f2" strokeWidth={7} fill="none" strokeLinecap="round" />
          {fl.filter((f) => f.z >= 0).map((f) => f.el)}
        </g>
        <circle cx={CX} cy={CY} r={RB} fill="url(#gs)" /><circle cx={CX} cy={CY} r={RB} fill="none" stroke="#e8f7ff" strokeWidth={5} opacity={0.7} />
        <path d={`M${CX - 268} ${CY - 128}A298 298 0 0 1 ${CX - 126} ${CY - 270}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.75} /><circle cx={CX - 284} cy={CY - 74} r={12} fill="#fff" opacity={0.75} /><path d={`M${CX + 262} ${CY + 152}A304 304 0 0 1 ${CX + 180} ${CY + 244}`} stroke="#bfe9ff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5} />
        {/* tapak */}
        <path d={`M${CX - 236} ${CY + 262}C${CX - 120} ${CY + 306} ${CX + 120} ${CY + 306} ${CX + 236} ${CY + 262}L${CX + 262} ${CY + 330}C${CX + 130} ${CY + 372} ${CX - 130} ${CY + 372} ${CX - 262} ${CY + 330}Z`} fill="url(#dm)" />
        <path d={`M${CX - 262} ${CY + 330}C${CX - 130} ${CY + 372} ${CX + 130} ${CY + 372} ${CX + 262} ${CY + 330}L${CX + 318} ${CY + 446}C${CX + 160} ${CY + 494} ${CX - 160} ${CY + 494} ${CX - 318} ${CY + 446}Z`} fill="url(#wd)" /><path d={`M${CX - 308} ${CY + 424}C${CX - 150} ${CY + 472} ${CX + 150} ${CY + 472} ${CX + 308} ${CY + 424}`} stroke="#e2a23a" strokeWidth={7} fill="none" />
        {[-2, -1, 0, 1, 2].map((k) => <g key={k} transform={`translate(${CX + k * 104} ${CY + 404 + 0 - Math.abs(k) ** 2 * 4.4}) scale(${1 - Math.abs(k) * 0.1} 1)`}><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 15 : 27; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill="#e2a23a" /><circle r={7} fill="#5a2814" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
