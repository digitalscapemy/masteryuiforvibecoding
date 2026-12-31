import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mengacau dodol: pengayuh kayu mengelilingi kawah, pusaran likat berkilat, api kayu di bawah. */
const CX = 700, CY = 520, RX = 500, RY = 200;
const ARM = Array.from({length: 7}, (_, i) => i);
const spk = (() => { const r = mulberry32(6); return Array.from({length: 40}, () => ({x: 260 + r() * 880, ph: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 5, d: (r() - 0.5) * 160})); })();
const TR = (() => { const r = mulberry32(16); return Array.from({length: 16}, (_, i) => ({x: i * 130 + r() * 50, h: 320 + r() * 240, l: (r() - 0.5) * 60, ph: r(), s: 0.7 + r() * 0.6})); })();
const BOB = (() => { const r = mulberry32(26); return Array.from({length: 22}, () => { const a = r() * TAU, d = 0.25 + r() * 0.65; return {a, d, ph: r(), k: 1 + Math.floor(r() * 2), s: 10 + r() * 20}; }); })();

export const M084DodolVortex: React.FC = () => {
  const t = useT(), N = 7, rot = TAU * t, pa = TAU * 2 * t, px = CX + Math.cos(pa) * 260, py = CY + 14 + Math.sin(pa) * 104;
  const swirl = (o: number, w: number, a: number) => { let s = ''; for (let i = 0; i <= 44; i++) { const f = i / 44, q = 0.06 + f * 0.92, an = a + o - Math.log(q + 0.12) * 1.75 + (rot * 1 * 0); s += `${i ? 'L' : 'M'}${(CX + Math.cos(an) * q * (RX - 36)).toFixed(1)} ${(CY + 14 + Math.sin(an) * q * (RY - 18) + (1 - q) ** 2 * 40).toFixed(1)}`; } return <path key={`${o}${w}`} d={s} strokeWidth={w} fill="none" strokeLinecap="round" />; };
  const hx = 1010 + Math.cos(pa) * 90, hy = -60 + Math.sin(pa) * 30;
  return (
    <AbsoluteFill style={{background: '#1a1d1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3a3f" /><stop offset="0.5" stopColor="#4a5a4a" /><stop offset="1" stopColor="#a8683a" /></linearGradient>
          <radialGradient id="do" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#8a4420" /><stop offset="0.5" stopColor="#4c1e0c" /><stop offset="1" stopColor="#1e0a04" /></radialGradient>
          <linearGradient id="ir" x1="0" x2="1"><stop offset="0" stopColor="#1a1615" /><stop offset="0.25" stopColor="#7a6c64" /><stop offset="0.5" stopColor="#3b322f" /><stop offset="1" stopColor="#120e0d" /></linearGradient>
          <radialGradient id="fg"><stop offset="0" stopColor="#ff9a35" stopOpacity="0.75" /><stop offset="1" stopColor="#ff6a10" stopOpacity="0" /></radialGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff0dc" stopOpacity="0.3" /><stop offset="1" stopColor="#fff0dc" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" x2="1"><stop offset="0" stopColor="#7a4a26" /><stop offset="0.4" stopColor="#d9a468" /><stop offset="1" stopColor="#6a3c1c" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3420" /><stop offset="1" stopColor="#1c0f0a" /></linearGradient>
          <clipPath id="w"><ellipse cx={CX} cy={CY + 14} rx={RX - 24} ry={RY - 10} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {TR.map((p, i) => <g key={i} transform={`translate(${p.x} 720) scale(${p.s})`} fill="#16302c" opacity={0.75}><path d={`M-13 0Q${p.l * 0.3} ${-p.h * 0.5} ${p.l} ${-p.h}L${p.l + 12} ${-p.h}Q${p.l * 0.3 + 18} ${-p.h * 0.5} 15 0Z`} />{[-165, -135, -100, -70, -35, -8].map((a, k) => <path key={k} transform={`translate(${p.l + 5} ${-p.h}) rotate(${a + wave(t, 1, p.ph + k * 0.07) * 4})`} d="M0 0Q90 -62 220 14Q110 -4 0 16Z" />)}</g>)}
        <rect y={700} width={W} height={380} fill="url(#gd)" /><ellipse cx={CX} cy={900} rx={980} ry={330} fill="url(#fg)" opacity={0.85 + 0.15 * wave(t, 3)} />
        {/* batu tungku + kayu */}
        {[[250, 880, 120], [1150, 886, 124], [420, 940, 92], [980, 944, 96]].map((s, i) => <g key={i} transform={`translate(${s[0]} ${s[1]})`}><path d={`M${-s[2]} 70C${-s[2] * 1.1} ${-s[2] * 0.4} ${-s[2] * 0.5} ${-s[2]} 0 ${-s[2] * 0.95}C${s[2] * 0.7} ${-s[2]} ${s[2] * 1.1} ${-s[2] * 0.2} ${s[2]} 70Z`} fill="#4c4543" /><path d={i % 2 ? `M${-s[2] * 0.9} 50C${-s[2]} -30 ${-s[2] * 0.5} ${-s[2] * 0.8} -10 ${-s[2] * 0.8}` : `M${s[2] * 0.9} 50C${s[2]} -30 ${s[2] * 0.5} ${-s[2] * 0.8} 10 ${-s[2] * 0.8}`} stroke="#ff9a4a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}
        {Array.from({length: 9}, (_, i) => { const x = 370 + i * 82, h = 200 + (i % 3) * 46 + wave(t, 5, i * 0.31) * 28, b = wave(t, 4, i * 0.23) * 24; return <g key={i}><path d={`M${x - 62} 1000C${x - 84} ${1000 - h * 0.45} ${x - 14 + b} ${1000 - h * 0.6} ${x + b} ${1000 - h}C${x + 24 + b} ${1000 - h * 0.62} ${x + 86} ${1000 - h * 0.42} ${x + 62} 1000Z`} fill="#ff6a14" opacity={0.85} /><path d={`M${x - 34} 1000C${x - 44} ${1000 - h * 0.28} ${x - 8 + b * 0.6} ${1000 - h * 0.4} ${x + b * 0.6} ${1000 - h * 0.66}C${x + 14} ${1000 - h * 0.4} ${x + 46} ${1000 - h * 0.28} ${x + 34} 1000Z`} fill="#ffd257" /></g>; })}
        {[[-14, 520, 1010, 420], [10, 880, 1014, 430], [-4, 700, 1040, 520]].map((l, i) => <g key={i} transform={`translate(${l[1]} ${l[2]}) rotate(${l[0]})`}><rect x={-l[3] / 2} y={-24} width={l[3]} height={50} rx={22} fill="#3a2015" /><path d={`M${-l[3] / 2 + 20} -14H${l[3] / 2 - 20}`} stroke="#ff8a3a" strokeWidth={6} opacity={0.6} /><ellipse cx={l[3] / 2 - 8} rx={14} ry={23} fill="#a8683a" /></g>)}
        {/* kawah */}
        <path d={`M${CX - RX} ${CY}C${CX - RX + 20} ${CY + 260} ${CX - 230} ${CY + 390} ${CX} ${CY + 390}C${CX + 230} ${CY + 390} ${CX + RX - 20} ${CY + 260} ${CX + RX} ${CY}Z`} fill="url(#ir)" /><path d={`M${CX - 360} ${CY + 268}Q${CX} ${CY + 440} ${CX + 360} ${CY + 268}Q${CX} ${CY + 400} ${CX - 360} ${CY + 268}Z`} fill="#ff7a2a" opacity={0.6} />
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * (RX - 20)} ${CY - 34}C${CX + s * (RX + 110)} ${CY - 60} ${CX + s * (RX + 110)} ${CY + 60} ${CX + s * (RX - 14)} ${CY + 46}`} stroke="#2b2422" strokeWidth={26} fill="none" />)}
        <ellipse cx={CX} cy={CY} rx={RX + 8} ry={RY + 6} fill="#8d8078" /><ellipse cx={CX} cy={CY + 4} rx={RX - 10} ry={RY - 6} fill="#1a100c" /><ellipse cx={CX} cy={CY + 14} rx={RX - 24} ry={RY - 10} fill="url(#do)" />
        <g clipPath="url(#w)">
          <g stroke="#1a0803" opacity={0.7}>{ARM.map((i) => swirl((i / N) * TAU, 40, rot))}</g><g stroke="#8f4a22" opacity={0.75}>{ARM.map((i) => swirl((i / N) * TAU + 0.3, 22, rot))}</g><g stroke="#e8a468" opacity={0.65}>{ARM.map((i) => swirl((i / N) * TAU + 0.4, 6, rot))}</g>
          {BOB.map((b, i) => { const p = (t * b.k + b.ph) % 1, x = CX + Math.cos(b.a + rot) * b.d * (RX - 50), y = CY + 14 + Math.sin(b.a + rot) * b.d * (RY - 26), s = b.s * Math.min(1, p * 1.6) * (p < 0.85 ? 1 : (1 - p) / 0.15); return <g key={i}><ellipse cx={x} cy={y} rx={s} ry={s * 0.6} fill="#5e2a12" stroke="#c98048" strokeWidth={2.5} /><ellipse cx={x - s * 0.3} cy={y - s * 0.25} rx={s * 0.26} ry={s * 0.14} fill="#ffe0b8" /></g>; })}
          <path d={`M${CX - 380} ${CY - 30}A440 170 0 0 1 ${CX - 60} ${CY - 142}`} stroke="#ffd9b0" strokeWidth={13} fill="none" opacity={0.45} strokeLinecap="round" />
          {/* alur pengayuh */}
          <ellipse cx={px} cy={py + 10} rx={96} ry={34} fill="#1a0803" opacity={0.7} /><path d={(() => { let s = ''; for (let i = 0; i <= 22; i++) { const q = pa - (i / 22) * 1.5; s += `${i ? 'L' : 'M'}${CX + Math.cos(q) * 260} ${CY + 20 + Math.sin(q) * 104}`; } return s; })()} stroke="#1a0803" strokeWidth={36} fill="none" opacity={0.45} strokeLinecap="round" />
          {[0, 1].map((k) => { const p = (6 * t + k / 2) % 1; return <ellipse key={k} cx={px} cy={py + 8} rx={70 + p * 80} ry={24 + p * 30} fill="none" stroke="#d99458" strokeWidth={5} opacity={(1 - p) * 0.6} />; })}
        </g>
        {/* pengayuh */}
        <path d={`M${px - 20} ${py - 130}L${hx - 17} ${hy}H${hx + 17}L${px + 18} ${py - 130}Z`} fill="url(#wd)" /><path d={`M${px - 20} ${py - 136}C${px - 66} ${py - 100} ${px - 62} ${py - 20} ${px - 54} ${py + 12}Q${px} ${py + 32} ${px + 54} ${py + 12}C${px + 62} ${py - 20} ${px + 66} ${py - 100} ${px + 18} ${py - 136}Z`} fill="url(#wd)" /><path d={`M${px - 58} ${py - 34}Q${px - 20} ${py - 54 + wave(t, 2) * 4} ${px + 10} ${py - 36}T${px + 60} ${py - 38}L${px + 54} ${py + 12}Q${px} ${py + 32} ${px - 54} ${py + 12}Z`} fill="#4c1e0c" /><path d={`M${px - 44} ${py - 24}Q${px - 20} ${py - 36} ${px} ${py - 24}`} stroke="#d99458" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* wap + bunga api */}
        {Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1; return <ellipse key={i} cx={CX - 330 + ((i * 173) % 660) + Math.sin(p * 6 + i) * 50} cy={CY - 40 - p * 460} rx={90 + p * 120} ry={80 + p * 90} fill="url(#st)" opacity={Math.sin(p * Math.PI) * 0.8} />; })}
        {spk.map((s, i) => { const p = (t * s.k + s.ph) % 1; return <circle key={i} cx={s.x + s.d * p + Math.sin(p * 8 + i) * 16} cy={960 - p * 760} r={s.s * Math.sin(p * Math.PI)} fill={i % 2 ? '#ffb04a' : '#ffe08a'} opacity={s.x > 330 && s.x < 1070 ? 0 : 0.95} />; })}
      </svg>
    </AbsoluteFill>
  );
};
