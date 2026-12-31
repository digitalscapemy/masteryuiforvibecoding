import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tiga tikus belanda bulat mengunyah batang rumput yang semakin pendek, kemudian batang baru; pipi, telinga dan misai bergerak. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(92);
type G = {x: number; s: number; ph: number; a: string; b: string; l: string; pat: number};
const PIG: G[] = [{x: 440, s: 0.98, ph: 0, a: '#d98a4a', b: '#b3622a', l: '#f3b67c', pat: 0}, {x: 975, s: 1.16, ph: 0.36, a: '#fff4e2', b: '#e2c7a2', l: '#ffffff', pat: 1}, {x: 1500, s: 0.98, ph: 0.7, a: '#6b5048', b: '#46322d', l: '#947468', pat: 2}];
const FUR = Array.from({length: 120}, () => { const a = r() * 6.283, q = Math.sqrt(r()); return {x: Math.cos(a) * q * 212, y: 10 + Math.sin(a) * q * 178, l: 14 + r() * 17, k: r()}; });
const GR = Array.from({length: 150}, (_, i) => ({x: i * 13.2 - 20 + r() * 12, h: 50 + r() * 130, l: r() * 40 - 20, w: 5 + r() * 7, c: ['#6fae4a', '#4f8f3a', '#94cc62', '#3a7434'][Math.floor(r() * 4)], ph: r() * 0.1}));

export const F092GuineaPigs: React.FC = () => {
  const t = useT();
  const BODY = sp([[-236, 60], [-222, -60], [-150, -160], [0, -196], [150, -160], [222, -60], [236, 60], [190, 166], [80, 204], [-80, 204], [-190, 166]]);
  const pig = (g: G, i: number) => {
    const ch = Math.sin(6.28318 * (t * 28 + g.ph)), cyc = (t * 2 + g.ph) % 1, len = cyc < 0.86 ? 1 - cyc / 0.86 : 0, grow = Math.min(1, (1 - cyc) / 0.0001 > 0 && cyc > 0.86 ? 0 : 1), chew = cyc < 0.92 ? 1 : 1 - Math.min(1, (cyc - 0.92) / 0.03) * Math.min(1, (1 - cyc) / 0.03);
    // batang baru naik masuk ke mulut pada awal kitaran
    const enter = Math.min(1, cyc / 0.05), e2 = enter * enter * (3 - 2 * enter), L = 330 * len;
    const br = 1 + wave(t, 4, g.ph) * 0.01, ear = Math.max(0, wave(t, 6, g.ph)) * Math.max(0, wave(t, 1, g.ph)) * 18, bl = Math.pow(Math.max(0, wave(t, 2, g.ph + 0.1)), 40), nz = wave(t, 20, g.ph) * 1.6;
    return (
      <g key={i} transform={`translate(${g.x} 700) scale(${g.s})`}>
        <ellipse cy={200} rx={250} ry={34} fill="#274f22" opacity={0.35} />
        <g transform={`translate(0 204) scale(${2 - br} ${br}) translate(0 -204)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${ear} 150 -120)`}><path d={sp([[110, -148], [150, -196], [206, -196], [232, -150], [212, -104], [170, -96]])} fill={g.b} /><path d={sp([[136, -148], [164, -178], [200, -176], [212, -146], [194, -118], [164, -118]])} fill="#eeb09c" /></g>)}
          <path d={BODY} fill={`url(#p${i})`} />
          <clipPath id={`b${i}`}><path d={BODY} /></clipPath>
          <g clipPath={`url(#b${i})`}>
            {g.pat === 0 && <path d={sp([[-46, -220], [46, -220], [40, -110], [74, 10], [96, 230], [-96, 230], [-74, 10], [-40, -110]])} fill="#fff6e6" />}
            {g.pat === 1 && <g><path d={sp([[-260, -220], [-36, -220], [-44, -100], [-60, 0], [-130, 50], [-260, 20]])} fill="#e09a56" /><path d={sp([[260, -220], [40, -220], [50, -110], [80, -20], [150, 20], [260, 0]])} fill="#5b443d" /></g>}
            {g.pat === 2 && <g><path d={sp([[-30, -220], [34, -220], [22, -130], [0, -90], [-20, -130]])} fill="#fff6e6" /><path d={sp([[-130, 230], [-120, 120], [0, 84], [120, 120], [130, 230]])} fill="#fff6e6" opacity={0.92} /></g>}
            {FUR.map((f, k) => <path key={k} d={`M${f.x} ${f.y}q${f.x * 0.04} ${f.l * 0.5} ${f.x * 0.07} ${f.l}`} stroke={f.k > 0.5 ? '#fff' : '#3a1f12'} strokeWidth={4} opacity={0.2} strokeLinecap="round" fill="none" />)}
            <path d={BODY} fill="none" stroke="#fff" strokeWidth={26} opacity={0.24} transform="translate(8 12)" /></g>
          {/* mata */}
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 118} -46)`}><ellipse rx={25} ry={28 * (1 - bl * 0.92)} fill="#1c100c" /><circle cx={-8} cy={-10} r={9 * (1 - bl)} fill="#fff" /><circle cx={8} cy={9} r={4 * (1 - bl)} fill="#a5887c" /></g>)}
          {/* muncung + pipi mengunyah */}
          <ellipse cx={-52 - ch * 4 * chew} cy={56 + ch * 5 * chew} rx={62 + ch * 5 * chew} ry={50 - ch * 3 * chew} fill="#fff8ec" /><ellipse cx={52 + ch * 4 * chew} cy={56 + ch * 5 * chew} rx={62 + ch * 5 * chew} ry={50 - ch * 3 * chew} fill="#fff8ec" /><ellipse cy={96 + ch * 7 * chew} rx={34} ry={25} fill="#f7e6d0" />
          <circle cx={-134} cy={44} r={25} fill="#ff9a86" opacity={0.42} /><circle cx={134} cy={44} r={25} fill="#ff9a86" opacity={0.42} />
          <path d={`M0 42V64M-26 ${78 + ch * 4 * chew}Q-10 ${84 + ch * 4 * chew} 0 64Q10 ${84 + ch * 4 * chew} 26 ${78 + ch * 4 * chew}`} stroke="#6b3a2a" strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* batang rumput: masuk dari kanan bawah, memendek */}
          {len > 0.01 && grow > 0 && <g transform={`translate(${(1 - e2) * 150} ${(1 - e2) * 170}) rotate(${ch * 2.6} 0 82)`} opacity={Math.min(1, enter * 2)}><path d={`M-6 80Q${L * 0.4} ${84 - L * 0.12} ${L * 0.74} ${82 + L * 0.3}`} stroke="#3f7f34" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M-6 78Q${L * 0.4} ${82 - L * 0.12} ${L * 0.74} ${80 + L * 0.3}`} stroke="#9ad466" strokeWidth={9} fill="none" strokeLinecap="round" />
            {len > 0.42 && <path d={`M${L * 0.45} ${82 - L * 0.02}q40 -54 104 -52q-26 52 -104 52Z`} fill="#6fbf4a" stroke="#3f7f34" strokeWidth={4} transform={`rotate(${ch * 4} ${L * 0.45} 80)`} />}</g>}
          {[-1, 1].map((s) => <rect key={s} x={s > 0 ? 1 : -14} y={72 + ch * 2 * chew} width={13} height={20} rx={4} fill="#fffef8" stroke="#d9c4a8" strokeWidth={2} />)}
          <path d={`M-22 ${26 + nz}Q0 ${14 + nz} 22 ${26 + nz}Q14 ${46 + nz} 0 ${48 + nz}Q-14 ${46 + nz} -22 ${26 + nz}Z`} fill="#e58a7c" /><ellipse cx={-5} cy={28 + nz} rx={7} ry={4} fill="#fff" opacity={0.6} />
          {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * 84} ${50 + k * 13}q${s * 62} ${-15 + k * 13 + ch * 3} ${s * 118} ${-9 + k * 21 + ch * 5}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.85} strokeLinecap="round" />))}
          {/* tapak kecil */}
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 88} 190) scale(${s} 1)`}><path d={sp([[-34, 4], [-20, -22], [16, -24], [36, -4], [34, 18], [-26, 20]])} fill="#eeb09c" /><path d="M-12 18v-13M6 18v-14M22 17v-12" stroke="#c97f6b" strokeWidth={4} strokeLinecap="round" /></g>)}
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#ffd9c0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc9ad" /><stop offset="0.75" stopColor="#ffe9d2" /></linearGradient>
          {PIG.map((g, i) => <radialGradient key={i} id={`p${i}`} cx="0.42" cy="0.24" r="0.85"><stop offset="0" stopColor={g.l} /><stop offset="0.5" stopColor={g.a} /><stop offset="1" stopColor={g.b} /></radialGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[300, 210, 150], [820, 130, 90], [1290, 230, 120], [1700, 140, 170]].map(([x, y, s], i) => <circle key={i} cx={x + wave(t, 1, i * 0.27) * 26} cy={y + wave(t, 1, i * 0.27 + 0.25) * 16} r={s} fill="#fff" opacity={0.24} />)}
        <path d={sp([[-60, 1160], [-60, 740], [300, 680], [760, 730], [1240, 670], [1660, 730], [1990, 680], [1990, 1160]])} fill="#b9dd8c" /><path d={sp([[-60, 1160], [-60, 840], [360, 800], [900, 850], [1420, 806], [1990, 850], [1990, 1160]])} fill="#8cc262" />
        {[150, 690, 1240, 1760].map((x, i) => <g key={x} transform={`translate(${x} ${790 + (i % 2) * 14}) rotate(${wave(t, 2, i * 0.2) * 4})`}><path d="M0 40Q4 -20 0 -70" stroke="#4f8f3a" strokeWidth={8} fill="none" /><circle cy={-84} r={34} fill="#fff" opacity={0.9} />{Array.from({length: 16}, (_, k) => <path key={k} transform={`rotate(${k * 22.5} 0 -84)`} d="M0 -84V-122" stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}<circle cy={-84} r={10} fill="#e2c98a" /></g>)}
        {PIG.map(pig)}
        {GR.map((g, i) => { const s = g.l + wave(t, 2, -g.x / 1400 + g.ph) * g.h * 0.16; return <path key={i} d={`M${g.x - g.w} 1086Q${g.x} ${1086 - g.h * 0.6} ${g.x + s} ${1086 - g.h}Q${g.x + g.w * 0.8 + s * 0.3} ${1086 - g.h * 0.5} ${g.x + g.w} 1086Z`} fill={g.c} />; })}
      </svg>
    </AbsoluteFill>
  );
};
