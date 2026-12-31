import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tanah liat: kotak alat terbuka, kunci sepana, kanta, perisai kecil, pemutar dan kerja plaster melompat keluar masuk. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const bump = (x: number) => { const c = Math.max(0, Math.min(1, x)); return Math.sin(Math.PI * c) ** 0.8; };
const DENT = (() => { const r = mulberry32(8); return Array.from({length: 40}, () => ({x: r() * W, y: r() * H, a: r() * 180, s: 24 + r() * 44})); })();
const TOOLS: {x: number; h: number; p: number; r: number; el: React.ReactNode}[] = [
  {x: -230, h: 390, p: 0, r: -24, el: <g><rect x={-24} y={-60} width={48} height={210} rx={24} fill="url(#st)" /><path d="M-62 -150C-70 -100 -50 -58 0 -54S70 -100 62 -150L30 -172V-118L0 -100L-30 -118V-172Z" fill="url(#st)" /><path d="M-10 -40V120" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /></g>},
  {x: -110, h: 520, p: 0.06, r: 16, el: <g><rect x={-20} y={20} width={40} height={150} rx={20} fill="url(#yl)" /><circle cy={-60} r={86} fill="url(#bl)" /><circle cy={-60} r={60} fill="#dff6ff" /><path d="M-34 -78A40 40 0 0 1 -4 -98" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" /></g>},
  {x: 20, h: 430, p: 0.12, r: -8, el: <g><path d="M0 -140C40 -108 74 -104 96 -104C100 -10 66 62 0 96C-66 62 -100 -10 -96 -104C-74 -104 -40 -108 0 -140Z" fill="url(#gn)" /><path d="M0 -112C32 -90 56 -84 72 -82C74 -14 48 38 0 66Z" fill="#2f9a6c" opacity={0.6} /><path d="M-36 -26L-8 4L40 -52" stroke="#fffaf0" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>},
  {x: 140, h: 540, p: 0.18, r: 20, el: <g><rect x={-34} y={0} width={68} height={160} rx={30} fill="url(#rd)" /><path d="M-14 20V140M14 20V140" stroke="#8f2418" strokeWidth={8} strokeLinecap="round" /><rect x={-13} y={-140} width={26} height={150} rx={8} fill="url(#st)" /><path d="M-20 -178H20L13 -134H-13Z" fill="url(#st)" /></g>},
  {x: 246, h: 380, p: 0.24, r: 34, el: <g><rect x={-46} y={-140} width={92} height={260} rx={46} fill="url(#pk)" /><rect x={-46} y={-56} width={92} height={92} rx={8} fill="#fff1dc" />{[-20, 20].flatMap((a) => [-32, 8].map((b) => <circle key={a + b * 9} cx={a} cy={b} r={7} fill="#e0a678" />))}<path d="M-26 -108V-84" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g>},
];
export const Y423ResponseToolbox: React.FC = () => {
  const t = (useT() + 0.4) % 1, open = sm((t - 0.04) / 0.1) * (1 - sm((t - 0.86) / 0.1)), X = 1270, Y = 800, sq = 1 + 0.03 * bump((t - 0.94) / 0.055) - 0.02 * bump((t - 0.02) / 0.06);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#ffe6cf'}}>
      <defs>
        <radialGradient id="bg" cx="0.35" cy="0.3" r="1"><stop offset="0" stopColor="#fff6e8" /><stop offset="0.6" stopColor="#ffdfc2" /><stop offset="1" stopColor="#eeb48c" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c39c" /><stop offset="1" stopColor="#e39a70" /></linearGradient>
        <linearGradient id="rd" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ff8f74" /><stop offset="0.5" stopColor="#ef5a42" /><stop offset="1" stopColor="#b8321f" /></linearGradient>
        <linearGradient id="bl" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#7cc4f2" /><stop offset="0.6" stopColor="#3b86cc" /><stop offset="1" stopColor="#215a98" /></linearGradient>
        <linearGradient id="yl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.6" stopColor="#f5b532" /><stop offset="1" stopColor="#c98412" /></linearGradient>
        <linearGradient id="gn" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#8fe6ac" /><stop offset="1" stopColor="#3aa676" /></linearGradient>
        <linearGradient id="pk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd2b0" /><stop offset="1" stopColor="#f0a072" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2f5fa" /><stop offset="0.5" stopColor="#bac4d4" /><stop offset="1" stopColor="#7f8ba0" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#8a3c1c" stopOpacity="0.55" /><stop offset="1" stopColor="#8a3c1c" stopOpacity="0" /></radialGradient>
        <radialGradient id="gw"><stop offset="0" stopColor="#fff8cf" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
        <clipPath id="ab"><rect x={-700} y={-1000} width={1400} height={1000} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M0 850C500 836 1300 860 1920 842V1080H0Z" fill="url(#fl)" />
      {DENT.map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a})`}><ellipse rx={d.s} ry={d.s * 0.28} fill="#c9784c" opacity={0.12} /><ellipse cy={-4} rx={d.s} ry={d.s * 0.24} fill="#fff" opacity={0.22} /></g>)}
      <ellipse cx={X} cy={1000} rx={520} ry={64} fill="url(#sh)" />
      <g transform={`translate(${X} ${Y}) scale(${2 - sq} ${sq})`}>
        {/* penutup di belakang */}
        <g transform={`translate(0 -78) scale(1 ${Math.abs(1 - 2.1 * open) + 0.03})`}>
          <path d="M-372 0C-376 -60 -360 -112 -300 -116H300C360 -112 376 -60 372 0Z" fill={open > 0.55 ? '#a82d1c' : 'url(#rd)'} />{open <= 0.55 && <path d="M-318 -86H150" stroke="#ffc6b4" strokeWidth={18} strokeLinecap="round" opacity={0.7} />}
          <path d="M-110 -112V-176H110V-112" stroke="url(#yl)" strokeWidth={36} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <ellipse cy={-150} rx={420} ry={300} fill="url(#gw)" opacity={0.85 * open} />
        <path d="M-360 -84H360V-40H-360Z" fill="#6e1c10" />
        {/* alat */}
        <g clipPath="url(#ab)">{TOOLS.map((q, i) => { const u = (t - 0.12 - q.p) / 0.5, b = bump(u), y = 150 - (q.h + 90) * b; return u > 0 && u < 1 && <g key={i} transform={`translate(${q.x * (1 + 0.22 * b)} ${y}) rotate(${q.r * b + 10 * wave(t, 6, i * 0.2) * b})`}>{q.el}</g>; })}</g>
        {/* badan depan */}
        <path d="M-376 -40C-384 60 -376 150 -360 176C-352 190 -330 194 -300 194H300C334 194 352 190 360 174C376 148 384 60 376 -40C372 -56 -372 -56 -376 -40Z" fill="url(#rd)" /><path d="M-376 -40C-372 -56 372 -56 376 -40L374 -4H-374Z" fill="#ffab94" opacity={0.7} />
        <path d="M-340 30C-346 90 -340 130 -330 150" stroke="#ffc6b4" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.6} />
        <rect x={-120} y={22} width={240} height={128} rx={30} fill="#8f2418" /><rect x={-114} y={16} width={228} height={122} rx={28} fill="#fff1dc" /><path d="M14 30L-44 84H-6L-18 126L46 66H8Z" fill="url(#yl)" />
        {[-250, 250].map((x) => <g key={x}><rect x={x - 32} y={-76} width={64} height={84} rx={16} fill="url(#yl)" /><rect x={x - 16} y={-48} width={32} height={34} rx={9} fill="#a86a10" /></g>)}
        {[[-336, 164], [336, 164]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={14} fill="url(#yl)" />)}
      </g>
      {Array.from({length: 9}, (_, i) => { const e = (t * 3 + i / 9) % 1, a = -2.7 + i * 0.29; return <circle key={i} cx={X + Math.cos(a) * (260 + e * 330)} cy={660 + Math.sin(a) * (180 + e * 380)} r={(15 - i) * Math.sin(Math.PI * e)} fill={['#f5b532', '#3b86cc', '#3aa676'][i % 3]} opacity={open} />; })}
    </svg>
  );
};
