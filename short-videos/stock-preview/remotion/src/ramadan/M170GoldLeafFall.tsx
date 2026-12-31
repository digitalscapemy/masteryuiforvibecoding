import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kepingan daun emas melayang turun dan melekat pada kubah kecil; tampalan berkilat ketika mendarat. */
const CX = 1310, BY = 850, R = 300, NR = 9;
const prof = (v: number) => { // v 0 bawah .. 1 puncak (kubah bawang)
  const r = v < 0.32 ? 1 + 0.13 * Math.sin((v / 0.32) * Math.PI * 0.72) : Math.max(0, (1 + 0.13 * Math.sin(0.72 * Math.PI)) * Math.pow(1 - (v - 0.32) / 0.68, 0.62 + 0.34 * ((v - 0.32) / 0.68)));
  return r * R * 0.94;
};
const Yv = (v: number) => BY - 40 - v * 500;
const pt = (v: number, a: number) => [CX + Math.sin(a) * prof(v), Yv(v) + Math.cos(a) * prof(v) * 0.11];
const PATCH = (() => { const r = mulberry32(3), o: {v: number; a: number; dv: number; da: number; c: number; j: number[]; p: number}[] = []; for (let j = 0; j < NR; j++) for (let i = 0; i < 12; i++) o.push({v: j / NR, a: -1.62 + (i + (j % 2) * 0.5) * 0.27, dv: 1 / NR + 0.022, da: 0.31, c: r(), j: [r(), r(), r(), r()].map((q) => (q - 0.5) * 0.03), p: r()}); return o; })();
const FALL = (() => { const r = mulberry32(9); return Array.from({length: 15}, (_, i) => { const m = PATCH[Math.floor(12 + r() * 72)]; const a = Math.max(-1.1, Math.min(1.1, m.a + 0.13)); return {v: m.v + 0.06, a, ph: i / 15, k: 2 + Math.floor(r() * 3), dx: (r() - 0.5) * 560, w: 1 + Math.floor(r() * 2), f: r() * TAU, s: 0.8 + r() * 0.4}; }); })();
const DUST = (() => { const r = mulberry32(29); return Array.from({length: 60}, () => ({x: r() * W, p: r(), s: 1 + r() * 3.4, k: 1 + Math.floor(r() * 2), d: r() * TAU})); })();

export const M170GoldLeafFall: React.FC = () => {
  const t = useT();
  const sil = 'M' + Array.from({length: 41}, (_, i) => { const v = i / 40; return `${(CX - prof(v)).toFixed(1)} ${Yv(v).toFixed(1)}`; }).join('L') + 'L' + Array.from({length: 41}, (_, i) => { const v = 1 - i / 40; return `${(CX + prof(v)).toFixed(1)} ${Yv(v).toFixed(1)}`; }).join('L') + `A${prof(0)} ${prof(0) * 0.11} 0 0 1 ${CX - prof(0)} ${Yv(0)}Z`;
  return (
    <AbsoluteFill style={{background: '#0f3b33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.68" cy="0.5" r="0.85"><stop offset="0" stopColor="#3c8a74" /><stop offset="0.45" stopColor="#1c5a4c" /><stop offset="1" stopColor="#082620" /></radialGradient>
          <linearGradient id="sh" gradientUnits="userSpaceOnUse" x1={CX - R * 1.1} y1="0" x2={CX + R * 1.1} y2="0"><stop offset="0" stopColor="#4a2a04" stopOpacity="0.55" /><stop offset="0.24" stopColor="#fff3c0" stopOpacity="0.28" /><stop offset="0.38" stopColor="#fffbe6" stopOpacity="0.62" /><stop offset="0.55" stopColor="#d99a22" stopOpacity="0.05" /><stop offset="0.85" stopColor="#4a2a04" stopOpacity="0.55" /><stop offset="1" stopColor="#7a5010" stopOpacity="0.35" /></linearGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6cc" /><stop offset="0.45" stopColor="#f0c04a" /><stop offset="1" stopColor="#b07a16" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d8a80" /><stop offset="0.35" stopColor="#f3f1e2" /><stop offset="1" stopColor="#46645b" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#c8dcd2" stopOpacity="0.28" /><stop offset="1" stopColor="#c8dcd2" stopOpacity="0" /></radialGradient>
          <radialGradient id="gs"><stop offset="0.3" stopColor="#031410" stopOpacity="0.7" /><stop offset="1" stopColor="#031410" stopOpacity="0" /></radialGradient>
          <clipPath id="d"><path d={sil} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={520} r={660} fill="url(#fl)" />
        <path d={`M0 960H${W}V1080H0Z`} fill="#07211b" opacity={0.55} /><ellipse cx={CX} cy={1004} rx={560} ry={64} fill="url(#gs)" />
        {/* tapak */}
        <path d={`M${CX - 330} 940H${CX + 330}V1000A330 34 0 0 1 ${CX - 330} 1000Z`} fill="url(#st)" /><ellipse cx={CX} cy={940} rx={330} ry={34} fill="#e9ecdf" />
        <path d={`M${CX - 262} ${BY - 40}V934A262 28 0 0 0 ${CX + 262} 934V${BY - 40}Z`} fill="url(#st)" />
        {Array.from({length: 13}, (_, i) => { const a = -1.4 + (i * 2.8) / 12, x = CX + Math.sin(a) * 262, w = 13 * Math.cos(a) + 1.5, y = 926 + Math.cos(a) * 26; return <path key={i} d={`M${x - w} ${y}V${y - 46}C${x - w} ${y - 66} ${x} ${y - 78} ${x} ${y - 78}C${x} ${y - 78} ${x + w} ${y - 66} ${x + w} ${y - 46}V${y}Z`} fill="#14443a" />; })}
        <path d={`M${CX - 306} ${BY - 48}V${BY - 24}A306 34 0 0 0 ${CX + 306} ${BY - 24}V${BY - 48}Z`} fill="url(#st)" /><ellipse cx={CX} cy={BY - 48} rx={306} ry={34} fill="#dfe5d8" />
        {/* kubah */}
        <path d={sil} fill="#8a3b1c" />
        <g clipPath="url(#d)">
          {PATCH.map((p, i) => { const c = [[p.v + p.j[0], p.a], [p.v + p.j[1], p.a + p.da], [p.v + p.dv + p.j[2], p.a + p.da], [p.v + p.dv + p.j[3], p.a]].map(([v, a]) => pt(Math.max(-0.05, Math.min(1, v)), Math.max(-1.57, Math.min(1.57, a)))); const near = FALL.reduce((m, f) => (Math.abs(f.v - p.v - 0.06) < 0.05 && Math.abs(f.a - p.a - 0.13) < 0.15 ? Math.max(m, pulse(t, (f.ph + 0.8) % 1, 0.045)) : m), 0), sh = Math.max(0, wave(t, 1, p.p + p.a * 0.2)); return <path key={i} d={`M${c.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`} fill={`hsl(${42 + p.c * 6} ${78 + p.c * 14}% ${48 + p.c * 12 + sh * 6 + near * 28}%)`} stroke="#a36a12" strokeWidth={1.6} strokeOpacity={0.55} />; })}
          <path d={sil} fill="url(#sh)" />
        </g>
        <path d={`M${CX - 7} ${Yv(1) + 12}V${Yv(1) - 46}H${CX + 7}V${Yv(1) + 12}Z`} fill="url(#lf)" /><circle cx={CX} cy={Yv(1) - 34} r={17} fill="url(#lf)" /><circle cx={CX} cy={Yv(1) - 62} r={10} fill="url(#lf)" /><path d={`M${CX + 12} ${Yv(1) - 124}A29 29 0 1 0 ${CX + 25} ${Yv(1) - 86}A23 23 0 1 1 ${CX + 12} ${Yv(1) - 124}Z`} fill="url(#lf)" />
        {/* kepingan jatuh */}
        {FALL.map((f, i) => { const p = (t - f.ph + 1) % 1, q = Math.min(1, p / 0.8), [tx, ty] = pt(f.v, f.a), e = 1 - q, x = tx + f.dx * e + Math.sin(q * TAU * f.w + f.f) * 90 * e, y = -90 + (ty + 90) * (q * 0.55 + 0.45 * q * q), flip = Math.cos(q * Math.PI * f.k * 2) * e + (1 - e), rot = Math.sin(q * TAU * f.w + f.f) * 46 * e + f.a * 16; const o = p > 0.8 ? 1 - (p - 0.8) / 0.08 : 1; if (o <= 0) return null; const k = 34 * f.s; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${(p > 0.8 ? Math.cos(f.a) : 1)} ${flip})`} opacity={Math.max(0, o)}>
            <path d={`M${-k} ${-k}C${-k * 0.3} ${-k * 1.12} ${k * 0.4} ${-k * 0.9} ${k} ${-k * 1.04}C${k * 0.92} ${-k * 0.3} ${k * 1.1} ${k * 0.4} ${k * 0.97} ${k}C${k * 0.3} ${k * 0.9} ${-k * 0.4} ${k * 1.12} ${-k * 1.02} ${k * 0.96}C${-k * 0.9} ${k * 0.3} ${-k * 1.08} ${-k * 0.4} ${-k} ${-k}Z`} fill={flip > 0 ? 'url(#lf)' : '#c98f22'} />
            <path d={`M${-k * 0.7} ${-k * 0.2}L${-k * 0.1} ${-k * 0.5}L${k * 0.6} ${k * 0.1}M${-k * 0.3} ${k * 0.6}L${k * 0.2} ${k * 0.2}`} stroke="#fffbe0" strokeWidth={2.5} strokeOpacity={0.6} fill="none" />
          </g>); })}
        {DUST.map((d, i) => { const p = (t * d.k + d.p) % 1; return <circle key={i} cx={d.x + Math.sin(p * TAU + d.d) * 30} cy={-20 + p * 1120} r={d.s} fill="#ffe08a" opacity={0.6 * Math.sin(Math.PI * p) * (0.6 + 0.4 * Math.sin(p * 40 + d.d))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
