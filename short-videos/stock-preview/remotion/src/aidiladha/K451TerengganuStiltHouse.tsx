import React from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Pokok kelapa/palma umum: batang melengkung + pelepah bergerigi. Dipakai semula (skala kecil) oleh scene kampung lain. */
export const Coco: React.FC<{x: number; y: number; h: number; b?: number; t: number; ph?: number; c?: string; c2?: string; tr?: string; n?: number; L?: number}> = ({x, y, h, b = 40, t, ph = 0, c = '#2f6b45', c2 = '#4f9158', tr = '#7a6048', n = 9, L = 1}) => {
  const s = wave(t, 1, ph) * h * 0.018, tx = b + s;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-h * 0.026} 0Q${f1(b * 0.1 - h * 0.012)} ${-h * 0.55} ${f1(tx - h * 0.012)} ${-h}H${f1(tx + h * 0.012)}Q${f1(b * 0.1 + h * 0.018)} ${-h * 0.55} ${h * 0.034} 0Z`} fill={tr} />
      <g transform={`translate(${f1(tx)} ${-h}) scale(${f1((h / 420) * L * 100) / 100})`}>
        {times(n, (i) => { const a = -200 + (i * 220) / (n - 1) + 3.4 * wave(t, 2, ph + i * 0.09); return <path key={i} transform={`rotate(${f1(a)})`} d="M0 -4C50 -34 118 -30 172 22L158 20L152 34L142 14L132 30L122 6L110 24L100 2L88 18L78 -2L66 14L56 -4L44 10L34 -4L20 8L0 6Z" fill={i % 2 ? c : c2} />; })}
        <circle cx={-10} cy={8} r={11} fill="#8a7a35" /><circle cx={9} cy={11} r={11} fill="#a3913f" />
      </g>
    </g>
  );
};
export const K451TerengganuStiltHouse: React.FC = () => {
  const t = useT(), r = mulberry32(4), wall = '#a8683c', dk = '#6b3d22';
  const crow = Math.max(0, wave(t, 1, -0.1)) ** 4;
  return (
    <Svg bg="#cfe3cf">
      <defs>
        <Lg id="sky" s={[[0, '#a9d3cf'], [0.5, '#e6edcf'], [0.8, '#fbe3b0']]} /><Rg id="sun" s={[[0, '#fffbe4'], [0.2, '#fff1bd', 0.8], [1, '#fff1bd', 0]]} /><Lg id="wd" x2={1} s={[[0, '#c5854c'], [1, '#8f5630']]} /><Lg id="rf" s={[[0, '#8d4a34'], [1, '#5e2c20']]} />
        <Lg id="gr" s={[[0, '#a9bf62'], [0.4, '#78a04a'], [1, '#3e6b34']]} /><Lg id="ms" s={[[0, '#fff8e0', 0], [0.5, '#fff8e0', 0.7], [1, '#fff8e0', 0]]} /><Lg id="un" s={[[0, '#2e1c12'], [1, '#5a4028']]} />
      </defs>
      <rect width={W} height={H} fill="url(#sky)" /><circle cx={560} cy={520} r={620} fill="url(#sun)" opacity={0.9 + 0.08 * wave(t, 1)} />
      <path d="M0 560Q240 470 520 530T1060 500T1560 520T1920 470V800H0Z" fill="#9dbfa0" /><path d="M0 630Q300 560 640 610T1300 590T1920 600V820H0Z" fill="#7fab82" />
      {times(12, (i) => <Coco key={i} x={60 + i * 165 + ((i * 53) % 60)} y={690} h={150 + ((i * 37) % 70)} b={i % 2 ? 26 : -22} t={t} ph={i * 0.17} c="#6b9a70" c2="#82ad80" tr="#7d9078" />)}
      <rect y={600} width={W} height={150} fill="url(#ms)" transform={`translate(${f1(20 * wave(t, 1))} 0) scale(1.05 1)`} opacity={0.8} />
      <path d={`M0 700Q500 680 960 700T${W} 690V${H}H0Z`} fill="url(#gr)" />
      <Coco x={1770} y={820} h={620} b={-90} t={t} ph={0.3} /><Coco x={840} y={770} h={430} b={50} t={t} ph={0.7} />
      {/* asap dapur */}
      {times(9, (i) => { const u = mod(i / 9 + t * 2), o = Math.min(1, u * 5) * (1 - u) * 0.5; return <ellipse key={i} cx={f1(1590 - u * 170 + 22 * Math.sin(u * 7 + i))} cy={f1(420 - u * 300)} rx={f1(18 + u * 74)} ry={f1(14 + u * 46)} fill="#f7f6ea" opacity={f1(o * 100) / 100} />; })}
      {/* rumah */}
      <g transform="translate(960 380)">
        <ellipse cx={380} cy={530} rx={470} ry={34} fill="#28401f" opacity={0.4} />
        <rect x={30} y={330} width={700} height={170} fill="url(#un)" opacity={0.75} />
        {[40, 190, 340, 490, 640, 716].map((x) => <g key={x}><rect x={x} y={320} width={20} height={190} fill={dk} /><rect x={x} y={320} width={6} height={190} fill="#a86f45" /><path d={`M${x - 9} 512h38l-5 -20h-28z`} fill="#b9b2a0" /></g>)}
        <rect x={16} y={312} width={736} height={24} fill="#7d4a2a" /><rect x={16} y={312} width={736} height={6} fill="#d99a62" />
        <rect x={30} y={96} width={708} height={218} fill="url(#wd)" /><path d={times(35, (i) => `M${30 + i * 20.8} 96V314`).join('')} stroke={dk} strokeOpacity={0.4} strokeWidth={2.4} />
        {/* tingkap ukir + daun pintu */}
        {[90, 420, 590].map((x, i) => { const o = 0.5 + 0.12 * wave(t, 1, i * 0.3); return <g key={x} transform={`translate(${x} 140)`}><rect x={-6} y={-6} width={112} height={152} fill={dk} /><rect width={100} height={140} fill="#2b1a10" /><path d="M0 0H100V34H0Z" fill="#e2b06a" />{times(5, (k) => <path key={k} d={`M${10 + k * 20} 4q9 13 0 26q-9 -13 0 -26z`} fill={dk} />)}<rect y={92} width={100} height={48} fill="#c98a4e" />{times(6, (k) => <rect key={k} x={5 + k * 16} y={96} width={7} height={42} fill={dk} />)}<path d={`M0 34L${f1(-50 * o)} 46V150L0 140Z`} fill="#3f7f73" /><path d={`M100 34L${f1(100 + 50 * o)} 46V150L100 140Z`} fill="#356d63" /><path d={`M8 34Q${f1(30 + 10 * wave(t, 2, i * 0.2))} 64 ${f1(16 + 8 * wave(t, 2, i * 0.2 + 0.2))} 92H8Z`} fill="#f7efd6" opacity={0.9} /></g>; })}
        <g transform="translate(256 124)"><rect x={-8} y={-8} width={116} height={198} fill={dk} /><rect width={100} height={190} fill="#24150c" /><rect width={36} height={190} fill="#3f7f73" /><path d="M6 14h24v70h-24zM6 100h24v76h-24z" fill="none" stroke="#7fb3a6" strokeWidth={3} /><path d="M40 0H100V22H40Z" fill="#e2b06a" /></g>
        {/* bumbung lima + tebar layar */}
        <path d="M-40 112L70 -52H690L806 112Z" fill="url(#rf)" /><path d={times(16, (i) => `M${f1(70 - i * 7)} ${-52 + i * 10.4}H${f1(690 + i * 7.3)}`).join('')} stroke="#3f1a12" strokeOpacity={0.5} strokeWidth={2.4} /><path d="M56 -58H704" stroke="#d98a62" strokeWidth={12} strokeLinecap="round" />
        <path d="M-52 112H818L806 128H-40Z" fill="#e2b06a" /><path d={times(43, (i) => `M${-44 + i * 20} 126q10 18 20 0`).join('')} fill="#c98a4e" />
        <path d="M250 -10L380 -124L510 -10Z" fill={wall} /><path d="M236 -2L380 -136L524 -2L508 6L380 -112L252 6Z" fill="#e2b06a" /><circle cx={380} cy={-44} r={26} fill={dk} /><path d="M380 -66V-22M358 -44H402M364 -60L396 -28M396 -60L364 -28" stroke="#e2b06a" strokeWidth={5} /><path d="M380 -136V-176" stroke="#e2b06a" strokeWidth={9} strokeLinecap="round" />
        {/* tangga */}
        <path d="M262 326L170 514M352 326L268 514" stroke="#b9774a" strokeWidth={16} strokeLinecap="round" />{times(7, (k) => <path key={k} d={`M${f1(250 - k * 12.4)} ${350 + k * 25}H${f1(344 - k * 11.6)}`} stroke="#dca068" strokeWidth={12} />)}
        {/* ayam jantan */}
        <g transform={`translate(226 412) scale(0.62) rotate(${f1(-12 * crow)})`}><path d="M-6 30V54M12 30V54M-14 54H0M4 54H20" stroke="#e8a63a" strokeWidth={6} strokeLinecap="round" />{times(4, (i) => <path key={i} d={`M-34 0C${-70 - i * 6} ${-20 - i * 16} ${-76 + i * 8} ${-60 - i * 10} ${-50 + i * 12} ${-78 - i * 5}C-56 -40 -44 -20 -22 -6Z`} fill={['#1f5b4b', '#2f7a63', '#173f36', '#3f9277'][i]} />)}<path d="M-44 -8C-40 30 20 44 38 8C44 -14 44 -34 46 -54L20 -58C14 -28 -20 -20 -44 -8Z" fill="#c9502c" /><path d="M20 -58C26 -30 40 -26 46 -54L44 -70L22 -72Z" fill="#f0a93c" /><circle cx={34} cy={-74} r={16} fill="#c9502c" /><path d="M22 -86C20 -100 32 -100 34 -92C38 -104 50 -98 46 -84Z" fill="#d8232a" /><path d={`M48 ${-80}L68 ${f1(-76 - 6 * crow)}L48 ${-72}Z M48 -72L${f1(64)} ${f1(-70 + 8 * crow)}L47 -66Z`} fill="#f3b63a" /><path d="M42 -64q8 12 0 18q-8 -8 0 -18z" fill="#d8232a" /><circle cx={39} cy={-78} r={3} fill="#1a100a" /></g>
      </g>
      {/* pagar bunga + rumput depan */}
      {times(150, (i) => { const x = i * 13 + r() * 10, y = 1000 + r() * 90, h = 40 + r() * 70, s = 7 * wave(t, 2, -x / 1500 + r() * 0.1); return <path key={i} d={`M${f1(x - 5)} ${f1(y)}Q${f1(x + s * 0.3)} ${f1(y - h * 0.6)} ${f1(x + s + 6)} ${f1(y - h)}Q${f1(x + 5)} ${f1(y - h * 0.5)} ${f1(x + 6)} ${f1(y)}Z`} fill={['#2f5a2b', '#47803a', '#5e9643'][i % 3]} />; })}
      {times(26, (i) => { const x = 20 + i * 74 + r() * 30, y = 930 + r() * 70, s = 5 * wave(t, 2, -x / 1500); return <g key={i} transform={`translate(${f1(x + s)} ${f1(y)})`}>{times(5, (k) => <ellipse key={k} rx={6} ry={11} cy={-9} transform={`rotate(${k * 72 + i * 20})`} fill={i % 3 ? '#e4475a' : '#ffd257'} />)}<circle r={4.5} fill="#fff2b8" /></g>; })}
      <Vig c="#1c2f18" o={0.36} cx={0.45} />
    </Svg>
  );
};
