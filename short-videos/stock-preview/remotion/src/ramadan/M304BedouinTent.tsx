import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Khemah Badwi papercut: kain berkibar bergelombang, unggun menyala, teko di tepi api. */
const P: React.FC<{d: string; f: string; dy?: number}> = ({d, f, dy = 12}) => <g><path d={d} fill="#050a24" opacity={0.2} transform={`translate(5 ${dy * 1.7})`} /><path d={d} fill="#050a24" opacity={0.28} transform={`translate(3 ${dy})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.13} strokeWidth={2.5} /></g>;
export const M304BedouinTent: React.FC = () => {
  const t = useT(), r = mulberry32(12);
  const w = (x: number) => wave(t, 2, -x / 700) * 13 + wave(t, 3, -x / 380) * 6;
  // bumbung: tiga tiang
  const peaks: [number, number][] = [[560, 720], [770, 470], [960, 560], [1150, 440], [1350, 560], [1540, 480], [1740, 740]];
  const roof = (lift: number) => {
    let d = `M${peaks[0][0]} ${peaks[0][1] + lift}`;
    for (let i = 1; i < peaks.length; i++) { const [a, b] = [peaks[i - 1], peaks[i]], mx = (a[0] + b[0]) / 2; d += `Q${mx} ${(a[1] + b[1]) / 2 + 42 + lift + w(mx) * 0.7} ${b[0]} ${b[1] + lift}`; }
    return d;
  };
  const hem = Array.from({length: 25}, (_, i) => { const x = 1740 - (i / 24) * 1180, u = i / 24; return `L${x} ${762 - Math.sin(u * Math.PI) * 60 + (i % 2 ? 16 : 0) + w(x) * 0.9}`; }).join('');
  const flame = (s: number, k: number, ph: number) => { const a = wave(t, k, ph) * 14 * s, b = wave(t, k + 2, ph + 0.3) * 10 * s; return `M${-62 * s} 0C${-80 * s} ${-70 * s} ${-26 * s + a} ${-90 * s} ${-22 * s + b} ${-150 * s}C${4 * s + a} ${-120 * s} ${8 * s} ${-150 * s} ${14 * s + a} ${-206 * s - b}C${40 * s} ${-140 * s} ${84 * s} ${-90 * s} ${60 * s} 0Z`; };
  const glow = 1 + 0.07 * wave(t, 5) + 0.05 * wave(t, 7, 0.2);
  return (
    <AbsoluteFill style={{background: '#121a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1440" /><stop offset="0.7" stopColor="#2d3a86" /><stop offset="1" stopColor="#6a57a5" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#ffb14a" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ff8a3c" stopOpacity="0.28" /><stop offset="1" stopColor="#ff7a3c" stopOpacity="0" /></radialGradient>
          <pattern id="st" width="60" height="400" patternUnits="userSpaceOnUse"><rect width="60" height="400" fill="#b5413c" /><rect width="16" height="400" fill="#f0c987" /><rect x="22" width="6" height="400" fill="#51203f" /></pattern>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a2c3b" /><stop offset="1" stopColor="#f08a42" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        {Array.from({length: 90}, (_, i) => { const x = r() * W, y = r() * 560, s = 2 + r() * 5, o = 0.55 + 0.4 * wave(t, 1 + (i % 3), r()); return <path key={i} d={`M${x} ${y - s * 2}L${x + s * 0.5} ${y - s * 0.5}L${x + s * 2} ${y}L${x + s * 0.5} ${y + s * 0.5}L${x} ${y + s * 2}L${x - s * 0.5} ${y + s * 0.5}L${x - s * 2} ${y}L${x - s * 0.5} ${y - s * 0.5}Z`} fill="#ffe9bd" opacity={o} />; })}
        <g transform={`translate(330 260) rotate(${wave(t, 1) * 3})`}><P d="M40 -96A104 104 0 1 0 96 44A84 84 0 1 1 40 -96Z" f="#ffe2a1" /></g>
        <P d="M0 720Q240 560 520 680T1060 640T1500 600T1920 700V1100H0Z" f="#4d4a9b" /><P d="M0 790Q360 660 760 770T1500 730T1920 780V1100H0Z" f="#3a3582" />
        {/* tali */}
        {[[560, 720, 420, 900], [1740, 740, 1880, 910]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke="#f0c987" strokeWidth={5} />)}
        <P d="M0 880Q420 790 960 850T1920 850V1100H0Z" f="#2b2565" dy={8} />
        {/* dalam khemah */}
        <path d={`M600 740L770 560L1540 560L1700 750V900H600Z`} fill="url(#in)" />
        <clipPath id="ic"><path d="M600 740L770 560L1540 560L1700 750V900H600Z" /></clipPath><g clipPath="url(#ic)">{Array.from({length: 7}, (_, i) => { const x = 640 + i * 154; return <path key={i} d={`M${x} 560Q${x + 10 + wave(t, 1, i * 0.2) * 12} 730 ${x - 4} 900H${x + 86}Q${x + 60 + wave(t, 1, i * 0.2) * 12} 730 ${x + 74} 560Z`} fill={i % 2 ? '#8d3344' : '#c25a42'} opacity={0.75} />; })}</g>
        {/* permaidani + kusyen */}
        <P d="M690 880H1620L1690 940H620Z" f="#8c2740" dy={6} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${700 + i * 66} 910l22 -16l22 16l-22 16Z`} fill={i % 2 ? '#f0c987' : '#2f9a93'} />)}
        {[[760, '#2f9a93'], [860, '#f0b04a'], [1430, '#f0b04a'], [1530, '#2f9a93']].map(([x, c], i) => <P key={i} d={`M${+x - 48} 878Q${+x - 58} 820 ${+x - 40} 812Q${x} 804 ${+x + 40} 812Q${+x + 58} 820 ${+x + 48} 878Z`} f={c as string} dy={6} />)}
        {[770, 1150, 1540].map((x) => <P key={x} d={`M${x - 8} ${x === 1150 ? 440 : 480}H${x + 8}V890H${x - 8}Z`} f="#e2b071" dy={3} />)}
        {/* bumbung */}
        <P d={`${roof(0)}${hem}Z`} f="#51203f" dy={22} /><path d={`${roof(6)}${hem}Z`} fill="url(#st)" />
        <path d={roof(4)} stroke="#ffdf9d" strokeWidth={9} fill="none" /><path d={'M' + hem.slice(1)} stroke="#ffdf9d" strokeWidth={7} fill="none" />
        {/* lampu gantung */}
        {[960, 1350].map((x, i) => <g key={x} transform={`translate(${x} ${730 + w(x) * 0.6}) rotate(${wave(t, 2, i * 0.3) * 7})`}><path d="M0 -30V20" stroke="#ffdf9d" strokeWidth={4} /><circle cy={56} r={130 * glow} fill="url(#g)" /><path d="M-20 24H20L32 48L22 92H-22L-32 48Z" fill="#23204f" /><path d="M-16 40H16L22 52L14 84H-14L-22 52Z" fill="#ffd66f" /></g>)}
        {/* unggun */}
        <P d="M0 980Q500 900 1000 950T1920 940V1100H0Z" f="#1a1648" dy={6} />
        <g transform="translate(400 930)">
          <circle cy={-70} r={430 * glow} fill="url(#g)" />
          <P d={flame(1, 3, 0)} f="#e8472c" dy={5} /><P d={flame(0.7, 4, 0.2)} f="#ff9a35" dy={4} /><P d={flame(0.4, 5, 0.5)} f="#ffe28a" dy={3} />
          <P d="M-112 -6L96 -40L104 -14L-104 22Z" f="#6b3b34" dy={5} /><P d="M112 -6L-96 -40L-104 -14L104 22Z" f="#8a5140" dy={5} />
          {Array.from({length: 11}, (_, i) => <ellipse key={i} cx={-130 + i * 26} cy={28 + ((i * 7) % 9)} rx={19} ry={13} fill={i % 2 ? '#454082' : '#5a55a0'} />)}
          {Array.from({length: 20}, (_, i) => { const u = (i * 0.37 + t * (1 + (i % 2))) % 1; return <rect key={i} x={wave(u, 1, i * 0.21) * 46 + (i % 7) * 9 - 28} y={-150 - u * 330} width={7} height={7} transform={`rotate(45 0 ${-150 - u * 330})`} fill="#ffc55f" opacity={Math.sin(u * Math.PI)} />; })}
          <g transform="translate(190 -6)"><P d="M-34 30C-52 -10 -26 -40 -16 -58H16C26 -40 52 -10 34 30Z" f="#f0b04a" dy={5} /><P d="M-28 -6C-60 -14 -62 -44 -84 -50L-80 -62C-46 -54 -50 -26 -24 -28Z" f="#f0b04a" dy={4} /><path d="M20 -46C62 -48 62 12 34 16" stroke="#f0b04a" strokeWidth={9} fill="none" /><path d="M-18 -58L0 -92L18 -58Z" fill="#c67f2c" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
