import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botani cat air: gelang sulur berduri mengepung beri bercahaya (data); pepijat merah mengelilingi dan berpatah balik. */
const X = 690, Y = 540, R = mulberry32(272);
const wash = (seed: number, cx: number, cy: number, rx: number, ry: number, j: number) => { const r = mulberry32(seed), n = 24, p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = 1 + (r() - 0.5) * j * 2; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); let d = `M${(p[0][0] + p[n - 1][0]) / 2} ${(p[0][1] + p[n - 1][1]) / 2}`; p.forEach((q, i) => { const m = p[(i + 1) % n]; d += `Q${q[0].toFixed(0)} ${q[1].toFixed(0)} ${((q[0] + m[0]) / 2).toFixed(0)} ${((q[1] + m[1]) / 2).toFixed(0)}`; }); return d + 'Z'; };
const VINE = [{r: 270, k: 5, a: 26, p: 0, w: 21, c: '#6f7a3a', d: 1}, {r: 284, k: 7, a: 22, p: 0.3, w: 17, c: '#8a5a48', d: -1}, {r: 262, k: 4, a: 34, p: 0.6, w: 14, c: '#4f7a48', d: 1}];
const at = (v: typeof VINE[0], a: number, t: number) => { const r = v.r + v.a * Math.sin(v.k * a + TAU * v.p + TAU * v.d * t) + 7 * Math.sin(3 * a - TAU * t); return [X + Math.cos(a) * r, Y + Math.sin(a) * r]; };
const THORN = VINE.flatMap((v, j) => Array.from({length: 25 - j * 3}, (_, i) => ({v, a: ((i + R() * 0.5) / (25 - j * 3)) * TAU, s: R() > 0.45 ? 1 : -1, l: 30 + R() * 20})));
const LEAF = Array.from({length: 26}, (_, i) => ({v: VINE[i % 3], a: ((i + R() * 0.6) / 26) * TAU, s: R() > 0.35 ? 1 : -1, z: 0.6 + R() * 0.55, c: Math.floor(R() * 4), p: R()}));
const LC = ['#6f9a4c', '#4f8455', '#96b45c', '#c98a4a'];
const DR = Array.from({length: 13}, (_, i) => { const r = i === 0 ? 0 : i < 6 ? 38 : 66, a = i < 6 ? (i / 5) * TAU : (i / 7) * TAU + 0.3; return {x: Math.cos(a) * r, y: Math.sin(a) * r * 1.05}; }).sort((a, b) => b.x ** 2 + b.y ** 2 - a.x ** 2 - a.y ** 2);
const BUG = Array.from({length: 7}, (_, i) => ({a: (i / 7) * TAU + 0.3 * R(), p: R(), k: i % 2 ? 2 : 1, s: 0.75 + R() * 0.35}));

export const Y272BrambleRing: React.FC = () => {
  const t = useT(), g = 0.8 + 0.2 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#fbf6e9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#ffd9e6" /><stop offset="0.4" stopColor="#ff9fbf" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9fbf" stopOpacity="0" /></radialGradient><radialGradient id="br" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd3e0" /><stop offset="0.4" stopColor="#e8446f" /><stop offset="1" stopColor="#8f1440" /></radialGradient></defs>
        <rect width={W} height={H} fill="#fbf6e9" />
        {[['#dfe9c4', X - 60, Y - 40, 560, 420, 1], ['#f6dfc9', X + 160, Y + 130, 520, 330, 2], ['#cfe0cf', X - 240, Y + 210, 420, 260, 3], ['#f3e6bb', 1560, 300, 380, 230, 4], ['#dfe9d6', 1640, 860, 420, 220, 5]].map(([c, x, y, a, b, s]) => <path key={s as number} d={wash(s as number, x as number, y as number, a as number, b as number, 0.13)} fill={c as string} opacity={0.5} />)}
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 433) % 1920} cy={(i * 251) % 1080} r={2 + (i % 5) * 2} fill={['#96b45c', '#e8a0a8', '#d9b46a'][i % 3]} opacity={0.2} />)}
        <circle cx={X} cy={Y} r={250} fill="url(#gl)" opacity={0.75 * g} />
        {/* bayang gelang */}
        <circle cx={X + 14} cy={Y + 22} r={276} fill="none" stroke="#6b6a4a" strokeWidth={62} opacity={0.14} />
        {/* beri */}
        <g transform={`translate(${X} ${Y + 10}) scale(${1 + 0.035 * wave(t, 2)})`}><path d="M0 -84C-6 -130 -26 -160 -58 -172" stroke="#5f7a3c" strokeWidth={11} fill="none" strokeLinecap="round" />{DR.map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y})`}><circle r={33} fill="url(#br)" /><circle r={33} fill="none" stroke="#8f1440" strokeWidth={2.4} opacity={0.5} /><rect x={-13} y={-13} width={11} height={11} rx={2} fill="#fff" opacity={0.85} /><rect x={2} y={2} width={9} height={9} rx={2} fill="#fff" opacity={0.3 + 0.5 * Math.max(0, wave(t, 2, i * 0.13))} /></g>)}{[-64, -30, 0, 30, 64].map((a) => <path key={a} transform={`translate(0 -78) rotate(${a})`} d="M0 6C-15 -12 -12 -40 0 -58C12 -40 15 -12 0 6Z" fill="#6f9a4c" stroke="#4a6a34" strokeWidth={2.4} />)}</g>
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={X} cy={Y} r={110 + 100 * u} fill="none" stroke="#ff9fbf" strokeWidth={6 * (1 - u)} opacity={(1 - u) * 0.6} />; })}
        {/* sulur + duri + daun */}
        {VINE.map((v, j) => { const p = Array.from({length: 121}, (_, i) => at(v, (i / 120) * TAU, t)); const d = 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'; return <g key={j} fill="none" strokeLinejoin="round"><path d={d} stroke={v.c} strokeWidth={v.w} opacity={0.88} /><path d={d} stroke="#fff6dc" strokeWidth={v.w * 0.24} opacity={0.42} transform="translate(-3 -4)" /><path d={d} stroke="#3a3420" strokeWidth={v.w * 0.16} opacity={0.35} transform="translate(4 6)" />
          {THORN.filter((h) => h.v === v).map((h, i) => { const a = at(v, h.a, t), b = at(v, h.a + 0.02, t), n = Math.atan2(b[1] - a[1], b[0] - a[0]) + (Math.PI / 2) * h.s, tx = n + Math.PI / 2, w = 11; return <path key={i} d={`M${a[0] + Math.cos(tx) * w} ${a[1] + Math.sin(tx) * w}Q${a[0] + Math.cos(n) * h.l * 0.4} ${a[1] + Math.sin(n) * h.l * 0.4} ${a[0] + Math.cos(n) * h.l + Math.cos(tx) * 7} ${a[1] + Math.sin(n) * h.l + Math.sin(tx) * 7}Q${a[0] + Math.cos(n) * h.l * 0.3 - Math.cos(tx) * 5} ${a[1] + Math.sin(n) * h.l * 0.3 - Math.sin(tx) * 5} ${a[0] - Math.cos(tx) * w} ${a[1] - Math.sin(tx) * w}Z`} fill={j === 1 ? '#a8463c' : '#8f4a3a'} stroke="#5c2a24" strokeWidth={1.6} />; })}</g>; })}
        {LEAF.map((l, i) => { const a = at(l.v, l.a, t), n = (Math.atan2(a[1] - Y, a[0] - X) * 180) / Math.PI + (l.s < 0 ? 180 : 0) + 90 + 26 * Math.sin(i * 5) + 5 * wave(t, 2, l.p); return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${n}) scale(${l.z * (l.s < 0 ? 0.62 : 1)})`}><path d="M0 0C-34 -12 -48 -46 -34 -70L-28 -62C-30 -84 -16 -108 0 -122C16 -108 30 -84 28 -62L34 -70C48 -46 34 -12 0 0Z" fill={LC[l.c]} opacity={0.85} /><path d="M0 0V-108M0 -26L-24 -46M0 -26L24 -46M0 -56L-19 -76M0 -56L19 -76" stroke="#f4f3d4" strokeWidth={3} opacity={0.65} fill="none" /></g>; })}
        {/* bunga beri putih */}
        {[0.5, 2.3, 4.4].map((q, i) => { const a = at(VINE[i], q, t); return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${i * 40 + 6 * wave(t, 1, i * 0.3)})`}>{[0, 72, 144, 216, 288].map((k) => <ellipse key={k} cy={-24} rx={15} ry={21} transform={`rotate(${k})`} fill="#fffaf5" stroke="#e8b8c4" strokeWidth={2} />)}<circle r={11} fill="#f2c14e" /></g>; })}
        {/* pepijat datang dan berpatah balik */}
        {BUG.map((b, i) => { const u = (t * b.k + b.p) % 1, f = u < 0.45 ? u / 0.45 : u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45, an = b.a + 0.22 * Math.sin(u * TAU), r = 368 + (1 - f) * 620, x = X + Math.cos(an) * r, y = Y + Math.sin(an) * r, tr = u < 0.45 ? 0 : u < 0.55 ? (u - 0.45) / 0.1 : 1, l = TAU * t * 18 + i; return <g key={i} transform={`translate(${x} ${y}) rotate(${(an * 180) / Math.PI + 180 + 180 * tr}) scale(${b.s})`} opacity={Math.min(1, f * 6)}>{[-1, 1].map((s) => [-18, 0, 18].map((q, k) => <path key={`${s}${k}`} d={`M${q} ${s * 14}q${-4 + 6 * Math.sin(l + k * 2 + s)} ${s * 12} ${-10 + 9 * Math.sin(l + k * 2 + s)} ${s * 22}`} stroke="#3f1a20" strokeWidth={4.5} fill="none" strokeLinecap="round" />))}<ellipse rx={34} ry={22} fill="#d2473c" opacity={0.9} /><ellipse cx={-4} cy={-6} rx={22} ry={9} fill="#f08a70" opacity={0.6} /><path d="M-33 0H30" stroke="#3f1a20" strokeWidth={3.4} /><path d="M30 -12C48 -13 48 13 30 12Z" fill="#3f1a20" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
