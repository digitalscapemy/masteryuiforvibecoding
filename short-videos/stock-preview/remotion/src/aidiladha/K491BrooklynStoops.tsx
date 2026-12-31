import React from 'react';
import {f1, H, Lg, lit, mix, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Sinematik: brownstone Brooklyn waktu pagi; matahari naik turun di celah bangunan, menara air siluet, stim jalan dan daun ginkgo. */
export const K491BrooklynStoops: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(6.28318 * t), sy = 430 - 150 * u, r = mulberry32(16);
  const Tank: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M-40 0L-32 -60M40 0L32 -60M-14 0V-60M14 0V-60M-38 -10L34 -50M38 -10L-34 -50" stroke={c} strokeWidth={6} /><path d="M-46 -60H46V-150H-46Z" /><path d="M-54 -150L0 -196L54 -150Z" /><path d="M-46 -84H46M-46 -112H46M-46 -136H46" stroke={lit(c, 0.2)} strokeWidth={4} /></g>;
  const Bld: React.FC<{x: number; w: number; top: number; c: string; f: 1 | -1; i: number}> = ({x, w, top, c, f, i}) => {
    const G = 880, L = mix(c, '#f7b46a', 0.14 + 0.2 * u), D = lit(c, -0.4), n = 3;
    return (
      <g transform={`translate(${x} 0)`}>
        <rect y={top} width={w} height={G - top} fill={L} /><path d={times(16, (k) => `M0 ${top + 60 + k * 34}H${w}`).join('')} stroke={D} strokeOpacity={0.25} strokeWidth={3} />
        {/* kornis */}<path d={`M-16 ${top - 26}H${w + 16}L${w + 4} ${top + 24}H-4Z`} fill={D} /><path d={`M-16 ${top - 26}H${w + 16}`} stroke="#ffcf8a" strokeWidth={6} strokeOpacity={0.5 + 0.4 * u} />{times(Math.floor(w / 34), (k) => <path key={k} d={`M${12 + k * 34} ${top + 22}h16v14q-8 12 -16 0z`} fill={D} />)}
        {times(3, (row) => times(n, (k) => { if (row === 2 && k === (f > 0 ? 2 : 0)) return null; const X = w * (0.1 + k * 0.3), Y = top + 78 + row * 170, on = (i * 5 + row * 3 + k) % 4 === 0, g = Math.max(0, wave(t, 1, i * 0.21 + k * 0.17 + row * 0.3)); return <g key={`${row}${k}`} transform={`translate(${f1(X)} ${Y})`}><path d="M-9 -8L4 -26H60L73 -8Z" fill={lit(L, 0.16)} /><rect x={-4} y={-6} width={72} height={114} fill={D} /><rect x={2} width={60} height={104} fill="#33435a" /><rect x={2} width={60} height={104} fill={on ? '#ffc65a' : '#f7a55a'} opacity={f1((on ? 0.45 + 0.5 * g : 0.16 + 0.34 * u) * 100) / 100} /><path d="M2 52h60M32 0v104" stroke={D} strokeWidth={5} /><rect x={-10} y={106} width={84} height={11} fill={lit(L, 0.2)} />{on && <g>{times(4, (m) => <circle key={m} cx={8 + m * 16} cy={f1(102 + 1.5 * wave(t, 2, m * 0.2))} r={10} fill={m % 2 ? '#5f8a4a' : '#e2705a'} />)}</g>}</g>; }))}
        {/* pintu + stoop */}
        <g transform={`translate(${f > 0 ? w * 0.7 : w * 0.08} 0)`}><rect x={-14} y={top + 392} width={92} height={G - top - 480} fill={lit(L, 0.14)} /><path d={`M-26 ${top + 392}L32 ${top + 354}L90 ${top + 392}Z`} fill={lit(L, 0.22)} /><rect y={top + 412} width={64} height={G - top - 500} fill="#2a1a16" /><rect x={5} y={top + 418} width={54} height={36} fill="#ffc65a" opacity={0.55 + 0.35 * wave(t, 1, i * 0.3)} /><path d={`M10 ${top + 466}h18v60h-18zM36 ${top + 466}h18v60h-18z`} fill="none" stroke="#6b3f2a" strokeWidth={4} />
          {times(7, (k) => <path key={k} d={`M${-14 - k * 5} ${G - 88 + k * 14}H${78 + k * 5}v14H${-14 - k * 5}Z`} fill={lit(L, 0.26 - k * 0.05)} />)}<path d={`M-10 ${G - 88}L-52 ${G + 6}M74 ${G - 88}L116 ${G + 6}`} stroke="#17131a" strokeWidth={8} /><path d={`M-10 ${G - 150}L-52 ${G - 56}M74 ${G - 150}L116 ${G - 56}`} stroke="#17131a" strokeWidth={9} strokeLinecap="round" />{times(5, (k) => <path key={k} d={`M${-10 - k * 10.4} ${G - 150 + k * 23.5}v62M${74 + k * 10.4} ${G - 150 + k * 23.5}v62`} stroke="#17131a" strokeWidth={4} />)}</g>
        <path d={`M${w} ${top}V${G}`} stroke={D} strokeWidth={7} />
      </g>);
  };
  return (
    <Svg bg="#f7c48a">
      <defs><Lg id="sk" s={[[0, '#5a6f9a'], [0.35, '#c79aa0'], [0.62, '#f7b46a'], [0.8, '#ffdf9a']]} /><Rg id="sn" s={[[0, '#fffbe2'], [0.16, '#fff0b0'], [0.24, '#ffd27a', 0.7], [1, '#ffb45a', 0]]} /><Lg id="rd" s={[[0, '#6b5a5f'], [1, '#33303d']]} /><Lg id="gl" s={[[0, '#ffdf9a', 0.75], [1, '#ffdf9a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={f1(sy)} r={620} fill="url(#sn)" />
      {/* langit bandar jauh */}
      {times(17, (i) => { const x = 560 + i * 50, h = 90 + ((i * 67) % 150); return <rect key={i} x={x} y={760 - h} width={44} height={h + 130} fill="#b87f7a" opacity={0.75} />; })}<Tank x={820} y={640} s={0.42} c="#a06a6b" /><Tank x={1090} y={600} s={0.5} c="#a06a6b" />
      <path d="M700 760V560H716V520H730V560H740V760ZM1186 760V580H1212V760Z" fill="#a06a6b" />
      <Tank x={330} y={206} s={0.9} c="#4a2f38" /><Tank x={1560} y={196} s={1} c="#4a2f38" />
      <Bld x={-150} w={330} top={250} c="#7a4632" f={1} i={0} /><Bld x={180} w={320} top={206} c="#8f5638" f={1} i={1} /><Bld x={500} w={250} top={280} c="#6b3f34" f={1} i={2} />
      <Bld x={1770} w={330} top={240} c="#7a4632" f={-1} i={5} /><Bld x={1440} w={330} top={196} c="#8a4f3a" f={-1} i={4} /><Bld x={1180} w={260} top={284} c="#94603f" f={-1} i={3} />
      {/* jalan */}
      <rect y={880} width={W} height={200} fill="url(#rd)" /><path d={`M0 880H${W}`} stroke="#c9a58a" strokeWidth={14} opacity={0.65} /><path d="M750 884H1180L1500 1080H430Z" fill="url(#gl)" opacity={f1((0.45 + 0.5 * u) * 100) / 100} /><path d="M948 900h24l5 34h-34zM940 950h40l8 44h-56zM930 1014h60l12 66h-84z" fill="#fff0c4" opacity={0.7} />
      {/* pokok ginkgo */}
      {[[640, 1], [1330, -1]].map(([x, f], i) => <g key={i} transform={`translate(${x} 884) scale(${f} 1)`}><path d="M-12 0C-6 -120 -16 -220 -4 -330H10C6 -220 10 -120 16 0Z" fill="#2f2229" /><path d="M2 -240C-40 -290 -70 -310 -96 -330M4 -270C40 -320 70 -340 100 -352" stroke="#2f2229" strokeWidth={10} fill="none" strokeLinecap="round" />{times(74, (k) => { const a = r() * 6.283, d = Math.sqrt(r()), px = Math.cos(a) * d * 150, py = -390 + Math.sin(a) * d * 120; return <path key={k} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(r() * 360 + 10 * wave(t, 1 + (k % 2), r()))}) scale(${f1(0.9 + r() * 0.6)})`} d="M0 16L-20 -8C-14 -20 -4 -18 0 -8C4 -18 14 -20 20 -8Z" fill={['#f7c13f', '#e29a2a', '#ffdf7a'][k % 3]} />; })}</g>)}
      {times(20, (i) => { const v = mod(i / 20 + t * (1 + (i % 2))), x = 500 + ((i * 271) % 960) + 46 * wave(t, 1 + (i % 2), i * 0.3), y = 420 + v * 560; return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 50 + 360 * t * (1 + (i % 3)))})`} d="M0 14L-17 -7C-12 -17 -4 -15 0 -7C4 -15 12 -17 17 -7Z" fill={i % 2 ? '#f7c13f' : '#ffdf7a'} opacity={Math.min(1, v * 8, (1 - v) * 8)} />; })}
      {/* stim penutup lurang */}
      {times(12, (i) => { const v = mod(i / 12 + t * 2), o = Math.min(1, v * 5) * (1 - v) * 0.36; return <ellipse key={i} cx={f1(1120 + v * 90 + 26 * Math.sin(v * 6 + i))} cy={f1(1010 - v * 300)} rx={f1(24 + v * 84)} ry={f1(12 + v * 56)} fill="#fff0d8" opacity={f1(o * 100) / 100} />; })}<ellipse cx={1120} cy={1016} rx={46} ry={11} fill="#1c1a22" />
      {[[80, 1], [1760, 1]].map(([x], i) => <g key={i} transform={`translate(${x} 884)`}><path d="M-22 0V-62Q0 -86 22 -62V0Z" fill="#b8392e" /><rect x={-28} y={-8} width={56} height={12} fill="#8a2a22" /><rect x={-34} y={-46} width={68} height={15} rx={6} fill="#d8583a" /></g>)}
      <Vig c="#1c1220" o={0.46} />
    </Svg>
  );
};
