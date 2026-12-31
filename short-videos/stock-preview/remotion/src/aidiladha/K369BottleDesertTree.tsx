import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(69), lf = Array.from({length: 120}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 250, y: Math.sin(a) * d * 112, s: 18 + r() * 26, k: r()}; }).sort((a, b) => a.k - b.k), gr = Array.from({length: 34}, () => [r(), r(), r()]);
const B = 'M-560 -190H210C300 -190 330 -90 430 -84H590V84H430C330 90 300 190 210 190H-560C-640 190 -680 110 -680 0C-680 -110 -640 -190 -560 -190Z';
export const K369BottleDesertTree: React.FC = () => {
  const t = useT(), X = 1080, Y = 660;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k369s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c98c" /><stop offset="1" stopColor="#fdeccb" /></linearGradient><linearGradient id="k369d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b672" /><stop offset="1" stopColor="#c97c3c" /></linearGradient><linearGradient id="k369g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6fbf4" stopOpacity="0.75" /><stop offset="0.3" stopColor="#bfeede" stopOpacity="0.28" /><stop offset="0.75" stopColor="#9fdcc8" stopOpacity="0.22" /><stop offset="1" stopColor="#5fae9a" stopOpacity="0.6" /></linearGradient><linearGradient id="k369o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3a22" /><stop offset="1" stopColor="#2f1c10" /></linearGradient><radialGradient id="k369c"><stop offset="0" stopColor="#d6ffe8" stopOpacity="0.85" /><stop offset="1" stopColor="#d6ffe8" stopOpacity="0" /></radialGradient><clipPath id="k369k"><path d={B} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#k369s)" /><circle cx={330} cy={250} r={96} fill="#fffaf0" />{[150, 215].map((R, i) => <circle key={R} cx={330} cy={250} r={R + wave(t, 1, i * 0.2) * 8} fill="#fffaf0" opacity={0.22 - i * 0.08} />)}
      <path d="M0 620Q300 520 700 600T1400 560T1920 600V1080H0Z" fill="#eec084" /><path d="M700 600Q900 640 1100 580Q1000 700 1300 760H600Q640 660 700 600Z" fill="#d99c5c" opacity={0.6} /><path d="M0 700Q420 600 820 700T1920 650V1080H0Z" fill="#e3a662" />
      <path d="M0 800Q500 720 1000 830T1920 790V1080H0Z" fill="url(#k369d)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M-20 ${870 + i * 22}Q${300 + i * 20} ${850 + i * 22 + wave(t, 1, i * 0.1) * 7} 700 ${874 + i * 22}T1400 ${866 + i * 22}T1960 ${872 + i * 22}`} stroke="#9a5522" strokeOpacity={0.28} strokeWidth={5} fill="none" />)}
      <ellipse cx={X - 20} cy={Y + 206} rx={740} ry={56} fill="#7a3f18" opacity={0.5} /><ellipse cx={X + 60} cy={Y + 226} rx={560} ry={36} fill="url(#k369c)" opacity={0.65 + 0.2 * wave(t, 2)} />
      <g transform={`translate(${X} ${Y}) rotate(-3)`}>
        <path d={B} fill="#c9efe2" opacity={0.35} />
        <g clipPath="url(#k369k)">
          <path d="M-700 96Q-500 60 -260 92T200 100T440 140V220H-700Z" fill="url(#k369o)" /><path d="M-700 96Q-500 60 -260 92T200 100T440 140L430 156Q200 118 -260 110T-700 116Z" fill="#6fae58" />{Array.from({length: 46}, (_, i) => <path key={i} d={`M${-650 + i * 22} ${98 + Math.sin(i) * 6}q${wave(t, 2, i * 0.07) * 6} -14 ${(i % 3) * 5 - 5 + wave(t, 2, i * 0.07) * 9} ${-22 - (i * 7) % 18}`} stroke={i % 2 ? '#8cc96a' : '#4c8a46'} strokeWidth={5} strokeLinecap="round" fill="none" />)}
          <path d="M-230 110C-214 50 -240 10 -214 -50M-214 0C-190 -30 -160 -40 -120 -52M-222 20C-250 -20 -290 -30 -330 -44" stroke="#4a2c1a" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-230 110C-256 124 -270 140 -290 176M-226 112C-210 134 -200 150 -170 180M-228 112V186" stroke="#8a5c3c" strokeWidth={7} fill="none" strokeLinecap="round" />
          <g transform={`translate(-216 -64) scale(${1 + 0.018 * wave(t, 2)}) rotate(${wave(t, 1) * 1.6})`}><ellipse rx={262} ry={110} fill="#2f6b3a" />{lf.map((l, i) => <circle key={i} cx={l.x + wave(t, 2, l.k) * 3} cy={l.y} r={l.s} fill={`hsl(${106 - l.k * 30} ${42 + l.k * 14}% ${28 + l.k * 26 - l.y * 0.05}%)`} />)}{lf.filter((_, i) => i % 9 === 0).map((l, i) => <g key={i} transform={`translate(${l.x * 0.9} ${l.y * 0.9})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 8} cy={Math.sin(a / 57.3) * 8} r={6.5} fill="#fff3f0" />)}<circle r={5} fill="#f3b23f" /></g>)}</g>
          {/* titisan embun: naik sebagai wap dan jatuh sebagai titis */}
          {Array.from({length: 13}, (_, i) => { const p = (t * 2 + i / 13) % 1, x = -590 + i * 68, y0 = -176; return <path key={i} d={`M${x} ${y0 + p * p * 262}q9 15 0 22q-9 -7 0 -22Z`} fill="#eafcff" opacity={Math.sin(p * Math.PI) * 0.95} />; })}
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={30 + i * 70 + wave(t, 1, i * 0.25) * 30} cy={-120 + (i % 2) * 24} rx={90} ry={22} fill="#fff" opacity={0.35} />)}
          <g transform={`translate(${190 + wave(t, 1) * 90} ${wave(t, 2) * 40})`}>{[-1, 1].map((s) => <path key={s} transform={`scale(${s * (0.3 + 0.7 * Math.abs(wave(t, 8)))} 1)`} d="M0 0C8 -28 40 -32 38 -10C36 4 16 6 0 3C14 7 26 20 16 28C6 32 0 14 0 0Z" fill="#f08a3c" />)}<path d="M0 -8V18" stroke="#3a2418" strokeWidth={5} strokeLinecap="round" /></g>
        </g>
        <path d={B} fill="url(#k369g)" /><path d={B} fill="none" stroke="#e9fff7" strokeWidth={9} /><path d={B} fill="none" stroke="#5fae9a" strokeWidth={4} transform="translate(0 4)" opacity={0.7} /><path d="M-600 -140C-560 -162 -500 -164 -420 -164H120" stroke="#fff" strokeWidth={17} strokeOpacity={0.85} fill="none" strokeLinecap="round" /><path d="M170 -160C220 -150 240 -120 270 -96" stroke="#fff" strokeWidth={12} strokeOpacity={0.7} fill="none" strokeLinecap="round" /><path d="M-640 60C-630 120 -600 150 -560 158" stroke="#fff" strokeWidth={9} strokeOpacity={0.6} fill="none" strokeLinecap="round" />
        <rect x={576} y={-96} width={36} height={192} rx={16} fill="#d9f6ec" stroke="#5fae9a" strokeWidth={4} opacity={0.9} /><path d="M604 -74H690Q712 -74 712 -52V52Q712 74 690 74H604Z" fill="#c98f58" /><path d="M620 -40h14M650 10h18M670 -30h12M630 40h16M690 36h10" stroke="#8a5a30" strokeWidth={8} strokeLinecap="round" />
      </g>
      <path d="M260 1080Q560 850 960 872T1500 900Q1260 960 1100 1080Z" fill="#dba05e" opacity={0.9} /><path d="M260 1080Q560 850 960 872" stroke="#f7cf94" strokeWidth={6} fill="none" />
      {gr.map(([a, b, c], i) => { const p = (t * 2 + a) % 1; return <path key={i} d={`M${p * 2100 - 90} ${820 + b * 250 + wave(t, 2, c) * 8}h${40 + c * 50}`} stroke="#fff0d2" strokeOpacity={Math.sin(p * Math.PI) * 0.6} strokeWidth={3} strokeLinecap="round" />; })}
    </svg>
  );
};
