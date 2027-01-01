// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const EG = 'M0 -62C34 -62 50 -14 50 14C50 44 28 62 0 62S-50 44 -50 14C-50 -14 -34 -62 0 -62Z';
/** Penggenggam lembut melambung tiga biji telur. */
export const Z0207EggJuggler: React.FC = () => {
  const t = useT();
  const hand = (s, ph) => { const u = (t * 6 + ph) % 1; return [s * (250 - 46 * Math.cos(TAU * u)), 742 + 26 * Math.sin(TAU * u)]; };
  // tiga telur, setiap satu: kiri->kanan->kiri; tempoh 2 balingan
  const egg = (k) => { const v = (t * 3 * 2 / 1.5 + k / 1.5 * 1) ; const q = ((t * 4 + k * (4 / 3) / 2) % 2), half = Math.floor(q), u = q - half, s = half ? 1 : -1; const hold = 0.3; if (u < hold) { const w = u / hold; return [s * (296 - 92 * w), 712 + 34 * Math.sin(Math.PI * w), s * (8 - 16 * w), 1]; } const w = (u - hold) / (1 - hold); return [s * (204 - 500 * w), 712 - 4 * 470 * w * (1 - w), s * (-8 + 360 * w) , 0]; };
  const es = [0, 1, 2].map(egg);
  const gp = (s) => { const c = s < 0 ? 0 : 1; let bx = 0, by = 0; const q = (t * 4 + c) % 1; return q; };
  // tangan mengikut telur: kitaran 3 pegangan setiap 2 saat unit
  const hp = (s) => { const near = es.filter((e) => e[3] && Math.sign(e[0]) === s)[0]; if (near) return [near[0], near[1], 1]; let best = 9, tt = 0; for (let k = 0; k < 3; k++) { const q = (((t * 4 + k * (2 / 3)) % 2) - (s > 0 ? 1 : 0) + 2) % 2; const since = q - 0.3; if (since >= 0 && since < best) best = since; } const w = ez(best / (2 / 3 - 0.3)); return [s * (204 + 92 * w), 712 - 0 + 8 * Math.sin(Math.PI * w), 1 - Math.sin(Math.PI * w) * 0.8]; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stopColor="#dff2ff" /><stop offset="1" stopColor="#8fc4e8" /></radialGradient><radialGradient id="eg" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#fffdf7" /><stop offset="0.55" stopColor="#f6e3c8" /><stop offset="1" stopColor="#c99f74" /></radialGradient><linearGradient id="wh" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#e3ecf4" /><stop offset="1" stopColor="#a3b7c9" /></linearGradient><linearGradient id="ye" x1="0" x2="1"><stop offset="0" stopColor="#ffe07a" /><stop offset="1" stopColor="#e79f1e" /></linearGradient><radialGradient id="sd"><stop offset="0" stopColor="#1d4668" stopOpacity="0.5" /><stop offset="1" stopColor="#1d4668" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" /><path d="M0 930Q960 890 1920 930V1080H0Z" fill="#6fa9d3" /><path d="M0 930Q960 890 1920 930V946Q960 906 0 946Z" fill="#b6dcf4" />
<g transform="translate(960 -150) scale(1.18)"><ellipse cy={948} rx={520} ry={44} fill="url(#sd)" />{es.map((e, i) => <ellipse key={i} cx={e[0]} cy={946} rx={54 - (712 - e[1]) * 0.05} ry={9} fill="#1d4668" opacity={0.3 - (712 - e[1]) * 0.0003} />)}
<path d="M-190 940Q-180 890 -120 884H120Q180 890 190 940Z" fill="url(#wh)" /><rect x={-92} y={800} width={184} height={92} rx={30} fill="url(#ye)" /><circle cy={846} r={26} fill="#2b4a66" /><circle cy={846} r={14} fill="#7ee0ff" opacity={0.6 + 0.4 * wave(t, 4)} />
{[-1, 1].map((s) => { const [hx, hy, c] = hp(s), ox = s * 92, oy = 846, mx = s * (Math.abs(hx) + 130), my = hy + 176; return <g key={s}><path d={`M${ox} ${oy}C${s * 190} ${oy + 30} ${mx} ${my + 60} ${hx + s * 20} ${hy + 120}`} stroke="#8fa7bb" strokeWidth={48} fill="none" strokeLinecap="round" /><path d={`M${ox} ${oy}C${s * 190} ${oy + 30} ${mx} ${my + 60} ${hx + s * 20} ${hy + 120}`} stroke="#f3f8fc" strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M${ox} ${oy}C${s * 190} ${oy + 30} ${mx} ${my + 60} ${hx + s * 20} ${hy + 120}`} stroke="#c3d3e0" strokeWidth={40} fill="none" strokeDasharray="5 19" />
<g transform={`translate(${hx} ${hy})`}><path d="M-34 92Q-34 72 0 72T34 92L26 132H-26Z" fill="url(#ye)" />{[-1, 1].map((q) => { const o = (1 - c) * 20; return <path key={q} d={`M${q * 20} 84C${q * (72 + o)} 74 ${q * (74 + o)} 30 ${q * (53 + o)} 4`} stroke={q > 0 ? '#e0961c' : '#f7bd3a'} strokeWidth={25} fill="none" strokeLinecap="round" />; })}</g></g>; })}
{es.map((e, i) => <g key={i} transform={`translate(${e[0]} ${e[1]}) rotate(${e[2]})`}><path d={EG} fill="url(#eg)" /></g>)}
{[-1, 1].map((s) => { const [hx, hy, c] = hp(s); return <path key={s} transform={`translate(${hx} ${hy})`} d={`M0 88C${-4} 74 ${4} 60 0 ${46 + (1 - c) * 14}`} stroke="#ffd15c" strokeWidth={24} fill="none" strokeLinecap="round" />; })}</g>
    </svg></AbsoluteFill>
  );
};
