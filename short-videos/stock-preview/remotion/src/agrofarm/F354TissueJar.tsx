import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Balang tisu kultur atas rak makmal: anak pokok membuka daun dalam agar, embun menuruni kaca. */
const leaf = 'M0 0C-46 -34 -50 -120 0 -176C50 -120 46 -34 0 0Z';
const LV = [{a: -76, y: -60, s: 0.95, p: 0}, {a: 74, y: -74, s: 1, p: 0.05}, {a: -58, y: -150, s: 1.05, p: 0.1}, {a: 56, y: -170, s: 1.02, p: 0.15}, {a: -36, y: -236, s: 0.86, p: 0.2}, {a: 34, y: -250, s: 0.84, p: 0.25}, {a: -12, y: -290, s: 0.62, p: 0.3}, {a: 12, y: -296, s: 0.55, p: 0.35}];
const Plantlet: React.FC<{t: number; s: number; dim?: boolean; ph?: number}> = ({t, s, dim, ph = 0}) => {
  const open = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t + ph));
  return (
    <g transform={`scale(${s})`}>
      <path d="M-6 0C-10 -100 8 -190 -2 -300L6 -300C16 -190 2 -100 8 0Z" fill={dim ? '#a9cfa2' : '#7fb65c'} />
      {LV.map((l, i) => { const o = 0.34 + 0.66 * Math.min(1, Math.max(0, open * 1.7 - l.p * 2)); return (
        <g key={i} transform={`translate(0 ${l.y}) rotate(${l.a * o + wave(t, 2, i * 0.17) * 2}) scale(${l.s * (0.55 + 0.45 * o)} ${l.s * (0.82 + 0.18 * o)})`}>
          <path d={leaf} fill={dim ? '#9fcaa0' : i % 2 ? '#4fa45a' : '#3d9152'} />
          {!dim && <><path d="M0 0C50 -34 46 -120 0 -176Z" fill="#8fd077" opacity={0.75} /><path d="M0 0V-168M0 -40L-26 -66M0 -40L26 -66M0 -78L-29 -104M0 -78L29 -104M0 -114L-20 -134M0 -114L20 -134" stroke="#dff5b8" strokeWidth={2.6} fill="none" opacity={0.8} /></>}
        </g>); })}
    </g>
  );
};
const DROPS = (() => { const r = mulberry32(54); return Array.from({length: 70}, () => ({x: -196 + r() * 392, y: -560 + r() * 330, r: 2 + r() * 6})); })();
const RUN = (() => { const r = mulberry32(7); return Array.from({length: 7}, (_, i) => ({x: -180 + i * 58 + r() * 24, p: r(), r: 6 + r() * 4})); })();

const BackJar: React.FC<{x: number; y: number; s: number; t: number; o: number; ph: number}> = ({x, y, s, t, o, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-130} y={-440} width={260} height={440} rx={34} fill="#f4fffb" opacity={0.65} />
    <rect x={-122} y={-104} width={244} height={98} rx={26} fill="#d5efe2" />
    <g transform="translate(0 -96)"><Plantlet t={t} s={0.85} dim ph={ph} /></g>
    <rect x={-136} y={-486} width={272} height={62} rx={14} fill="#cfe6e2" /><rect x={-108} y={-410} width={18} height={330} rx={9} fill="#fff" opacity={0.7} />
  </g>
);

export const F354TissueJar: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3fdf8" /><stop offset="0.55" stopColor="#d3efe6" /><stop offset="1" stopColor="#a9d8d0" /></linearGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.85" /><stop offset="0.09" stopColor="#bfe6de" stopOpacity="0.4" /><stop offset="0.3" stopColor="#ffffff" stopOpacity="0.08" /><stop offset="0.75" stopColor="#ffffff" stopOpacity="0.05" /><stop offset="0.93" stopColor="#7dbdb4" stopOpacity="0.45" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.8" /></linearGradient>
        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3cf" stopOpacity="0.9" /><stop offset="1" stopColor="#e2cf94" stopOpacity="0.9" /></linearGradient>
        <linearGradient id="cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2b8f86" /><stop offset="0.25" stopColor="#7fe0d2" /><stop offset="0.6" stopColor="#36a99e" /><stop offset="1" stopColor="#1b6a66" /></linearGradient>
        <radialGradient id="dr" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#e3fbf5" stopOpacity="0.55" /><stop offset="1" stopColor="#5fb0a6" stopOpacity="0.8" /></radialGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9dcd6" /></linearGradient>
        <radialGradient id="cs"><stop offset="0" stopColor="#1f5f5a" stopOpacity="0.5" /><stop offset="1" stopColor="#1f5f5a" stopOpacity="0" /></radialGradient>
        <radialGradient id="ca"><stop offset="0" stopColor="#f8ffe2" stopOpacity="0.95" /><stop offset="1" stopColor="#f8ffe2" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <circle cx={330} cy={40} r={820} fill="url(#lamp)" opacity={0.85 + 0.12 * wave(t, 1)} />
      {/* rak belakang */}
      <rect x={0} y={424} width={W} height={16} fill="#b9ddd6" /><rect x={0} y={440} width={W} height={26} fill="#8fc3bb" opacity={0.35} />
      {[90, 330, 1010, 1240, 1470, 1700].map((x, i) => <BackJar key={x} x={x} y={426} s={0.62} t={t} o={0.55} ph={i * 0.13} />)}
      <rect x={0} y={0} width={W} height={860} fill="#dcf3ec" opacity={0.38} />
      <rect x={0} y={860} width={W} height={220} fill="url(#tb)" /><rect x={0} y={858} width={W} height={5} fill="#fff" />
      <BackJar x={190} y={890} s={0.98} t={t} o={0.78} ph={0.4} />
      <BackJar x={1080} y={884} s={0.92} t={t} o={0.7} ph={0.7} />
      {/* balang utama */}
      <ellipse cx={720} cy={985} rx={420} ry={44} fill="url(#cs)" /><ellipse cx={900} cy={1000} rx={270} ry={26} fill="url(#ca)" opacity={0.7 + 0.25 * wave(t, 2)} />
      <g transform="translate(640 980)">
        <path d="M-226 -40V-640C-226 -690 226 -690 226 -640V-40C226 14 -226 14 -226 -40Z" fill="#ffffff" opacity={0.3} />
        <path d="M-214 -190C-214 -160 214 -160 214 -190V-40C214 6 -214 6 -214 -40Z" fill="url(#ag)" />
        {/* akar dalam agar */}
        {[-70, -44, -20, 4, 26, 52, 78].map((q, i) => <path key={q} d={`M0 -184C${q * 0.3} -150 ${q * 1.1} -130 ${q * 1.7 + wave(t, 1, i * 0.2) * 5} ${-60 + (i % 3) * 16}`} stroke="#fffdf0" strokeWidth={5.5 - Math.abs(q) / 30} fill="none" strokeLinecap="round" />)}
        <g transform="translate(0 -178)"><Plantlet t={t} s={1} /></g>
        <ellipse cy={-188} rx={214} ry={24} fill="#fffbe0" opacity={0.7} /><ellipse cy={-188} rx={214} ry={24} fill="none" stroke="#fff" strokeWidth={3} />
        <ellipse cx={4} cy={-184} rx={52} ry={8} fill="#8c9a4a" opacity={0.35} />
        {DROPS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="url(#dr)" opacity={0.8} />)}
        {RUN.map((d, i) => { const u = (t + d.p) % 1, y = -600 + u * u * 390, o = Math.sin(Math.PI * u); return <g key={i} opacity={Math.min(1, o * 2.4)}><path d={`M${d.x} -600V${y}`} stroke="#fff" strokeWidth={d.r * 0.8} opacity={0.35} strokeLinecap="round" /><ellipse cx={d.x} cy={y} rx={d.r} ry={d.r * 1.35} fill="url(#dr)" /></g>; })}
        <path d="M-226 -40V-640C-226 -690 226 -690 226 -640V-40C226 14 -226 14 -226 -40Z" fill="url(#gl)" stroke="#eafffa" strokeWidth={4} />
        <path d="M-186 -600C-196 -420 -196 -260 -188 -90" stroke="#fff" strokeWidth={20} opacity={0.75} fill="none" strokeLinecap="round" /><path d="M-150 -560C-156 -480 -156 -420 -154 -360" stroke="#fff" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" />
        <path d="M194 -560C202 -400 200 -240 192 -120" stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />
        <path d="M-240 -640V-742C-240 -774 240 -774 240 -742V-640C240 -612 -240 -612 -240 -640Z" fill="url(#cap)" /><ellipse cy={-744} rx={240} ry={26} fill="#8fe9dc" /><ellipse cy={-746} rx={176} ry={16} fill="#5cc7ba" />
        {Array.from({length: 31}, (_, i) => { const a = (i / 30) * Math.PI, x = -Math.cos(a) * 236; return <path key={i} d={`M${x} ${-722 + Math.sin(a) * 20}V${-650 + Math.sin(a) * 20}`} stroke="#0f5a55" strokeWidth={4} opacity={0.35} />; })}
      </g>
    </svg>
  );
};
