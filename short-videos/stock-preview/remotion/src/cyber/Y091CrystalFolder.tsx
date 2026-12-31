import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(191), CX = 1180, CY = 600;
const PALS = [['#ffd6f5', '#e86fd8', '#a63cc4', '#6a22a0'], ['#e6d2ff', '#a878ff', '#6a44d8', '#3f2496'], ['#ffe3ef', '#ff8fb8', '#d1488f', '#8a2470']];
const KR = Array.from({length: 46}, (_, i) => { const a = (i / 46) * TAU * 2.0 + r() * 0.4, ring = i % 2, x = Math.cos(a) * (ring ? 300 : 210) * (0.8 + r() * 0.4), y = Math.sin(a) * (ring ? 210 : 130) * (0.8 + r() * 0.4); return {x, y, rot: (Math.atan2(y - 40, x) * 180) / Math.PI + 90 + (r() - 0.5) * 36, h: 120 + r() * 190, w: 34 + r() * 40, p: Math.hypot(x / 300, y / 210) * 0.12 + r() * 0.1, c: Math.floor(r() * 3), e: r()}; }).sort((a, b) => a.y - b.y);
const Kris: React.FC<{h: number; w: number; c: number; g: number}> = ({h, w, c, g}) => { const P = PALS[c]; return <g><path d={`M${-w} 0L${-w * 0.86} ${-h * 0.7}L0 ${-h}L${-w * 0.1} 0Z`} fill={P[1]} /><path d={`M${-w * 0.1} 0L0 ${-h}L${w * 0.8} ${-h * 0.62}L${w} 0Z`} fill={P[2]} /><path d={`M${-w * 0.86} ${-h * 0.7}L0 ${-h}L${w * 0.12} ${-h * 0.6}L${-w * 0.42} ${-h * 0.46}Z`} fill={P[0]} /><path d={`M0 ${-h}L${w * 0.8} ${-h * 0.62}L${w * 0.12} ${-h * 0.6}Z`} fill={P[1]} /><path d={`M${w * 0.4} 0L${w * 0.8} ${-h * 0.62}L${w} 0Z`} fill={P[3]} /><path d={`M${-w * 0.7} ${-h * 0.1}L${-w * 0.62} ${-h * 0.56}`} stroke="#fff" strokeWidth={4} opacity={0.3 + 0.7 * g} strokeLinecap="round" /></g>; };
const WALL = Array.from({length: 60}, () => { const x = r() * W, y = r() * H, q = 90 + r() * 200, a = r() * 6; return {d: [0, 2.1, 4.3].map((k) => `${(x + Math.cos(a + k) * q).toFixed(0)} ${(y + Math.sin(a + k) * q).toFixed(0)}`).join('L'), c: Math.floor(r() * 3), o: 0.08 + r() * 0.16, p: r()}; });
/** Hablur ungu tumbuh menyelubungi folder sehingga terkunci, berkilau, kemudian mengecut dan pecah menjadi debu cahaya. */
export const Y091CrystalFolder: React.FC = () => {
  const t = useT(), u = (t + 0.45) % 1;
  const k = (p: number) => { const a = (u - 0.08 - p) / 0.2, up = a <= 0 ? 0 : a >= 1 ? 1 : 1 + 2.4 * (a - 1) ** 3 + 1.4 * (a - 1) ** 2; return Math.max(0, up * (1 - ss(0.68 + p * 0.6, 0.8 + p * 0.6, u))); };
  const cover = ss(0.12, 0.36, u) - ss(0.7, 0.88, u);
  return (
    <AbsoluteFill style={{background: '#150a2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1300}><stop offset="0" stopColor="#5a2f9a" /><stop offset="0.45" stopColor="#2a1558" /><stop offset="1" stopColor="#0c051e" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff9af0" stopOpacity="0.7" /><stop offset="1" stopColor="#c05aff" stopOpacity="0" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a3cb0" /><stop offset="1" stopColor="#150a2e" /></linearGradient><linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#f0902a" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{WALL.map((w, i) => <path key={i} d={`M${w.d}Z`} fill={['#8a5ae0', '#c06af0', '#5a3cc0'][w.c]} opacity={w.o * (0.8 + 0.5 * wave(t, 1, w.p))} />)}
        <path d="M0 860L240 810L520 870L860 830L1240 880L1580 820L1920 870V1080H0Z" fill="url(#fl)" /><path d="M0 860L240 810L200 960ZM520 870L860 830L700 1000ZM1240 880L1580 820L1440 1010Z" fill="#a87af0" opacity={0.3} />
        {/* kristal gua di tepi */}
        {[[90, 900, -8, 300, 70, 1], [210, 930, 14, 190, 52, 0], [20, 950, -24, 220, 60, 2], [330, 960, 26, 120, 40, 1], [1800, 910, 10, 280, 66, 0], [1690, 940, -14, 180, 50, 1], [1900, 950, 20, 230, 60, 2]].map(([x, y, a, h, w, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.85}><Kris h={h} w={w} c={c} g={0.5 + 0.5 * wave(t, 2, i * 0.17)} /></g>)}{[[140, 170, 180, 44, 1], [260, 186, 120, 34, 0], [1640, 174, 170, 46, 2], [1520, 190, 110, 32, 1], [820, 182, 120, 36, 0]].map(([x, a, h, w, c], i) => <g key={i} transform={`translate(${x} -10) rotate(${a})`} opacity={0.7}><Kris h={h} w={w} c={c} g={0.5 + 0.5 * wave(t, 2, i * 0.27)} /></g>)}
        <circle cx={CX} cy={CY} r={620} fill="url(#gl)" opacity={0.3 + 0.55 * cover + 0.06 * wave(t, 4)} /><ellipse cx={CX} cy={866} rx={430} ry={44} fill="#0c051e" opacity={0.6} />
        {KR.filter((c) => c.y < -20).map((c, i) => { const s = k(c.p); return s > 0.01 && <g key={i} transform={`translate(${CX + c.x} ${CY + c.y + 30}) rotate(${c.rot}) scale(${s})`}><Kris h={c.h} w={c.w} c={c.c} g={0.5 + 0.5 * wave(t, 2, c.e)} /></g>; })}
        {/* folder */}
        <g transform={`translate(${CX} ${CY + 14 + wave(t, 2) * 8 * (1 - cover)}) rotate(${wave(t, 40) * 1.4 * Math.exp(-(((u - 0.14) / 0.06) ** 2))})`} strokeLinejoin="round"><path d="M-250 -190H-80L-34 -134H250Q270 -134 270 -114V190Q270 210 250 210H-250Q-270 210 -270 190V-170Q-270 -190 -250 -190Z" fill="#c8641c" /><rect x={-226} y={-160 + 20} width={440} height={200} rx={8} fill="#fff6ea" transform="rotate(-2)" /><rect x={-214} y={-122} width={440} height={200} rx={8} fill="#e6d4f5" /><path d="M-282 -70H282L262 192Q260 212 240 212H-240Q-260 212 -262 192Z" fill="url(#fr)" /><path d="M-262 -56H240" stroke="#fff3c8" strokeWidth={9} strokeLinecap="round" opacity={0.85} /><path d="M282 -70L262 192Q260 212 240 212H40Z" fill="#d0701c" opacity={0.35} /><path d="M-282 -70H282L262 192Q260 212 240 212H-240Q-260 212 -262 192Z" fill="#b45cff" opacity={0.42 * cover} /></g>
        {KR.filter((c) => c.y >= -20).map((c, i) => { const s = k(c.p); return s > 0.01 && <g key={i} transform={`translate(${CX + c.x * 0.86} ${CY + c.y + 70}) rotate(${c.rot * 0.62 + (Math.abs(c.rot) > 90 ? Math.sign(c.x) * -6 : 0)}) scale(${s})`}><Kris h={c.h * 0.86} w={c.w} c={c.c} g={0.5 + 0.5 * wave(t, 2, c.e)} /></g>; })}
        {KR.map((c, i) => { const g = Math.max(0, wave(t, 2, c.e)) ** 20 * k(c.p); return g > 0.03 && <path key={i} d="M0 -46L6 -6L46 0L6 6L0 46L-6 6L-46 0L-6 -6Z" fill="#fff" transform={`translate(${CX + c.x * 0.95} ${CY + c.y - 20}) scale(${g}) rotate(${t * 90})`} />; })}
        {/* debu pecahan */}
        {u > 0.68 && u < 0.98 && Array.from({length: 60}, (_, i) => { const v = Math.min(1, Math.max(0, (u - 0.68 - (i % 6) * 0.012) / 0.24)), a = i * 2.4, q = 170 + 420 * (1 - (1 - v) ** 2) * (0.5 + ((i * 7) % 10) / 14); return v > 0 && v < 1 && <path key={i} d="M0 -12L9 2L-4 12L-10 0Z" fill={PALS[i % 3][i % 2]} transform={`translate(${CX + Math.cos(a) * q * 1.1} ${CY + Math.sin(a) * q * 0.8 + 190 * v * v}) rotate(${v * 420 + i * 40}) scale(${1.7 * (1 - v)})`} />; })}
        {Array.from({length: 28}, (_, i) => { const v = (i * 0.0617 + t) % 1; return <circle key={i} cx={(i * 263) % 1920 + 20 * wave(v, 1, i * 0.3)} cy={1000 - v * 960} r={2 + (i % 3)} fill="#f0c0ff" opacity={0.6 * Math.sin(Math.PI * v)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
