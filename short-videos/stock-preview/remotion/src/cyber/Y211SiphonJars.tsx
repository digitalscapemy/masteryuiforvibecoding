import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Data disedut senyap: tiub sifon kaca memindahkan cecair ambar dari balang tinggi ke balang gelap di bawah. */
const R = mulberry32(211);
const PATH = [[640, 640], [640, 300], [650, 190], [740, 150], [830, 190], [850, 300], [880, 520], [1010, 610], [1130, 560], [1190, 470], [1260, 440], [1312, 500], [1316, 640], [1316, 700]];
const cat = (() => { const o: number[][] = []; for (let i = 0; i < PATH.length - 1; i++) { const p = [PATH[Math.max(0, i - 1)], PATH[i], PATH[i + 1], PATH[Math.min(PATH.length - 1, i + 2)]]; for (let k = 0; k < 14; k++) { const u = k / 14; o.push([0, 1].map((d) => 0.5 * (2 * p[1][d] + (p[2][d] - p[0][d]) * u + (2 * p[0][d] - 5 * p[1][d] + 4 * p[2][d] - p[3][d]) * u * u + (3 * p[1][d] - p[0][d] - 3 * p[2][d] + p[3][d]) * u ** 3))); } } return o; })();
const D = 'M' + cat.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const at = (u: number) => { const f = u * (cat.length - 1), i = Math.min(cat.length - 2, Math.floor(f)), k = f - i; return [cat[i][0] + (cat[i + 1][0] - cat[i][0]) * k, cat[i][1] + (cat[i + 1][1] - cat[i][1]) * k]; };
const FL = Array.from({length: 54}, (_, i) => ({p: i / 54 + R() * 0.01, s: 7 + R() * 9, o: (R() - 0.5) * 12, r: R() * 90}));
const IN = Array.from({length: 60}, () => ({x: R(), y: R(), s: 8 + R() * 14, p: R(), k: 1 + Math.floor(R() * 2), r: R() * 90}));

const Jar: React.FC<{x: number; top: number; bot: number; w: number; ly: number; g: string; hi: string; t: number; bits: string; rise: number}> = ({x, top, bot, w, ly, g, hi, t, bits, rise}) => {
  const wv = (y: number, a: number) => Array.from({length: 25}, (_, i) => `${x - w + 14 + ((2 * w - 28) * i) / 24} ${y + a * Math.sin((i / 24) * TAU + TAU * t * 2)}`).join('L');
  return (
    <g>
      <ellipse cx={x} cy={bot + 6} rx={w * 1.3} ry={30} fill="#000" opacity={0.6} /><ellipse cx={x} cy={bot + 22} rx={w * 1.5} ry={44} fill={`url(#${g}g)`} opacity={0.9} />
      <path d={`M${x - w} ${top + 60}Q${x - w} ${top} ${x - w * 0.72} ${top}H${x + w * 0.72}Q${x + w} ${top} ${x + w} ${top + 60}V${bot - 26}Q${x + w} ${bot} ${x + w - 30} ${bot}H${x - w + 30}Q${x - w} ${bot} ${x - w} ${bot - 26}Z`} fill="#cfd8ff" opacity={0.1} />
      <path d={`M${wv(ly, 5)}V${bot - 34}Q${x + w - 14} ${bot - 12} ${x + w - 40} ${bot - 12}H${x - w + 40}Q${x - w + 14} ${bot - 12} ${x - w + 14} ${bot - 34}Z`} fill={`url(#${g})`} />
      {IN.map((b, i) => { const u = (b.p + t * b.k * rise + 9) % 1, yy = bot - 34 - u * (bot - 50 - ly), s = b.s * Math.sin(Math.PI * u); return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} rx={2} transform={`translate(${x + (b.x * 2 - 1) * (w - 44) + 8 * wave(t, 2, b.y)} ${yy}) rotate(${b.r + 90 * u})`} fill={bits} opacity={0.35 + 0.5 * b.y} />; })}
      <ellipse cx={x} cy={ly} rx={w - 14} ry={15} fill={hi} opacity={0.75} />
      <path d={`M${x - w} ${top + 60}Q${x - w} ${top} ${x - w * 0.72} ${top}H${x + w * 0.72}Q${x + w} ${top} ${x + w} ${top + 60}V${bot - 26}Q${x + w} ${bot} ${x + w - 30} ${bot}H${x - w + 30}Q${x - w} ${bot} ${x - w} ${bot - 26}Z`} fill="none" stroke="#dfe6ff" strokeWidth={5} opacity={0.55} />
      <path d={`M${x - w + 26} ${top + 66}V${bot - 60}`} stroke="#fff" strokeWidth={17} opacity={0.42} strokeLinecap="round" /><path d={`M${x - w + 52} ${top + 90}V${top + 220}`} stroke="#fff" strokeWidth={7} opacity={0.4} strokeLinecap="round" /><path d={`M${x + w - 20} ${top + 80}V${bot - 50}`} stroke={hi} strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      <rect x={x - w * 0.8} y={top - 30} width={w * 1.6} height={34} rx={15} fill="#e6ecff" opacity={0.28} stroke="#eef2ff" strokeWidth={4} /><path d={`M${x - w * 0.68} ${top - 20}H${x + w * 0.3}`} stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />
    </g>
  );
};

export const Y211SiphonJars: React.FC = () => {
  const t = useT(), l1 = 372 + 14 * wave(t, 1), l2 = 742 - 14 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#0d0713'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.42" r="0.85"><stop offset="0" stopColor="#4a2413" /><stop offset="0.45" stopColor="#23101f" /><stop offset="1" stopColor="#0a0510" /></radialGradient>
          <linearGradient id="am" x1="0" x2="1"><stop offset="0" stopColor="#a84b06" /><stop offset="0.3" stopColor="#ffb02e" /><stop offset="0.62" stopColor="#f08a14" /><stop offset="1" stopColor="#7c2f05" /></linearGradient>
          <linearGradient id="pk" x1="0" x2="1"><stop offset="0" stopColor="#5e0b3f" /><stop offset="0.35" stopColor="#e23a8c" /><stop offset="1" stopColor="#430630" /></linearGradient>
          <radialGradient id="amg"><stop offset="0" stopColor="#ffa52e" stopOpacity="0.6" /><stop offset="1" stopColor="#ffa52e" stopOpacity="0" /></radialGradient>
          <radialGradient id="pkg"><stop offset="0" stopColor="#ff4b9f" stopOpacity="0.55" /><stop offset="1" stopColor="#ff4b9f" stopOpacity="0" /></radialGradient>
          <linearGradient id="tb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4b2f2a" /><stop offset="1" stopColor="#120a10" /></linearGradient>
          <linearGradient id="tm" gradientUnits="userSpaceOnUse" x1="640" x2="1316" y1="0" y2="0"><stop offset="0" stopColor="#ffb02e" /><stop offset="0.55" stopColor="#ff7a4a" /><stop offset="1" stopColor="#ff4b9f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 347) % 1920} cy={90 + ((i * 211) % 640)} r={22 + (i % 5) * 16} fill={i % 3 ? '#ff9a3c' : '#ff4b9f'} opacity={0.045 + 0.02 * wave(t, 1, i * 0.23)} />)}
        <path d="M0 905H1920V1080H0Z" fill="url(#tb)" /><path d="M0 907H1920" stroke="#a36a4c" strokeWidth={4} opacity={0.6} />
        {/* bongkah tinggi */}
        <path d="M380 760H880L900 790V910H360V790Z" fill="#241621" /><path d="M380 760H880L900 790H360Z" fill="#5a3b3c" /><path d="M360 792H900" stroke="#c98a5c" strokeWidth={3} opacity={0.6} />
        <Jar x={630} top={270} bot={764} w={210} ly={l1} g="am" hi="#ffe09a" t={t} bits="#fff3c9" rise={1} />
        <Jar x={1330} top={530} bot={930} w={240} ly={l2} g="pk" hi="#ff9acb" t={t} bits="#ffd0e8" rise={-1} />
        {/* tiub */}
        <path d={D} stroke="#eaf0ff" strokeWidth={46} fill="none" opacity={0.16} strokeLinejoin="round" /><path d={D} stroke="url(#tm)" strokeWidth={28} fill="none" opacity={0.85} strokeLinejoin="round" />
        {FL.map((b, i) => { const [x, y] = at((b.p + t * 2) % 1); return <rect key={i} x={-b.s / 2} y={-b.s / 2} width={b.s} height={b.s} rx={2} transform={`translate(${x + b.o} ${y + b.o * 0.5}) rotate(${b.r + 360 * t})`} fill="#fff8e6" opacity={0.92} />; })}
        <path d={D} stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} strokeLinejoin="round" transform="translate(-13 -9)" /><path d={D} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.35} transform="translate(17 9)" />
        {/* arus masuk balang gelap */}
        <path d={`M1316 698C${1310 + 5 * wave(t, 4)} 718 ${1320 + 5 * wave(t, 5)} 730 1316 ${l2}`} stroke="#ff8fc0" strokeWidth={22} fill="none" strokeLinecap="round" />
        {[0, 0.33, 0.66].map((p) => { const u = (t * 4 + p) % 1; return <ellipse key={p} cx={1318} cy={l2} rx={16 + 170 * u} ry={3 + 11 * u} fill="none" stroke="#fff" strokeWidth={4 * (1 - u)} opacity={(1 - u) * 0.8} />; })}
        <circle cx={630} cy={560} r={420} fill="url(#amg)" opacity={0.28 + 0.05 * wave(t, 2)} /><circle cx={1330} cy={820} r={420} fill="url(#pkg)" opacity={0.3 + 0.05 * wave(t, 2, 0.5)} />
      </svg>
    </AbsoluteFill>
  );
};
