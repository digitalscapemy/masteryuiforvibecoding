import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas tanah: ibu arnab menjaga empat anak tidur dalam lubang beralas jerami, angin menggerakkan rumput di atas. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const HOLE = sp([[196, 196], [330, 190], [352, 300], [420, 420], [560, 470], [760, 440], [960, 450], [1130, 540], [1190, 690], [1130, 850], [960, 920], [700, 930], [470, 900], [340, 800], [310, 660], [280, 500], [222, 350]]);
const r = mulberry32(54);
const PEB = Array.from({length: 120}, () => ({x: r() * W, y: 300 + r() * 770, s: 4 + r() * r() * 34, a: r() * 180, c: ['#8a6448', '#b38b66', '#5a3a2a', '#c9a27a', '#74503a'][Math.floor(r() * 5)]}));
const SPECK = Array.from({length: 420}, () => ({x: r() * W, y: 250 + r() * 830, s: 1.5 + r() * 3.5, c: r() > 0.5 ? '#3d251a' : '#c99b6e'}));
const GRASS = Array.from({length: 240}, (_, i) => ({x: i * 8.2 - 20 + r() * 8, h: 40 + r() * 92, l: r() * 30 - 15, ph: r() * 0.1, c: ['#5f8c3a', '#7fa848', '#40702f', '#a9bf58'][Math.floor(r() * 4)]}));
const STRAW = Array.from({length: 210}, () => { const x = 420 + r() * 700; return {x, y: 868 + Math.sin(((x - 400) / 740) * Math.PI) * 40 - r() * 66, a: r() * 50 - 25, l: 30 + r() * 60, c: ['#e8c577', '#c9973f', '#f6e0a2', '#a9772f'][Math.floor(r() * 4)]}; });
const ROOT = Array.from({length: 13}, (_, i) => { const x = 420 + i * 122 + r() * 50, l = 90 + r() * 190; return {x, l, a: r() * 60 - 30, k: Math.floor(3 + r() * 3)}; });

const Kit: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string; d: string; flip?: boolean}> = ({x, y, s, t, ph, c, d, flip}) => {
  const b = 1 + wave(t, 3, ph) * 0.035;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path transform={`scale(${2 - b} ${b})`} d={sp([[-92, 0], [-104, -44], [-70, -88], [-10, -100], [44, -82], [76, -40], [74, 0], [0, 8]])} fill={c} />
      <circle cx={-98} cy={-24} r={17} fill="#fff4e4" />
      <g transform={`translate(0 ${(1 - b) * 60})`}><path d={sp([[34, -14], [36, -54], [66, -80], [104, -74], [130, -44], [132, -16], [104, 2], [62, 4]])} fill={c} /><path d={sp([[78, -70], [40, -96], [-14, -98], [-26, -84], [10, -68], [56, -58]])} fill={d} /><path d={sp([[62, -70], [30, -84], [-6, -88], [18, -74]])} fill="#eab3a0" />
        <path d="M96 -40q10 8 20 0" stroke="#3a241c" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={131} cy={-26} r={5} fill="#d98a80" /><ellipse cx={104} cy={-16} rx={14} ry={9} fill="#fff" opacity={0.35} /></g>
    </g>
  );
};

export const F054RabbitBurrow: React.FC = () => {
  const t = useT(), br = 1 + wave(t, 2) * 0.016, nod = wave(t, 1, 0.2) * 3, nose = wave(t, 20) * 1.8 * (0.5 + 0.5 * wave(t, 2)), ear = Math.max(0, wave(t, 4, 0.1)) * Math.max(0, wave(t, 1, 0.6)) * 20;
  const blink = Math.max(0, 1 - Math.pow(Math.max(0, wave(t, 2, 0.4)), 60) * 1.0);
  return (
    <AbsoluteFill style={{background: '#7a5138'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0d2" /><stop offset="1" stopColor="#f5ecc6" /></linearGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3b28" /><stop offset="0.18" stopColor="#80563a" /><stop offset="0.6" stopColor="#9a6c49" /><stop offset="1" stopColor="#5c3d2c" /></linearGradient>
          <radialGradient id="in" gradientUnits="userSpaceOnUse" cx="740" cy="700" r="520"><stop offset="0" stopColor="#c98a4c" /><stop offset="0.5" stopColor="#7c4a2b" /><stop offset="1" stopColor="#36201a" /></radialGradient>
          <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="270" y1="190" x2="640" y2="820"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.85" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></linearGradient>
          <radialGradient id="fur" cx="0.35" cy="0.2" r="0.95"><stop offset="0" stopColor="#dcb48a" /><stop offset="0.55" stopColor="#b07f56" /><stop offset="1" stopColor="#74492f" /></radialGradient>
          <radialGradient id="face" cx="0.6" cy="0.25" r="0.9"><stop offset="0" stopColor="#e4bf96" /><stop offset="0.65" stopColor="#ba895e" /><stop offset="1" stopColor="#855839" /></radialGradient>
          <clipPath id="hc"><path d={HOLE} /></clipPath>
          <radialGradient id="cop" cx="0.82" cy="0.62" r="0.36"><stop offset="0" stopColor="#6b452f" stopOpacity="0.85" /><stop offset="1" stopColor="#6b452f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={260} fill="url(#sky)" />
        <path d={sp([[-40, 300], [-40, 140], [260, 110], [640, 150], [1000, 100], [1400, 140], [1960, 96], [1960, 300]])} fill="#a8c587" /><path d={sp([[-40, 300], [-40, 176], [400, 164], [900, 182], [1500, 160], [1960, 176], [1960, 300]])} fill="#7ea65a" />
        <path d={`M0 206C200 194 420 214 700 204C1100 190 1500 220 1920 202V1080H0Z`} fill="url(#so)" />
        <path d={sp([[-40, 460], [300, 430], [700, 400], [1200, 420], [1960, 390], [1960, 560], [1400, 590], [800, 570], [300, 610], [-40, 590]])} fill="#a97b53" opacity={0.45} /><path d={sp([[-40, 930], [500, 960], [1100, 940], [1960, 900], [1960, 1100], [-40, 1100]])} fill="#4a2f24" opacity={0.6} />
        {SPECK.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill={p.c} opacity={0.5} />)}
        {PEB.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><ellipse rx={p.s} ry={p.s * 0.66} fill="#2f1c14" opacity={0.35} cy={3} /><ellipse rx={p.s} ry={p.s * 0.66} fill={p.c} /></g>)}
        <rect width={W} height={H} fill="url(#cop)" />
        {ROOT.map((q, i) => <g key={i} transform={`translate(${q.x} 206) rotate(${wave(t, 1, i * 0.2) * 1.2})`} stroke="#d9b48a" fill="none" strokeLinecap="round"><path d={`M0 0Q${q.a} ${q.l * 0.5} ${q.a * 0.4} ${q.l}`} strokeWidth={7} />{Array.from({length: q.k}, (_, k) => { const y = q.l * (0.3 + k * 0.18); return <path key={k} d={`M${q.a * 0.5} ${y}q${(k % 2 ? 1 : -1) * 26} 14 ${(k % 2 ? 1 : -1) * 40} 44`} strokeWidth={3.4} />; })}</g>)}
        <path d={HOLE} fill="#2c1912" transform="translate(-7 -9)" /><path d={HOLE} fill="url(#in)" />
        <g clipPath="url(#hc)">
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${330 + i * 34} ${470 + ((i * 37) % 60)}q14 -10 30 0`} stroke="#4b2b1c" strokeWidth={5} fill="none" opacity={0.5} />)}
          <path d="M196 190H336L820 900H420Z" fill="url(#beam)" opacity={0.42 + wave(t, 1) * 0.1} />
          <ellipse cx={740} cy={930} rx={460} ry={90} fill="#8a5f2c" />
          {STRAW.slice(0, 120).map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M${-s.l} 0Q0 -9 ${s.l} 0`} stroke={s.c} strokeWidth={6} fill="none" strokeLinecap="round" />)}
          <ellipse cx={820} cy={878} rx={270} ry={26} fill="#2c1912" opacity={0.45} />
          <g transform="translate(850 880) scale(1.08)">
            <circle cx={236} cy={-70} r={42} fill="#f8e9d6" />
            <g transform={`scale(${2 - br} ${br})`}><path d={sp([[-150, 0], [-168, -84], [-130, -170], [-40, -232], [80, -238], [186, -186], [236, -96], [226, -12], [120, 6], [-40, 8]])} fill="url(#fur)" />
              <path d={sp([[60, 0], [70, -90], [130, -142], [206, -118], [232, -50], [214, 0], [130, 10]])} fill="#a57349" /><path d="M76 -20C84 -90 130 -134 196 -116" stroke="#7a4c30" strokeWidth={7} fill="none" strokeLinecap="round" />
              {Array.from({length: 40}, (_, i) => <path key={i} d={`M${-110 + ((i * 71) % 290)} ${-50 - ((i * 43) % 150)}q14 6 26 18`} stroke={i % 2 ? '#e8c9a2' : '#7a4c30'} strokeWidth={3} opacity={0.45} fill="none" strokeLinecap="round" />)}</g>
            <path d={sp([[40, 6], [60, -22], [180, -26], [214, -6], [190, 10]])} fill="#c4946a" /><path d={sp([[-170, 8], [-160, -24], [-90, -34], [-50, -10], [-70, 10]])} fill="#c4946a" />
            <g transform={`translate(-128 -170) rotate(${nod})`}>
              <path transform={`rotate(${46 - ear} 20 -70)`} d={sp([[-4, -60], [6, -150], [40, -238], [76, -262], [92, -226], [76, -140], [44, -58]])} fill="#8f6040" />
              <path d={sp([[-116, 24], [-128, -14], [-96, -66], [-34, -96], [34, -86], [74, -36], [70, 34], [16, 78], [-60, 72]])} fill="url(#face)" />
              <g transform={`rotate(${64 + ear * 0.6} 30 -64)`}><path d={sp([[10, -64], [-2, -160], [12, -254], [46, -292], [74, -250], [74, -150], [56, -58]])} fill="#b98a61" /><path d={sp([[24, -74], [16, -160], [26, -236], [46, -262], [60, -232], [58, -150], [46, -76]])} fill="#ecb9a2" /></g>
              <ellipse cx={-34} cy={40} rx={48} ry={34} fill="#f2dcc0" opacity={0.75} /><ellipse cx={-90} cy={30} rx={34} ry={27} fill="#f7e6cf" />
              <ellipse cx={-44} cy={-18} rx={17} ry={20 * Math.max(0.12, blink)} fill="#1f1310" /><circle cx={-50} cy={-26} r={6 * blink} fill="#fff" /><path d="M-66 -40Q-44 -56 -22 -38" stroke="#7a4c30" strokeWidth={5} fill="none" strokeLinecap="round" />
              <path transform={`translate(0 ${nose})`} d="M-128 2q12 -12 26 -4q-4 16 -14 18q-10 -2 -12 -14Z" fill="#cf7e78" /><path d="M-114 18q-2 16 12 20" stroke="#7a4c30" strokeWidth={4} fill="none" />
              {[-8, 4, 16].map((a, i) => <path key={i} transform={`rotate(${a + nose * 1.5} -80 30)`} d="M-80 30Q-140 34 -178 24M-76 32Q-20 40 30 34" stroke="#fff6e6" strokeWidth={2.4} fill="none" opacity={0.8} />)}
            </g>
          </g>
          <Kit x={560} y={900} s={1.05} t={t} ph={0} c="#c9a07a" d="#a87b55" /><Kit x={726} y={918} s={0.92} t={t} ph={0.33} c="#e9d9c3" d="#cbb294" flip /><Kit x={890} y={924} s={0.98} t={t} ph={0.6} c="#8a5a3c" d="#6b4229" /><Kit x={1040} y={908} s={0.86} t={t} ph={0.8} c="#d9b48c" d="#b78a60" flip />
          {STRAW.slice(120).map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y + 56}) rotate(${s.a + wave(t, 3, i * 0.31) * 1.5})`} d={`M${-s.l} 0Q0 -9 ${s.l} 0`} stroke={s.c} strokeWidth={6} fill="none" strokeLinecap="round" />)}
          {Array.from({length: 22}, (_, i) => { const p = (t + i / 22) % 1; return <circle key={i} cx={340 + i * 22 + wave(t, 2, i * 0.3) * 18} cy={860 - p * 520} r={2.6} fill="#fff3c8" opacity={Math.sin(p * Math.PI) * 0.8} />; })}
        </g>
        <path d={HOLE} fill="none" stroke="#d8a878" strokeWidth={5} opacity={0.5} />
        <path d="M0 206C80 200 130 199 198 201L206 232H0ZM326 206C560 214 620 204 700 204C1100 190 1500 220 1920 202V226H330Z" fill="#40702f" />
        {GRASS.filter((g) => g.x < 200 || g.x > 326).map((g, i) => { const s = g.l + wave(t, 2, -g.x / 1400 + g.ph) * g.h * 0.2; return <path key={i} d={`M${g.x - 5} 222Q${g.x + s * 0.2} ${222 - g.h * 0.6} ${g.x + s} ${222 - g.h}Q${g.x + s * 0.4 + 5} ${222 - g.h * 0.5} ${g.x + 5} 222Z`} fill={g.c} />; })}
        {[470, 700, 1120, 1390, 1600, 1810].map((x, i) => { const s = wave(t, 2, -x / 1400) * 14; return <g key={x}><path d={`M${x} 214Q${x} 160 ${x + s} ${110 - (i % 3) * 14}`} stroke="#4c7a33" strokeWidth={5} fill="none" /><g transform={`translate(${x + s} ${110 - (i % 3) * 14}) rotate(${s})`}>{Array.from({length: 9}, (_, k) => <ellipse key={k} rx={5} ry={14} cy={-15} transform={`rotate(${k * 40})`} fill={i % 2 ? '#fff' : '#f7d25c'} />)}<circle r={8} fill={i % 2 ? '#f0b13a' : '#c9772c'} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
