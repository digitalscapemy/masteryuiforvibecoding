import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kabinet pintu kecil: pintu membuka bergilir menunjukkan juadah dan mainan, kemudian tertutup semula. */
const X0 = 90, Y0 = 70, CW = 222, CH = 300, GX = 18, GY = 20, NX = 5, NY = 3;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const COL = ['#1f7a63', '#c8593c', '#e9ad4b', '#2d5d6e', '#e8d3ae', '#8f3a3a'], INN = ['#f6d9a8', '#f7e6cc', '#174f46', '#f2b59a', '#7a2f2c', '#f3cf7e'];
const arch = (w: number, h: number, y: number) => `M${-w} ${y}V${y - h * 0.55}C${-w} ${y - h * 0.82} ${-w * 0.36} ${y - h * 0.86} 0 ${y - h}C${w * 0.36} ${y - h * 0.86} ${w} ${y - h * 0.82} ${w} ${y - h * 0.55}V${y}Z`;
const DO = arch(78, 226, 112);
const Item: React.FC<{k: number; t: number}> = ({k, t}) => {
  const b = 4 * wave(t, 3, k * 0.13), r = 7 * wave(t, 2, k * 0.17);
  switch (k % 15) {
    case 0: return <g transform={`rotate(${r} 0 -80)`}><path d="M0 -120V-66" stroke="#8a5a1c" strokeWidth={4} /><path d="M-22 -50L0 -72L22 -50ZM-34 -42H34L26 26L14 44H-14L-26 26Z" fill="#c98a2a" /><path d="M-22 -34H-4V30H-14L-20 20ZM4 -34H22L20 20L14 30H4Z" fill="#fff0a8" opacity={0.85 + 0.15 * wave(t, 5)} /></g>;
    case 1: return <g transform={`translate(0 ${30 + b * 0.4})`}>{[[-34, 34, -14], [30, 36, 20], [-4, 4, 4], [-30, -20, 30], [30, -16, -24]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={33} ry={18} fill={i % 2 ? '#6d2f16' : '#8a431f'} /><path d="M-20 -5Q0 -12 20 -5" stroke="#dc9560" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}</g>;
    case 2: return <g transform={`rotate(${r * 2})`}><path d="M10 -62A64 64 0 1 0 60 34A51 51 0 1 1 10 -62Z" fill="#f3bf4e" stroke="#c98a1f" strokeWidth={4} /><path d={st(17, 0.45, 5)} transform="translate(26 -12)" fill="#fff1c9" /></g>;
    case 3: return <g transform={`translate(0 ${b})`}><rect x={-50} y={-16} width={100} height={78} fill="#2d7f86" /><rect x={-58} y={-36} width={116} height={26} fill="#3a9aa0" /><rect x={-10} y={-36} width={20} height={98} fill="#ffe2a0" /><path d="M0 -36C-16 -74 -62 -66 -48 -44C-40 -32 -14 -34 0 -36C16 -74 62 -66 48 -44C40 -32 14 -34 0 -36Z" fill="#ffe2a0" stroke="#c98a2a" strokeWidth={3} /></g>;
    case 4: return <g transform={`translate(0 ${30 + b * 0.5})`}>{[[-30, 30], [30, 30], [0, -10]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={st(36, 0.8, 9)} fill="#e6b465" /><path d={st(28, 0.8, 9)} fill="#f8dca0" /><circle r={11} fill={['#c8342e', '#7d9b3f', '#c8342e'][i]} /></g>)}</g>;
    case 5: return <g transform={`translate(0 ${b * 0.5 + 10})`}><path d="M-40 -48C-22 -20 -32 6 -40 28Q-32 52 0 52Q32 52 40 28C32 6 22 -20 40 -48Z" fill="#fff" opacity={0.4} /><path d="M-32 -30C-22 -10 -28 10 -35 28Q-28 46 0 46Q28 46 35 28C28 10 22 -10 32 -30Z" fill="#d0601f" /><path d="M-40 -48H40" stroke="#f3bf4e" strokeWidth={6} /><path d={`M-8 -62q-12 -16 0 -32t0 -30M10 -62q-12 -16 0 -32t0 -30`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5 + 0.3 * wave(t, 4)} strokeLinecap="round" /></g>;
    case 6: return <g transform={`rotate(${r * 1.6} 0 -110)`}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => { const a = -Math.PI / 2 + ((i + 0.5) / 11) * TAU; return <circle key={i} cx={Math.cos(a) * 44} cy={-14 + Math.sin(a) * 58} r={12} fill={i % 5 === 2 ? '#f3bf4e' : '#2d7f86'} />; })}<path d="M0 -72V-104M-8 -100L-14 -124M8 -100L14 -124M0 -102V-128" stroke="#c8593c" strokeWidth={5} strokeLinecap="round" /></g>;
    case 7: return <g transform={`translate(0 10) rotate(${360 * t * 2})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0L0 -66C22 -66 44 -54 48 -44Z" fill={a % 180 ? '#e9ad4b' : '#c8593c'} /><path d="M0 0C-3 -26 -2 -50 0 -66C14 -52 16 -28 0 0Z" fill="#fff1d8" /></g>)}<circle r={9} fill="#174f46" /></g>;
    case 8: return <g transform={`translate(0 ${20 + b * 0.5})`}><path d="M-62 44V4L-42 -8H42L62 4V44Z" fill="#a8602e" /><path d="M-54 6L-34 -30H34L54 6Z" fill="#f0c678" />{[-32, 0, 32].map((x) => <path key={x} d={`M${x} -26L${x + 14} -8L${x} 8L${x - 14} -8Z`} fill="#d8943c" />)}{[-32, 0, 32].map((x) => <circle key={x} cx={x} cy={-8} r={5} fill="#7d9b3f" />)}</g>;
    case 9: return <g transform={`rotate(${r}) translate(0 6)`}><path d="M-60 34C-74 4 -46 -8 -36 -10C-28 -34 -12 -48 0 -46C12 -46 20 -26 26 -10C36 -10 40 -20 40 -36C40 -54 60 -58 74 -50C80 -44 72 -38 60 -38C58 -20 62 8 40 22V60H26V28H-34V60H-48V32Z" fill="#c9824a" /><path d="M-32 -12Q-8 -22 20 -12L24 8Q-6 18 -36 8Z" fill="#c8342e" /></g>;
    case 10: return <g transform={`translate(0 ${10 + b})`}><path d="M-46 56V-8C-46 -46 -16 -48 0 -80C16 -48 46 -46 46 -8V56Z" fill="#fff1d8" /><path d="M-46 -8C-46 -46 -16 -48 0 -80C16 -48 46 -46 46 -8Z" fill="#2d7f86" /><path d="M-15 56V24C-15 8 -6 6 0 -4C6 6 15 8 15 24V56Z" fill="#e9ad4b" /><rect x={-66} y={-34} width={13} height={90} fill="#f3d7a8" /><rect x={53} y={-34} width={13} height={90} fill="#f3d7a8" /><path d="M-68 -34L-59 -58L-51 -34ZM51 -34L59 -58L68 -34Z" fill="#c8593c" /></g>;
    case 11: return <g transform={`rotate(${r * 1.4} 0 -110)`}><path d="M0 -120V-60" stroke="#8f6b3a" strokeWidth={4} /><path d="M0 -62L52 -10L0 42L-52 -10Z" fill="#6fae4a" /><path d="M-26 -36L26 16M-39 -23L13 29M-13 -49L39 3M26 -36L-26 16M39 -23L-13 29M13 -49L-39 3" stroke="#e6d27a" strokeWidth={8} /><path d="M0 42L-12 82M0 42L10 86" stroke="#6fae4a" strokeWidth={8} strokeLinecap="round" /></g>;
    case 12: return <g transform={`translate(0 ${b})`}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 26} 14) rotate(${d * 8})`}><path d="M-22 44C-28 10 -20 -34 0 -38C20 -34 28 10 22 44C16 58 -16 58 -22 44Z" fill="#a8602e" /><path d="M-22 6Q0 -22 22 6L20 22Q0 0 -20 22Z" fill="#f3bf4e" /></g>)}</g>;
    case 13: return <g transform={`rotate(${r * 0.7})`}><path d="M-22 -58H22V-40C46 -26 50 6 44 34Q40 58 0 58Q-40 58 -44 34C-50 6 -46 -26 -22 -40Z" fill="#8f5bb0" /><path d="M-40 8H40L44 34Q40 58 0 58Q-40 58 -44 34Z" fill="#c99be0" opacity={0.6} /><path d="M-14 -62H14L8 -90Q0 -100 -8 -90Z" fill="#f3bf4e" /><path d={st(18, 0.5, 8)} transform="translate(0 14)" fill="#fff1d8" /></g>;
    default: return <g transform={`rotate(${r * 1.5})`}><path d={st(60, 0.76, 8)} fill="#f3bf4e" /><path d={st(42, 0.76, 8)} fill="#c8593c" /><path d={st(22, 0.5, 8)} fill="#fff1d8" /></g>;
  }
};
const ORD = (() => { const r = mulberry32(41), a = Array.from({length: NX * NY}, (_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();

export const M493TreatDrawers: React.FC = () => {
  const t = useT(), CX = X0 + (NX * (CW + GX) - GX) / 2, CWT = NX * (CW + GX) - GX, CHT = NY * (CH + GY) - GY;
  return (
    <AbsoluteFill style={{background: '#efe0c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".85" cy=".2" r="1"><stop offset="0" stopColor="#fdf3df" /><stop offset=".6" stopColor="#ecd7b4" /><stop offset="1" stopColor="#c9a676" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d4a2a" /><stop offset="1" stopColor="#4b2714" /></linearGradient><linearGradient id="is" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c0a04" stopOpacity=".55" /><stop offset=".25" stopColor="#1c0a04" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g opacity={0.5}>{[0, 1, 2].map((i) => <path key={i} transform={`translate(1650 ${230 + i * 300}) rotate(${10 * wave(t, 1, i * 0.3)})`} d={st(70 - i * 8, 0.76, 8)} fill="none" stroke="#c9925a" strokeWidth={4} opacity={0.6} />)}</g>
        <rect x={X0 - 40} y={Y0 - 38} width={CWT + 80} height={CHT + 76} rx={16} fill="#3a1d0c" opacity={0.35} transform="translate(26 30)" /><rect x={X0 - 40} y={Y0 - 38} width={CWT + 80} height={CHT + 76} rx={16} fill="url(#wd)" /><rect x={X0 - 32} y={Y0 - 30} width={CWT + 64} height={CHT + 60} rx={11} fill="none" stroke="#d9a468" strokeWidth={4} opacity={0.6} />
        {Array.from({length: NX * NY}, (_, i) => {
          const x = X0 + (i % NX) * (CW + GX) + CW / 2, y = Y0 + Math.floor(i / NX) * (CH + GY) + CH / 2, k = ORD[i], u = (((t + 0.32 - k / 15) % 1) + 1) % 1, o = sm(u / 0.075) - sm((u - 0.5) / 0.09) + (u > 0.07 && u < 0.3 ? 0.07 * Math.exp(-(u - 0.07) * 22) * Math.sin((u - 0.07) * 90) : 0), c = COL[(i * 2 + Math.floor(i / NX)) % 6], ic = INN[(i * 2 + Math.floor(i / NX)) % 6];
          const a = o * 1.95, cs = Math.cos(a), sk = Math.sin(a) * 34, L = x - 88, w = 176 * cs, pop = sm((o - 0.25) / 0.6);
          return (
            <g key={i}>
              <rect x={x - CW / 2} y={y - CH / 2} width={CW} height={CH} fill={i % 2 ? '#8a5430' : '#93592f'} /><rect x={x - 92} y={y - 132} width={184} height={264} rx={5} fill="#2a1208" /><rect x={x - 88} y={y - 128} width={176} height={256} rx={3} fill={ic} />
              <g fill={c} opacity={0.18}>{[0, 1, 2, 3, 4, 5].map((q) => <path key={q} d={st(15, 0.5, 8)} transform={`translate(${x - 56 + (q % 3) * 56} ${y - 84 + Math.floor(q / 3) * 160})`} />)}</g>
              <ellipse cx={x} cy={y + 86} rx={60} ry={8} fill="#1c0a04" opacity={0.22} />
              {o > 0.03 && <g transform={`translate(${x} ${y + 14}) scale(${0.72 + 0.36 * pop})`}><Item k={(i * 4 + 1) % 15} t={t} /></g>}
              <rect x={x - 88} y={y - 128} width={176} height={256} fill="url(#is)" /><rect x={x - 88} y={y - 128} width={26} height={256} fill="#1c0a04" opacity={0.18} />
              <g stroke="#3a1d0c" strokeWidth={2} strokeLinejoin="round"><path d={`M${L} ${y - 128}L${L + w} ${y - 128 - sk}V${y + 128 + sk}L${L} ${y + 128}Z`} fill={cs >= 0 ? c : '#d9b98c'} />
                {cs > 0.03 && <g transform={`translate(${L} ${y}) skewY(${(-Math.atan2(sk, Math.max(1, w)) * 180) / Math.PI * 0}) scale(${cs} ${1 + (sk / 128) * 0.5}) translate(88 0)`} stroke="none"><path d={DO} fill="#fff4dc" opacity={0.92} /><path d={DO} transform="translate(0 0) scale(.86)" fill={c} /><path d={i % 3 === 0 ? st(44, 0.76, 8) : i % 3 === 1 ? 'M8 -44A46 46 0 1 0 43 24A37 37 0 1 1 8 -44Z' : st(40, 0.45, 5)} fill="#fff4dc" /><circle cx={70} cy={96} r={8} fill="#f3bf4e" stroke="#8a5a1c" strokeWidth={2.5} /></g>}
                {cs <= -0.03 && <path d={`M${L + w * 0.14} ${y - 104}L${L + w * 0.86} ${y - 106 - sk * 0.8}V${y + 106 + sk * 0.8}L${L + w * 0.14} ${y + 104}Z`} fill="none" stroke="#a87d4c" strokeWidth={4} />}
                {o > 0.05 && <path d={`M${L} ${y - 128}L${L + w} ${y - 128 - sk}V${y + 128 + sk}L${L} ${y + 128}Z`} fill="#1c0a04" stroke="none" opacity={0.2 * Math.sin(Math.min(Math.PI / 2, a))} />}</g>
            </g>
          );
        })}
        <path d={`M${CX - 130} ${Y0 + CHT + 38}`} />
      </svg>
    </AbsoluteFill>
  );
};
