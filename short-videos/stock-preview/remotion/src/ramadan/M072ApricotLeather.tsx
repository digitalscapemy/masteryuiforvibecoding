import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Helaian qamar al-din (kulit aprikot) lut cahaya berkibar di jemuran halaman Damsyik. */
const SHEETS = [{x: 90, w: 330, y: 128, h: 440, z: 0, c: 0}, {x: 700, w: 300, y: 142, h: 420, z: 0, c: 1}, {x: 1300, w: 320, y: 130, h: 450, z: 0, c: 0}, {x: 330, w: 460, y: 66, h: 610, z: 1, c: 1}, {x: 905, w: 480, y: 80, h: 640, z: 1, c: 0}, {x: 1480, w: 470, y: 66, h: 600, z: 1, c: 1}];
const BUB = (() => { const r = mulberry32(12); return Array.from({length: 40}, () => ({x: r(), y: r(), s: 3 + r() * 8})); })();
const LEAF = (() => { const r = mulberry32(22); return Array.from({length: 60}, () => ({x: r() * W, y: 720 + r() * 360, a: r() * 360, s: 1 + r() * 1.5, ph: r()})); })();
const rope = (y: number, sag: number) => (x: number) => y + sag * Math.sin((x / W) * Math.PI);

const Sheet: React.FC<{s: (typeof SHEETS)[0]; i: number; t: number}> = ({s, i, t}) => {
  const n = 20, m = 14, R = rope(s.y, s.z ? 34 : 22), amp = s.z ? 40 : 26;
  const P = (u: number, v: number) => { const ph = u * 0.9 - v * 0.55 + i * 0.31, k = v * v; return [s.x + u * s.w + wave(t, 1, i * 0.31 + v * 0.2) * amp * 1.1 * k + wave(t, 2, ph) * 9 * v, R(s.x + u * s.w) + v * s.h - Math.abs(wave(t, 1, i * 0.31 + v * 0.2)) * 14 * k + wave(t, 2, ph) * amp * 0.5 * k]; };
  let out = ''; for (let a = 0; a <= n; a++) { const p = P(a / n, 0); out += `${a ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } for (let b = 1; b <= m; b++) { const p = P(1, b / m); out += `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } for (let a = n - 1; a >= 0; a--) { const p = P(a / n, 1); out += `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } for (let b = m - 1; b > 0; b--) { const p = P(0, b / m); out += `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } out += 'Z';
  return (<g>
    <path d={out} fill={`url(#s${s.c})`} opacity={s.z ? 0.93 : 0.8} />
    {Array.from({length: 10}, (_, k) => { const u0 = k / 10, u1 = (k + 1) / 10; let d = ''; for (let b = 0; b <= m; b++) { const p = P(u0, b / m); d += `${b ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } for (let b = m; b >= 0; b--) { const p = P(u1, b / m); d += `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } const l = wave(t, 2, u0 * 0.9 + i * 0.31 - 0.1) + 0.5 * Math.sin(k * 1.9 + i); return <path key={k} d={d + 'Z'} fill={l > 0 ? '#fff2b8' : '#a82f08'} opacity={Math.abs(l) * 0.15} />; })}
    {BUB.map((b, k) => { const p = P(0.04 + b.x * 0.92, 0.05 + b.y * 0.9); return <ellipse key={k} cx={p[0]} cy={p[1]} rx={b.s} ry={b.s * 0.8} fill={k % 2 ? '#ffe9a0' : '#c4480c'} opacity={0.3} />; })}
    <path d={out} fill="none" stroke="#ffd98a" strokeWidth={s.z ? 5 : 3} opacity={0.75} />
    {[0.06, 0.36, 0.66, 0.94].map((u, k) => { const p = P(u, 0); return <g key={k} transform={`translate(${p[0]} ${p[1]}) scale(${s.z ? 1 : 0.75})`}><rect x={-9} y={-24} width={18} height={56} rx={5} fill="#a8703c" /><rect x={-9} y={-24} width={7} height={56} rx={3} fill="#dba76a" /><rect x={-10} y={-4} width={20} height={7} fill="#6d5a48" /></g>; })}
  </g>);
};

export const M072ApricotLeather: React.FC = () => {
  const t = useT();
  const ropeP = (y: number, g: number) => { const R = rope(y, g); return `M-10 ${R(0)}Q960 ${y + g * 2} 1930 ${R(W)}`; };
  return (
    <AbsoluteFill style={{background: '#8fd0ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b4e0" /><stop offset="0.65" stopColor="#c9ecf0" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.2" stopColor="#fff3b8" stopOpacity="0.8" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></radialGradient>
          <linearGradient id="s0" x1="0.1" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#ffb52e" /><stop offset="0.5" stopColor="#ff8a1c" /><stop offset="1" stopColor="#e8580c" /></linearGradient>
          <linearGradient id="s1" x1="0.8" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#ffcf52" /><stop offset="0.5" stopColor="#ff9d26" /><stop offset="1" stopColor="#ee6a12" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbeed6" /><stop offset="1" stopColor="#e6cda4" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" /><circle cx={850} cy={300} r={620} fill="url(#sun)" />
        {/* dinding halaman ablaq */}
        <path d="M0 330H210V770H0ZM1650 300H1920V770H1650Z" fill="#e9d3ae" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${372 + i * 84}H210V${410 + i * 84}H0ZM1650 ${340 + i * 88}H1920V${380 + i * 88}H1650Z`} fill="#8a7a70" opacity={0.75} />)}
        <path d="M44 770V560Q44 470 105 450Q166 470 166 560V770ZM1720 770V540Q1720 450 1786 428Q1852 450 1852 540V770Z" fill="#4a6a74" />
        <g opacity={0.9}>{[[120, 340, 1], [1800, 306, 1.1], [980, 640, 0.9]].map((c, i) => <g key={i} transform={`translate(${c[0]} ${c[1]}) scale(${c[2]})`}>{Array.from({length: 26}, (_, k) => <ellipse key={k} cx={Math.sin(k * 2.4) * (10 + k * 4.4)} cy={-20 + Math.cos(k * 2.4) * (6 + k * 2.2) + wave(t, 1, k * 0.09) * 4} rx={26} ry={15} transform={`rotate(${k * 40} ${Math.sin(k * 2.4) * (10 + k * 4.4)} ${-20 + Math.cos(k * 2.4) * (6 + k * 2.2)})`} fill={['#4f9a4c', '#6fb457', '#37803f'][k % 3]} />)}</g>)}</g>
        <path d={ropeP(128, 11)} stroke="#8a6a48" strokeWidth={5} fill="none" />
        {SHEETS.filter((s) => !s.z).map((s, i) => <Sheet key={i} s={s} i={i} t={t} />)}
        <path d={ropeP(66, 17)} stroke="#7a5a3a" strokeWidth={8} fill="none" />
        {SHEETS.filter((s) => s.z).map((s, i) => <Sheet key={i} s={{...s, y: 66}} i={i + 3} t={t} />)}
        {/* para batu depan: ruang teks */}
        <path d={`M0 770H${W}V${H}H0Z`} fill="url(#wl)" /><path d="M0 770H1920V792H0Z" fill="#fff8e8" /><path d="M0 792H1920V802H0Z" fill="#c9a878" opacity={0.6} />
        {SHEETS.filter((s) => s.z).map((s, i) => { const sw = wave(t, 1, (i + 3) * 0.31 + 0.2) * 44; return <path key={i} d={`M${s.x + 40 + sw * 0.6} 802H${s.x + s.w + 30 + sw * 0.6}L${s.x + s.w + 130 + sw} 960Q${s.x + s.w * 0.6 + 100 + sw} ${990 + wave(t, 2, i * 0.3) * 12} ${s.x + 130 + sw} 960Z`} fill="#ff9a30" opacity={0.26} />; })}
        {LEAF.filter((l) => l.x < 260 || l.x > 1690).map((l, i) => <ellipse key={i} cx={l.x + wave(t, 1, l.ph) * 14} cy={Math.max(812, l.y) + wave(t, 1, l.ph + 0.2) * 5} rx={15 * l.s} ry={7 * l.s} transform={`rotate(${l.a} ${l.x} ${l.y})`} fill="#9a7a50" opacity={0.16} />)}
        {/* aprikot */}
        {[[1640, 940, 62, 0], [1752, 968, 68, 1], [1690, 868, 56, 2], [1838, 912, 58, 0]].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]})`}><ellipse cx={14} cy={p[2] * 0.92} rx={p[2] * 1.05} ry={12} fill="#9a7040" opacity={0.4} /><circle r={p[2]} fill="#f28a1e" /><path d={`M${-p[2] * 0.7} ${-p[2] * 0.7}A${p[2]} ${p[2]} 0 0 0 ${-p[2] * 0.2} ${p[2] * 0.98}Q${p[2] * 0.5} 0 ${p[2] * 0.12} ${-p[2] * 0.96}Z`} fill="#ffb547" /><path d={`M${p[2] * 0.12} ${-p[2] * 0.94}Q${p[2] * 0.5} 0 ${-p[2] * 0.16} ${p[2] * 0.96}`} stroke="#d9640f" strokeWidth={5} fill="none" /><ellipse cx={-p[2] * 0.45} cy={-p[2] * 0.36} rx={11} ry={17} fill="#fff" opacity={0.55} transform={`rotate(30 ${-p[2] * 0.45} ${-p[2] * 0.36})`} />{p[3] === 1 && <path d={`M8 ${-p[2]}C30 -110 80 -106 92 -84C70 -66 30 -62 8 ${-p[2]}Z`} fill="#5b9c45" />}</g>)}
        <circle cx={0} cy={0} r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
