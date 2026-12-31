import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: lampu UV menyapu sampul parchment; cap mata kail tersembunyi menyala kehijauan. */
const r0 = mulberry32(134);
const FIB = Array.from({length: 130}, () => { const x = 240 + r0() * 1180, y = 190 + r0() * 740, a = r0() * TAU, l = 14 + r0() * 34; return {d: `M${x} ${y}q${Math.cos(a) * l} ${Math.sin(a) * l} ${Math.cos(a + 0.9) * l * 1.6} ${Math.sin(a + 0.9) * l * 1.6}`, c: ['#7dffc0', '#ff7bd0', '#7fd4ff'][Math.floor(r0() * 3)]}; });
const SPK = Array.from({length: 150}, () => [240 + r0() * 1180, 190 + r0() * 740, 1 + r0() * 3]);

const Env: React.FC<{uv?: boolean; t: number}> = ({uv, t}) => (
  <g transform="rotate(-5 830 560)">
    <rect x={230} y={180} width={1200} height={760} rx={16} fill={uv ? '#2c1a78' : 'url(#pp)'} />
    {!uv && SPK.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#a8794a" opacity={0.22} />)}
    <path d="M236 932L700 566M1424 932L960 566" stroke={uv ? '#5b3fd0' : '#b68a58'} strokeWidth={5} /><path d="M234 188L790 640Q830 672 870 640L1426 188Q1420 180 1412 180H248Q240 180 234 188Z" fill={uv ? '#37229a' : 'url(#fl)'} stroke={uv ? '#6a4ce6' : '#b98c58'} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M1120 ${780 + i * 36}h${220 - (i % 3) * 40}`} stroke={uv ? '#4a30b8' : '#8a6238'} strokeWidth={11} strokeLinecap="round" opacity={0.65} />)}
    <g transform="translate(330 250)"><rect width={150} height={180} fill={uv ? '#3b259e' : '#fbf1dc'} stroke={uv ? '#6a4ce6' : '#fff'} strokeWidth={14} strokeDasharray="13 9" /><rect x={18} y={18} width={114} height={144} fill={uv ? '#4b31bd' : '#b9503c'} /><path d="M18 162L66 90L92 124L112 100L132 130V162Z" fill={uv ? '#5d43d6' : '#7c2f24'} /><circle cx={98} cy={58} r={16} fill={uv ? '#6d55e6' : '#f4c77a'} /></g>
    {uv && <g>{FIB.map((f, i) => <path key={i} d={f.d} stroke={f.c} strokeWidth={3} fill="none" opacity={0.75} />)}
      <g transform="translate(830 560) rotate(-12)"><circle r={250} fill="#35ffa6" opacity={0.1} /><g fill="none" stroke="#6bffb9" strokeLinecap="round"><circle r={232} strokeWidth={10} strokeDasharray="46 20" /><circle r={204} strokeWidth={5} /><circle cx={62} cy={-126} r={24} strokeWidth={14} /><path d="M62 -100V50C62 150 -86 150 -86 50V10" strokeWidth={28} /></g><path d="M-122 34L-86 -56L-34 42Z" fill="#6bffb9" /><path d="M-104 -132A170 170 0 0 1 -30 -166M112 122A170 170 0 0 1 60 156" stroke="#d8ffee" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * wave(t, 4)} /></g></g>}
  </g>
);

export const Y134UvLampReveal: React.FC = () => {
  const t = useT();
  const x = 850 + wave(t, 1) * 420, y = 560 + wave(t, 2) * 70, R = 330;
  const tx = x + 560, ty = y - 330;
  return (
    <AbsoluteFill style={{background: '#1c1420'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3440" /><stop offset="1" stopColor="#170f1a" /></linearGradient><linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9bd92" /><stop offset="1" stopColor="#9c7850" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c7a679" /><stop offset="1" stopColor="#e2c89e" /></linearGradient>
          <radialGradient id="uv" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={R}><stop offset="0" stopColor="#b48bff" stopOpacity=".38" /><stop offset=".7" stopColor="#7a3dff" stopOpacity=".2" /><stop offset="1" stopColor="#4a16d0" stopOpacity=".55" /></radialGradient><radialGradient id="ha" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={R * 1.7}><stop offset=".5" stopColor="#8b4dff" stopOpacity=".5" /><stop offset="1" stopColor="#8b4dff" stopOpacity="0" /></radialGradient>
          <radialGradient id="vg" cx=".45" cy=".5" r=".75"><stop offset=".3" stopColor="#0b0612" stopOpacity="0" /><stop offset="1" stopColor="#0b0612" stopOpacity=".72" /></radialGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b6f80" /><stop offset=".25" stopColor="#c9cddb" /><stop offset=".55" stopColor="#3d4050" /><stop offset="1" stopColor="#14151d" /></linearGradient>
          <clipPath id="cl"><circle cx={x} cy={y} r={R} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-20 ${i * 44 + 10}C500 ${i * 44 - 14 + (i % 4) * 9} 1200 ${i * 44 + 30 - (i % 3) * 9} 1940 ${i * 44 + 4}`} stroke="#0e0810" strokeWidth={2 + (i % 3)} fill="none" opacity={0.35} />)}
        <path d="M230 260L1460 150L1530 930L300 1010Z" fill="#0a050c" opacity={0.5} />
        <Env t={t} /><rect width={W} height={H} fill="url(#vg)" /><circle cx={x} cy={y} r={R * 1.7} fill="url(#ha)" />
        <g clipPath="url(#cl)"><rect width={W} height={H} fill="#1b0f52" /><Env uv t={t} /><rect width={W} height={H} fill="url(#uv)" /></g><circle cx={x} cy={y} r={R} fill="none" stroke="#c9a8ff" strokeWidth={6} opacity={0.6} />
        {/* lampu suluh */}
        <path d={`M${x - 60} ${y - R + 8}L${tx - 130} ${ty - 40}L${tx - 40} ${ty + 90}L${x + R - 8} ${y + 60}Z`} fill="#a678ff" opacity={0.16} />
        <g transform={`translate(${tx} ${ty}) rotate(-30.5)`}><rect x={-120} y={-66} width={700} height={170} rx={60} fill="#050308" opacity={0.5} transform="translate(20 60)" /><path d="M-130 -92L10 -62V62L-130 92C-146 60 -146 -60 -130 -92Z" fill="url(#mt)" /><ellipse cx={-132} rx={20} ry={90} fill="#d9c2ff" /><rect x={8} y={-58} width={640} height={116} rx={18} fill="url(#mt)" />{Array.from({length: 13}, (_, i) => <rect key={i} x={120 + i * 24} y={-58} width={10} height={116} fill="#0b0b12" opacity={0.6} />)}<rect x={46} y={-72} width={46} height={22} rx={9} fill="#a678ff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
