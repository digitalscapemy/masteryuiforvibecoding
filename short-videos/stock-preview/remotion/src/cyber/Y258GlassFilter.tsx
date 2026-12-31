import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Corong makmal: butir biru melepasi penapis ke kelalang, virus merah berduri tersangkut di atas. */
const X = 660, R = mulberry32(258);
const BLUE = Array.from({length: 58}, () => ({p: R(), k: 2, x: R() * 2 - 1, r: 9 + R() * 8, q: R()}));
const RED = Array.from({length: 11}, () => ({p: R(), k: 1, x: R() * 2 - 1, r: 22 + R() * 9, q: R()}));
const STUCK = [[-128, 352, 27], [-66, 372, 24], [-6, 362, 29], [58, 374, 24], [118, 354, 28], [-98, 306, 25], [-34, 318, 27], [30, 314, 24], [88, 304, 27], [2, 268, 25]];
const PILE = Array.from({length: 74}, () => { const y = R(), w = 90 + 150 * y; return {x: (R() * 2 - 1) * w, y: 770 + y * 150, r: 10 + R() * 7, q: R()}; }).sort((a, b) => a.y - b.y);
const Virus: React.FC<{r: number; a: number}> = ({r, a}) => <g transform={`rotate(${a})`}>{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40})`}><path d={`M0 ${-r * 0.8}V${-r * 1.36}`} stroke="#b01f2e" strokeWidth={r * 0.16} /><circle cy={-r * 1.42} r={r * 0.17} fill="#ff7a72" /></g>)}<circle r={r} fill="url(#rd)" /><circle cx={-r * 0.3} cy={-r * 0.34} r={r * 0.22} fill="#fff" opacity={0.7} /></g>;

export const Y258GlassFilter: React.FC = () => {
  const t = useT();
  const fun = `M${X - 250} 170L${X - 34} 520V640H${X + 34}V520L${X + 250} 170`, fl = `M${X - 46} 640V716L${X - 268} 906Q${X - 290} 956 ${X - 226} 960H${X + 226}Q${X + 290} 956 ${X + 268} 906L${X + 46} 716V640`;
  return (
    <AbsoluteFill style={{background: '#eef5fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.34" cy="0.42" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e2eef8" /><stop offset="1" stopColor="#a9c6df" /></radialGradient>
          <radialGradient id="bl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#d6f0ff" /><stop offset="0.4" stopColor="#4aa8ee" /><stop offset="1" stopColor="#1759ab" /></radialGradient>
          <radialGradient id="rd" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb3a8" /><stop offset="0.45" stopColor="#f04a4a" /><stop offset="1" stopColor="#9c1626" /></radialGradient>
          <linearGradient id="gs" x1="0" x2="1"><stop offset="0" stopColor="#7fa9c9" stopOpacity="0.4" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.28" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.8" stopColor="#bcd8ec" stopOpacity="0.12" /><stop offset="1" stopColor="#6f9cc0" stopOpacity="0.45" /></linearGradient>
          <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#5c7389" /><stop offset="0.3" stopColor="#f4f9fd" /><stop offset="0.55" stopColor="#a6bbcd" /><stop offset="1" stopColor="#4a6076" /></linearGradient>
          <linearGradient id="lq" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7cc6f5" stopOpacity="0.4" /><stop offset="1" stopColor="#2a7fd0" stopOpacity="0.55" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#2c4f70" stopOpacity="0.5" /><stop offset="1" stopColor="#2c4f70" stopOpacity="0" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#8fd0ff" stopOpacity="0.8" /><stop offset="1" stopColor="#8fd0ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* siluet alatan kabur di belakang */}
        <g opacity={0.24} fill="#8fb3d1"><path d="M1370 860V560H1350V540H1450V560H1430V860ZM1520 860L1590 660V520H1650V660L1720 860Z" /><rect x={1780} y={600} width={90} height={260} rx={44} /></g>
        <path d="M0 860H1920V1080H0Z" fill="#c9dbe9" /><path d="M0 860H1920V872H0Z" fill="#fff" />
        <ellipse cx={X + 60} cy={972} rx={430} ry={44} fill="url(#sh)" /><ellipse cx={X + 260} cy={990} rx={260} ry={26} fill="url(#ca)" opacity={0.8 + 0.15 * wave(t, 2)} />
        {/* kaki retort */}
        <path d={`M${X - 420} 950H${X - 200}V976H${X - 420}Z`} fill="url(#mt)" /><rect x={X - 384} y={90} width={24} height={864} fill="url(#mt)" />
        <path d={`M${X - 396} 448H${X - 60}V474H${X - 396}Z`} fill="#6a8299" /><rect x={X - 402} y={434} width={60} height={54} rx={8} fill="url(#mt)" />
        {/* belakang corong */}
        <ellipse cx={X} cy={170} rx={250} ry={48} fill="#dfeef9" opacity={0.7} stroke="#8fb3d1" strokeWidth={5} />
        <path d={`${fun}Q${X} 230 ${X - 250} 170Z`} fill="#dcecf8" opacity={0.5} />
        {/* kelalang: isi */}
        <path d={`M${X - 178} 830L${X - 262} 902Q${X - 282} 950 ${X - 226} 952H${X + 226}Q${X + 282} 950 ${X + 262} 902L${X + 178} 830Q${X} ${850 + 8 * wave(t, 2)} ${X - 178} 830Z`} fill="url(#lq)" /><ellipse cx={X} cy={832} rx={178} ry={20} fill="#a9dcfa" opacity={0.75} />
        {PILE.filter((p) => p.y > 838).map((p, i) => <circle key={i} cx={X + p.x + 6 * wave(t, 2, p.q)} cy={p.y + 6 * wave(t, 1, p.q)} r={p.r} fill="url(#bl)" opacity={0.95} />)}
        {/* biru: dari atas, melalui penapis, ke leher, ke kelalang */}
        {BLUE.map((b, i) => { const u = (b.p + t * b.k) % 1; let x: number, y: number; if (u < 0.3) { const q = u / 0.3; y = -40 + 400 * q * q; x = X + b.x * 96 + 8 * wave(t, 3, b.q); } else if (u < 0.5) { const q = (u - 0.3) / 0.2; y = 360 + 170 * q; x = X + b.x * (96 - 78 * q); } else { const q = (u - 0.5) / 0.5; y = 530 + 330 * q * q + 40 * q; x = X + b.x * (18 + 90 * Math.max(0, q - 0.6) * 2); } return <circle key={i} cx={x} cy={y} r={b.r * Math.min(1, (1 - u) * 12)} fill="url(#bl)" />; })}
        {/* membran penapis */}
        <path d={`M${X - 103} 406Q${X} ${428 + 3 * wave(t, 2)} ${X + 103} 406L${X + 92} 424Q${X} ${448 + 3 * wave(t, 2)} ${X - 92} 424Z`} fill="#f7fbff" stroke="#7796b1" strokeWidth={4} />{Array.from({length: 12}, (_, i) => { const a = (i / 11) * 2 - 1; return <ellipse key={i} cx={X + a * 86} cy={412 + 14 * (1 - a * a)} rx={5} ry={4} fill="#5c7f9d" />; })}
        {/* merah tersangkut dan jatuh */}
        {STUCK.map(([x, y, r], i) => <g key={i} transform={`translate(${X + x * 0.68 + 3 * wave(t, 6, i * 0.13)} ${y + 4 * wave(t, 6, i * 0.19)})`}><Virus r={r * 0.92} a={i * 37 + 14 * wave(t, 2, i * 0.11)} /></g>)}
        {RED.map((b, i) => { const u = (b.p + t * b.k) % 1; if (u > 0.5) return null; const q = u / 0.5, f = Math.min(1, q / 0.36), by = q > 0.36 ? Math.abs(Math.sin((q - 0.36) * 9)) * 90 * (1 - q) : 0, y = q < 0.36 ? -60 + 330 * f * f : 270 - by, x = X + b.x * 88 + (q > 0.36 ? b.x * 16 * (q - 0.36) : 0); return <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, (1 - q) * 5)})`}><Virus r={b.r} a={360 * u * (i % 2 ? 2 : -2)} /></g>; })}
        {/* kaca hadapan */}
        <path d={`${fun}Q${X} 230 ${X - 250} 170Z`} fill="url(#gs)" /><path d={fun} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinejoin="round" /><path d={fun} fill="none" stroke="#7fa3c0" strokeWidth={3} strokeLinejoin="round" transform="translate(0 2)" /><path d={`M${X - 250} 170Q${X} 230 ${X + 250} 170`} fill="none" stroke="#fff" strokeWidth={8} /><path d={`M${X - 190} 236L${X - 70} 432`} stroke="#fff" strokeWidth={17} opacity={0.8} strokeLinecap="round" />
        <path d={`${fl}Z`} fill="url(#gs)" /><path d={fl} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d={fl} fill="none" stroke="#7fa3c0" strokeWidth={3} transform="translate(0 2)" /><path d={`M${X - 72} 770L${X - 206} 888`} stroke="#fff" strokeWidth={18} opacity={0.8} strokeLinecap="round" />
        <rect x={X - 60} y={626} width={120} height={28} rx={9} fill="#d9edf9" stroke="#7fa3c0" strokeWidth={4} />{[700, 790, 850].map((y, i) => <path key={y} d={`M${X + 100 + i * 60} ${y + 60}h${26 + i * 6}`} stroke="#5c7f9d" strokeWidth={4} opacity={0.6} />)}
        <rect x={X - 90} y={442} width={40} height={38} rx={8} fill="url(#mt)" />
      </svg>
    </AbsoluteFill>
  );
};
