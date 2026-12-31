import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Papan neon tangkai gandum di dinding bata bakeri: tiub menyala dari bawah ke atas, pantulan pada lantai basah. */
const CX = 640, CY = 470;
const AM = '#ffb52e', PK = '#ff4f8b', BU = '#3fc8ff';
const petal = 'M0 0C-30 -22 -34 -70 0 -104C34 -70 30 -22 0 0';
/** Tiub: 5 lapisan sapuan lut sinar menggantikan blur. */
const Tube: React.FC<{d: string; c: string; o: number; w?: number; tr?: string}> = ({d, c, o, w = 10, tr}) => (
  <g transform={tr} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#0b0a12" strokeWidth={w + 3} opacity={0.6} transform="translate(9 12)" />
    <path d={d} stroke="#4b4754" strokeWidth={w} opacity={0.9} />
    {[[7.5, 0.045], [5, 0.075], [3.2, 0.13], [1.9, 0.26]].map(([k, a]) => <path key={k} d={d} stroke={c} strokeWidth={w * k} opacity={a * o} />)}
    <path d={d} stroke={c} strokeWidth={w} opacity={o} /><path d={d} stroke="#fffdf2" strokeWidth={w * 0.42} opacity={0.15 + o * 0.85} />
  </g>
);

export const F243WheatNeon: React.FC = () => {
  const t = useT(), c2 = (t * 2 + 0.55) % 1;
  // jujukan: setiap pasang menyala ikut giliran, kekal, kemudian padam serentak perlahan
  const lit = (k: number) => { const a = c2 - k * 0.055; const on = Math.min(1, Math.max(0, a / 0.035)), off = Math.min(1, Math.max(0, (1 - c2) / 0.08)); const fl = a > 0 && a < 0.09 ? 0.6 + 0.4 * Math.sin(a * 900) : 1; return 0.1 + 0.9 * on * off * fl * (0.95 + 0.05 * wave(t, 40, k)); };
  const hum = 0.93 + 0.05 * wave(t, 30) + 0.02 * wave(t, 47), pinkO = hum * (1 - 0.7 * Math.max(pulse(t, 0.31, 0.006), pulse(t, 0.335, 0.004)));
  const total = Array.from({length: 7}, (_, i) => lit(i + 1)).reduce((a, b) => a + b, 0) / 7;
  const Sign = (
    <g>
      <Tube d={`M${CX} ${CY + 330}V${CY - 230}`} c={AM} o={lit(0)} w={11} />
      {Array.from({length: 6}, (_, i) => { const y = CY + 150 - i * 68, s = 1 - i * 0.045; return <g key={i}><Tube d={petal} c={AM} o={lit(i + 1)} tr={`translate(${CX - 14} ${y}) rotate(-42) scale(${s})`} /><Tube d={petal} c={AM} o={lit(i + 1)} tr={`translate(${CX + 14} ${y}) rotate(42) scale(${s})`} /></g>; })}
      <Tube d={petal} c={AM} o={lit(7)} tr={`translate(${CX} ${CY - 222}) scale(0.92)`} />
      <Tube d="M0 0C-70 -10 -130 -60 -150 -130C-80 -120 -20 -70 0 0" c="#5dff9e" o={lit(0.4)} tr={`translate(${CX - 6} ${CY + 310})`} /><Tube d="M0 0C70 -10 130 -60 150 -130C80 -120 20 -70 0 0" c="#5dff9e" o={lit(0.4)} tr={`translate(${CX + 6} ${CY + 310})`} />
      <Tube d={`M${CX - 148} ${CY + 338}A385 385 0 1 1 ${CX + 148} ${CY + 338}`} c={PK} o={pinkO} w={12} />
      <Tube d={`M${CX - 160} ${CY + 372}A424 424 0 0 1 ${CX - 418} ${CY - 70}M${CX + 160} ${CY + 372}A424 424 0 0 0 ${CX + 418} ${CY - 70}`} c={BU} o={hum} w={7} />
      {[-1, 1].map((d) => <g key={d}>{[0, 1, 2].map((i) => <Tube key={i} d="M0 -20V20M-20 0H20" c={BU} o={0.15 + 0.85 * pulse(t * 1, (i * 0.17 + (d > 0 ? 0.5 : 0)) % 1, 0.1)} w={6} tr={`translate(${CX + d * (470 + i * 40)} ${CY - 200 + i * 110}) rotate(${i * 20}) scale(${1 - i * 0.2})`} />)}</g>)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#14101c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="ga"><stop offset="0" stopColor={AM} stopOpacity="0.62" /><stop offset="1" stopColor={AM} stopOpacity="0" /></radialGradient>
          <radialGradient id="gp"><stop offset="0.3" stopColor={PK} stopOpacity="0.1" /><stop offset="0.55" stopColor={PK} stopOpacity="0.42" /><stop offset="1" stopColor={PK} stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0a14" stopOpacity="0.3" /><stop offset="1" stopColor="#0c0a14" stopOpacity="0.96" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0.3" stopColor="#08060e" stopOpacity="0" /><stop offset="1" stopColor="#08060e" stopOpacity="0.8" /></linearGradient>
          <clipPath id="fl"><rect y={905} width={W} height={175} /></clipPath>
        </defs>
        {/* bata */}
        <rect width={W} height={905} fill="#1d1622" />
        {Array.from({length: 19}, (_, r) => Array.from({length: 17}, (_, c) => { const q = mulberry32(r * 31 + c), x = c * 122 - (r % 2) * 61 - 20, y = r * 48; return <g key={r + '-' + c}><rect x={x + 3} y={y + 3} width={116} height={42} rx={4} fill={['#4a2e38', '#54333b', '#402833', '#5c3a40', '#4d3340'][Math.floor(q() * 5)]} /><rect x={x + 5} y={y + 4} width={110} height={5} rx={2} fill="#a0707a" opacity={0.25} />{q() > 0.5 && <path d={`M${x + 16 + q() * 60} ${y + 16 + q() * 16}l${8 + q() * 16} ${q() * 6 - 3}`} stroke="#24161e" strokeWidth={3} opacity={0.6} strokeLinecap="round" />}</g>; }))}
        <ellipse cx={CX} cy={CY} rx={560} ry={560} fill="url(#ga)" opacity={total * 0.8} style={{mixBlendMode: 'screen'}} /><circle cx={CX} cy={CY} r={760} fill="url(#gp)" opacity={pinkO * 0.9} style={{mixBlendMode: 'screen'}} />
        {/* pendawaian */}
        <path d={`M${CX + 148} ${CY + 338}C${CX + 220} ${CY + 420} ${CX + 420} ${CY + 380} ${CX + 560} ${CY + 300}V-20M${CX} ${CY - 330}V-20`} stroke="#0c0912" strokeWidth={8} fill="none" /><rect x={CX + 516} y={CY + 180} width={88} height={130} rx={10} fill="#17131f" stroke="#0a0810" strokeWidth={4} /><circle cx={CX + 560} cy={CY + 212} r={7} fill="#5dff9e" opacity={0.5 + 0.5 * wave(t, 5)} />{[0, 1, 2, 3].map((i) => <rect key={i} x={CX + 534} y={CY + 236 + i * 14} width={52} height={5} rx={2} fill="#2c2638" />)}
        {/* rak roti kanan, gelap */}
        <g>{[620, 800].map((y, k) => <g key={y}><rect x={1330} y={y} width={620} height={18} fill="#2a1c1e" /><rect x={1330} y={y} width={620} height={4} fill={PK} opacity={0.35 * pinkO} />{Array.from({length: 4}, (_, i) => <g key={i} transform={`translate(${1410 + i * 150} ${y})`}><path d={k ? 'M-62 0C-74 -40 -50 -66 0 -68C50 -66 74 -40 62 0Z' : 'M-70 0C-80 -26 -60 -44 -20 -48C30 -52 78 -34 72 0Z'} fill="#5a3420" /><path d={k ? 'M-56 -28C-44 -56 -20 -64 4 -64' : 'M-64 -20C-50 -40 -24 -44 0 -45'} stroke={AM} strokeWidth={5} fill="none" opacity={0.25 + 0.45 * total} strokeLinecap="round" />{[-26, 0, 26].map((q) => <path key={q} d={`M${q - 8} ${k ? -52 : -38}q14 8 12 26`} stroke="#8a5a34" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}</g>)}</g>
        <rect width={W} height={905} fill="url(#dk)" />
        {Sign}
        {/* lantai basah: pantulan */}
        <rect y={905} width={W} height={175} fill="#120e1a" />
        <g clipPath="url(#fl)"><g transform={`translate(0 ${1810 - 90}) scale(1 -1)`} opacity={0.5}>
          {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={CX + wave(t, 2, i * 0.2) * 14} cy={800 - i * 26} rx={190 - i * 8} ry={9} fill={AM} opacity={0.42 * total} />)}{[-330, 330].map((x) => Array.from({length: 7}, (_, i) => <ellipse key={x + '-' + i} cx={CX + x + wave(t, 2, i * 0.23) * 18} cy={800 - i * 26} rx={74 - i * 3} ry={8} fill={PK} opacity={0.65 * pinkO} />))}{[-430, 430].map((x) => Array.from({length: 6}, (_, i) => <ellipse key={x + '-' + i} cx={CX + x + wave(t, 3, i * 0.2) * 14} cy={790 - i * 28} rx={46} ry={6} fill={BU} opacity={0.6 * hum} />))}
        </g><rect y={905} width={W} height={175} fill="url(#fd)" opacity={0.7} /></g>
        <rect y={900} width={W} height={8} fill="#0a0810" />{Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 40), u = (t * 3 + r()) % 1, x = r() * W, y = 930 + r() * 130; return <ellipse key={i} cx={x} cy={y} rx={u * 60} ry={u * 11} fill="none" stroke={i % 2 ? PK : '#cfe8ff'} strokeWidth={2} opacity={(1 - u) * 0.5} />; })}
        {/* wap halus */}
        {Array.from({length: 12}, (_, i) => { const r = mulberry32(i + 90), u = (t + r()) % 1; return <circle key={i} cx={1300 + r() * 560 + Math.sin(TAU * (u + r())) * 26} cy={800 - u * 420} r={40 + u * 70} fill="#ffd9c0" opacity={Math.sin(Math.PI * u) * 0.05} />; })}
      </svg>
    </AbsoluteFill>
  );
};
