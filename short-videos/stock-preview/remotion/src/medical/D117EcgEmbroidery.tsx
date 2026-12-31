import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gelung sulaman: jarum menjahit garis ECG merah merentas linen, daun zaitun beralun, benang di atas meja. */
const CX = 960, CY = 480, RR = 400;
const g1 = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2));
const ecg = (x: number) => { const u = x / 255 - Math.floor(x / 255); return -18 * g1(u, 0.22, 0.05) + 24 * g1(u, 0.4, 0.022) - 175 * g1(u, 0.46, 0.028) + 52 * g1(u, 0.53, 0.024) - 34 * g1(u, 0.74, 0.07); };
const ST: number[][] = []; // jahitan sama panjang di sepanjang garis
{ let px = -382, py = ecg(-382 + 510), d = 0; const raw = [[px, py]]; for (let x = -381.5; x <= 382; x += 0.5) { const y = ecg(x + 510); d += Math.hypot(x - px, y - py); px = x; py = y; if (d >= 24) { raw.push([x, y]); d = 0; } } ST.push(...raw); }
const R = mulberry32(117);
const WE = Array.from({length: 90}, () => R());
export const D117EcgEmbroidery: React.FC = () => {
  const t = (useT() + 0.72) % 1, n = ST.length - 1;
  // 0..0.8 menjahit, 0.86..1 benang dicabut (panjang mengecil dari kiri)
  const head = Math.min(1, t / 0.8) * n, tail = t < 0.86 ? 0 : ((t - 0.86) / 0.14) ** 1.6 * n * 1.001, hi = Math.min(n - 1, Math.floor(head)), f = head - hi, ndl = t < 0.8 ? 1 : t < 0.87 ? 1 - (t - 0.8) / 0.07 : t > 0.95 ? (t - 0.95) / 0.05 : 0;
  const back = t > 0.87, a = back ? ST[0] : ST[hi], b = back ? ST[1] : ST[hi + 1], ff = back ? 0 : f, nx = a[0] + (b[0] - a[0]) * ff, ny = a[1] + (b[1] - a[1]) * ff, lift = Math.abs(Math.sin(Math.PI * ff)) * 34;
  const leaves = (s: number) => Array.from({length: 7}, (_, i) => { const u = i / 6, x = s * (300 - 190 * u * u), y = 120 + 170 * u, sw = wave(t, 2, i * 0.08 + (s > 0 ? 0.3 : 0)) * 5; return <g key={i} transform={`translate(${x} ${y}) rotate(${s * (52 + 34 * u) + sw + (i % 2 ? 42 : -42) * s})`}>{Array.from({length: 9}, (_, k) => { const w = 15 * Math.sin((Math.PI * (k + 0.7)) / 9.6); return <path key={k} d={`M0 ${-4 - k * 7}L${-w} ${-11 - k * 7}M0 ${-4 - k * 7}L${w} ${-11 - k * 7}`} stroke={k % 2 ? '#7d8a4b' : '#94a05c'} strokeWidth={6} strokeLinecap="round" />; })}</g>; });
  return (
    <AbsoluteFill style={{background: '#c7a27c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e7ddd0" /><stop offset="1" stopColor="#cdbda9" /></linearGradient>
          <radialGradient id="ln" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#eadcc6" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#edc594" /><stop offset="0.5" stopColor="#c98f56" /><stop offset="1" stopColor="#8f5c33" /></linearGradient>
          <linearGradient id="ndl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#a9b2bb" /><stop offset="1" stopColor="#5e6872" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.75" stopColor="#5b4330" stopOpacity="0.5" /><stop offset="1" stopColor="#5b4330" stopOpacity="0" /></radialGradient>
          <pattern id="wv" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 2.2H9M0 6.7H9" stroke="#cdb898" strokeWidth={1.5} opacity={0.55} /><path d="M2.2 0V9M6.7 0V9" stroke="#fff" strokeWidth={1.4} opacity={0.6} /></pattern>
          <clipPath id="c"><circle cx={CX} cy={CY} r={RR} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {WE.map((r, i) => <path key={i} d={`M0 ${i * 12 + r * 8}Q960 ${i * 12 + r * 22 - 8} 1920 ${i * 12 + r * 8}`} stroke={r > 0.5 ? '#fff' : '#b09b82'} strokeWidth={2} opacity={0.16} fill="none" />)}
        <circle cx={CX + 16} cy={CY + 34} r={RR + 88} fill="url(#sh)" />
        {/* kain terjulur di belakang gelung */}
        <path d={`M${CX - 500} ${CY + 60}C${CX - 540} ${CY + 420} ${CX - 300} ${CY + 500} ${CX - 120} ${CY + 470}C${CX + 60} ${CY + 520} ${CX + 280} ${CY + 540} ${CX + 420} ${CY + 420}C${CX + 560} ${CY + 260} ${CX + 500} ${CY - 60} ${CX + 460} ${CY - 180}L${CX} ${CY}Z`} fill="#efe3cf" /><path d={`M${CX - 380} ${CY + 330}Q${CX - 330} ${CY + 400} ${CX - 300} ${CY + 468}M${CX + 330} ${CY + 300}Q${CX + 350} ${CY + 390} ${CX + 330} ${CY + 470}`} stroke="#cbb797" strokeWidth={7} fill="none" opacity={0.7} />
        <circle cx={CX} cy={CY} r={RR + 8} fill="url(#ln)" /><circle cx={CX} cy={CY} r={RR + 8} fill="url(#wv)" />
        <g transform={`translate(${CX} ${CY})`} strokeLinecap="round">
          <path d="M-300 120Q-260 250 -110 290M300 120Q260 250 110 290" stroke="#6d7a40" strokeWidth={8} fill="none" />{leaves(-1)}{leaves(1)}
          {[-1, 0, 1].map((i) => <g key={i} transform={`translate(${i * 62} ${296 - Math.abs(i) * 6}) scale(${1 + 0.08 * wave(t, 5, i * 0.12)})`}>{[-3, -2, -1, 0, 1, 2, 3].map((k) => { const h = [10, 19, 22, 18, 22, 19, 10][k + 3]; return <path key={k} d={`M${k * 7} ${-h + Math.abs(k) * 1 + (k === 0 ? 8 : 0)}V${h - Math.abs(k) * 5 + 4}`} stroke={i ? '#d9807a' : '#c92f3e'} strokeWidth={7} />; })}</g>)}
          <g transform="translate(0 -30)">
            {ST.slice(0, n).map((s, i) => { const e = ST[i + 1], v = Math.min(1, Math.max(0, head - i)) - Math.min(1, Math.max(0, tail - i)); if (v <= 0.02 || t === 0) return <circle key={i} cx={s[0]} cy={s[1]} r={1.8} fill="#a58d6c" opacity={0.6} />; const st = i < tail ? 1 - v : 0, en = i < tail ? 1 : v, X = (k: number) => `${s[0] + (e[0] - s[0]) * (0.06 + 0.88 * k)} ${s[1] + (e[1] - s[1]) * (0.06 + 0.88 * k)}`; return <g key={i}><path d={`M${X(st)}L${X(en)}`} transform="translate(2 5)" stroke="#6b4a35" strokeOpacity={0.35} strokeWidth={11} /><path d={`M${X(st)}L${X(en)}`} stroke="#c5233a" strokeWidth={11} /><path d={`M${X(st)}L${X(en)}`} transform="translate(-1 -2.5)" stroke="#f0697a" strokeWidth={3.4} strokeDasharray="7 5" /></g>; })}
          </g>
        </g>
        <circle cx={CX} cy={CY} r={RR + 24} fill="none" stroke="#6b4325" strokeWidth={42} /><circle cx={CX} cy={CY} r={RR + 24} fill="none" stroke="url(#wd)" strokeWidth={36} /><circle cx={CX} cy={CY} r={RR + 24} fill="none" stroke="#7d4f2b" strokeWidth={3} /><circle cx={CX} cy={CY} r={RR + 36} fill="none" stroke="#ffe3ba" strokeWidth={4} opacity={0.6} />
        <g transform={`translate(${CX} ${CY - RR - 44})`}><rect x={-46} y={-16} width={92} height={34} rx={7} fill="#c9a24a" stroke="#7f5f22" strokeWidth={4} /><path d="M-64 0H64" stroke="#e9cf86" strokeWidth={9} /><circle cx={68} r={14} fill="#c9a24a" stroke="#7f5f22" strokeWidth={4} /></g>
        {/* jarum + benang longgar */}
        <g opacity={ndl} transform={`translate(${CX + nx} ${CY - 30 + ny})`}>
          <path d={`M0 0C${40} ${-40 - lift} ${150} ${40 + wave(t, 6) * 14} ${206} ${-88 - lift * 1.6}`} stroke="#c5233a" strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform={`translate(0 ${-lift}) rotate(${-26 - lift * 0.2})`}><path d="M10 22L196 14L214 22L196 30Z" fill="#4a3527" opacity={0.2} transform="translate(0 16)" /><path d="M0 0L176 -9C204 -11 224 -8 226 0C224 8 204 11 176 9Z" fill="url(#ndl)" /><ellipse cx={204} rx={13} ry={3.4} fill="#5b4a3a" /></g>
        </g>
        {/* gelendong */}
        {[['#c5233a', 150, 850], ['#8a9652', 1716, 210], ['#e2a09a', 1770, 860]].map(([c, x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${[-18, 24, 10][i]})`}><ellipse cx={14} cy={66} rx={92} ry={26} fill="#5b4330" opacity={0.25} /><rect x={-62} y={-78} width={124} height={24} rx={10} fill="url(#wd)" /><rect x={-62} y={54} width={124} height={24} rx={10} fill="url(#wd)" /><rect x={-50} y={-56} width={100} height={112} rx={10} fill={c as string} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M-50 ${-44 + k * 12}Q0 ${-36 + k * 12} 50 ${-48 + k * 12}`} stroke={k % 2 ? '#fff' : '#3c1a1a'} strokeWidth={2.4} opacity={0.28} fill="none" />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
