import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const IN = '#2f2a22', r = mulberry32(200), ST = {stroke: IN, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const FOX = Array.from({length: 60}, () => [r() * W, r() * H, 3 + r() * 26, r() * 0.13]);
const C = [['#3f7a5c', '#26523d'], ['#b8653a', '#86431f'], ['#3f6a86', '#27475e'], ['#a8892f', '#75601c'], ['#8f3a4a', '#63222f'], ['#5e5a8a', '#3d3a60']];
const legs = (n: number, x: number, w: number, y0: number, dy: number, f: number) => [-1, 1].flatMap((s) => Array.from({length: n}, (_, i) => { const y = y0 + i * dy, k = (i - (n - 1) / 2) / n, tw = f * (i % 2 ? 1 : -1) * s; return <path key={`${s}${i}`} d={`M${s * x} ${y}L${s * (x + w * 0.5)} ${y + k * 40 - 8 + tw}L${s * (x + w)} ${y + k * 96 + 12 + tw * 1.6}`} fill="none" {...ST} />; }));
/** Enam spesies malware berbeza bentuk. */
const Bug: React.FC<{k: number; f: number; t: number}> = ({k, f, t}) => { const [a, b] = C[k]; switch (k) {
  case 0: return <g>{legs(3, 40, 60, -14, 36, f)}<path d={`M-14 -92Q${-30 + f} -126 ${-50 + f} -128M14 -92Q${30 - f} -126 ${50 - f} -128`} fill="none" {...ST} /><circle cy={-76} r={24} fill={b} {...ST} /><path d="M-50 -10C-50 -54 -26 -62 0 -62S50 -54 50 -10C50 50 26 84 0 88C-26 84 -50 50 -50 -10Z" fill={a} {...ST} /><path d="M0 -60V86M-34 -26h14l10 14v26M34 -26h-14l-10 14v26M-32 26h12l8 14M32 26h-12l-8 14" fill="none" {...ST} strokeWidth={4} /></g>;
  case 1: return <g>{Array.from({length: 7}, (_, i) => { const x = 16 * Math.sin(i * 1.05 + t * 6.2832 * 2); return <g key={i} transform={`translate(${x} ${84 - i * 28})`}><path d={`M-24 0l-24 ${8 + f * 0.6}M24 0l24 ${8 - f * 0.6}`} fill="none" {...ST} strokeWidth={4} /><circle r={27 - (6 - i) * 1.6} fill={i % 2 ? b : a} {...ST} /></g>; })}<g transform={`translate(${16 * Math.sin(7 * 1.05 + t * 6.2832 * 2)} -108)`}><circle r={29} fill={a} {...ST} /><circle cx={-10} cy={-6} r={6} fill="#f6ecd2" /><circle cx={10} cy={-6} r={6} fill="#f6ecd2" /><path d={`M-10 -28l${-10 + f * 0.4} -20M10 -28l${10 + f * 0.4} -20`} fill="none" {...ST} /></g></g>;
  case 2: return <g>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + f * 0.7})`}><path d="M0 -54V-84" fill="none" {...ST} /><circle cy={-92} r={10} fill={i % 2 ? a : b} {...ST} strokeWidth={4} /></g>)}<path d={Array.from({length: 8}, (_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 4 + 0.39) * 60} ${Math.sin((i * Math.PI) / 4 + 0.39) * 60}`).join('') + 'Z'} fill={a} {...ST} /><path d="M-22 -22h22l22 22v22M-22 0v22h22" fill="none" {...ST} strokeWidth={4} /><circle cx={-22} cy={-22} r={7} fill="#f6ecd2" {...ST} strokeWidth={4} /><circle cx={22} cy={24} r={7} fill="#f6ecd2" {...ST} strokeWidth={4} /></g>;
  case 3: return <g>{legs(4, 36, 78, -34, 24, f)}<ellipse cy={36} rx={50} ry={60} fill={a} {...ST} /><circle cy={-42} r={33} fill={b} {...ST} />{[[-14, -56, 6], [14, -56, 6], [-24, -42, 4], [24, -42, 4]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#f6ecd2" />)}<path d="M0 4L24 36L0 68L-24 36ZM0 20V54" fill="none" {...ST} strokeWidth={4} /></g>;
  case 4: return <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (1 - Math.abs(f) * 0.012)} 1)`}><path d="M8 -40C50 -120 124 -108 118 -46C116 -4 60 10 8 0Z" fill={a} {...ST} /><path d="M8 6C60 8 100 40 84 84C56 104 20 60 8 34Z" fill={b} {...ST} /><circle cx={78} cy={-58} r={17} fill="#f6ecd2" {...ST} strokeWidth={4} /><path d="M30 -40l24 -24M24 -16h44M30 30l28 26" fill="none" {...ST} strokeWidth={4} /></g>)}<rect x={-11} y={-62} width={22} height={128} rx={11} fill={IN} /><path d="M-4 -62Q-20 -100 -40 -106M4 -62Q20 -100 40 -106" fill="none" {...ST} /></g>;
  default: return <g>{legs(3, 34, 66, -20, 30, f)}<path d={`M0 74C${20 + f} 118 ${64 + f} 116 ${66 + f} 70C${66 + f} 50 ${50 + f} 44 ${44 + f} 56`} fill="none" stroke={IN} strokeWidth={21} strokeLinecap="round" /><path d={`M0 74C${20 + f} 118 ${64 + f} 116 ${66 + f} 70C${66 + f} 50 ${50 + f} 44 ${44 + f} 56`} fill="none" stroke={b} strokeWidth={12} strokeLinecap="round" />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 26} -50C${s * 60} -60 ${s * 74} -84 ${s * 60} -108`} fill="none" {...ST} strokeWidth={8} /><path d={`M${s * 60} -104c${s * -26} -8 ${s * -24} -40 ${s * 2} -46c${s * -4} 14 ${s * 2} 22 ${s * 10} 22c${s * 2} -10 ${s * 12} -16 ${s * 18} -14c${s * 10} 20 ${s * -6} 40 ${s * -30} 38Z`} fill={a} {...ST} /></g>)}<path d="M-36 -44C-30 -66 30 -66 36 -44L26 74C10 86 -10 86 -26 74Z" fill={a} {...ST} /><path d="M-35 -20H35M-32 8H32M-29 36H29M-26 60H26" fill="none" {...ST} strokeWidth={4} /><circle cx={-12} cy={-44} r={6} fill="#f6ecd2" /><circle cx={12} cy={-44} r={6} fill="#f6ecd2" /></g>;
} };
const ORD = [[0, 2, 4, 1, 3, 5], [3, 5, 1, 0, 4, 2], [4, 1, 0, 5, 2, 3]];
/** Papan spesimen muzium gaya ilustrasi vintage: spesies malware dicucuk jarum, kaki berkedut, kad berpusing bergilir memaparkan spesies lain. */
export const Y100SpecimenBoard: React.FC = () => {
  const t = useT(), CW = 268, CH = 292, X0 = 960 - CW * 2.5 - 40, Y0 = 118;
  return (
    <AbsoluteFill style={{background: '#efe2c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a86a3a" /><stop offset="0.5" stopColor="#7a4522" /><stop offset="1" stopColor="#4d2811" /></linearGradient><radialGradient id="pp" cx="0.45" cy="0.4" r="0.8"><stop offset="0" stopColor="#fbf3dc" /><stop offset="1" stopColor="#e3d1a8" /></radialGradient><linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.32" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><radialGradient id="pn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd9c9" /><stop offset="0.5" stopColor="#d0402a" /><stop offset="1" stopColor="#7a1a10" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#fr)" /><rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke="#d9a06a" strokeWidth={6} opacity={0.6} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="#3a1f0d" /><rect x={72} y={72} width={W - 144} height={H - 144} fill="url(#pp)" /><path d={`M72 72H${W - 72}L${W - 100} 100H100V${H - 100}L72 ${H - 72}Z`} fill="#3a1f0d" opacity={0.2} />
        {FOX.map(([x, y, q, o], i) => <circle key={i} cx={x} cy={y} r={q} fill="#a8763a" opacity={o} />)}
        <rect x={100} y={100} width={W - 200} height={H - 200} fill="none" stroke={IN} strokeWidth={3} opacity={0.55} />
        {ORD.map((row, j) => row.map((k0, i) => {
          const n = j * 6 + i, u = (((t - (i + j * 1.3) * 0.045) % 1) + 1) % 1, k2 = (k0 + 3) % 6, a = u < 0.07 ? u / 0.07 : u < 0.5 ? 1 : u < 0.57 ? 1 + (u - 0.5) / 0.07 : 2, e = a % 1, sm = e * e * (3 - 2 * e), th = Math.PI * (Math.floor(a) + sm), cs = Math.abs(Math.cos(th)), alt = Math.cos(th) < 0, x = X0 + i * (CW + 16) - 8, y = Y0 + j * (CH - 6), f = wave(t, 6 + (n % 3) * 2, n * 0.17) * 5 * (0.4 + 0.6 * Math.max(0, wave(t, 1, n * 0.23)));
          return (
            <g key={n} transform={`translate(${x} ${y + CH / 2 - 8}) scale(${Math.max(0.02, cs)} 1)`}>
              <rect x={-118} y={-130} width={236} height={262} rx={5} fill={IN} opacity={0.2} transform="translate(7 9)" /><rect x={-118} y={-130} width={236} height={262} rx={5} fill={alt ? '#e9efe0' : '#fbf5e2'} stroke={IN} strokeWidth={3} /><rect x={-108} y={-120} width={216} height={242} rx={3} fill="none" stroke={IN} strokeWidth={1.8} opacity={0.5} />
              <g transform="translate(0 -14) scale(0.78)"><g transform="translate(9 12)" opacity={0.16}><ellipse rx={80} ry={84} fill={IN} /></g><Bug k={alt ? k2 : k0} f={f} t={t} /></g>
              <circle cx={3} cy={-20} r={11} fill={IN} opacity={0.35} /><circle cy={-26} r={10.5} fill="url(#pn)" stroke={IN} strokeWidth={2.4} />
              <rect x={-62} y={92} width={124} height={8} rx={4} fill={IN} opacity={0.55} /><rect x={-40} y={106} width={80} height={6} rx={3} fill={IN} opacity={0.35} />
            </g>
          );
        }))}
        <path d="M-300 0H-90L330 1080H60Z" fill="url(#gs)" transform={`translate(${-420 + t * 2800} 0)`} /><rect x={72} y={72} width={W - 144} height={H - 144} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
