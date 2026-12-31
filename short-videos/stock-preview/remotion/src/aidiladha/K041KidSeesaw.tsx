import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Claymation: dua anak kambing di atas jongkang-jongket; papan naik turun, telinga melambung, badan mengempis bila mendarat. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const Bl: React.FC<{x: number; y: number; r: number; g: string; ry?: number; a?: number}> = ({x, y, r, g, ry = r, a = 0}) => <ellipse cx={f1(x)} cy={f1(y)} rx={f1(r)} ry={f1(ry)} fill={`url(#${g})`} transform={a ? `rotate(${f1(a)} ${f1(x)} ${f1(y)})` : undefined} />;
const Kid: React.FC<{b: string; m: string; h: string; t: number; vy: number; sq: number; ph: number}> = ({b, m, h, t, vy, sq, ph}) => {
  const ear = -vy * 46, bl = 1 - 0.92 * Math.max(pulse(t, 0.17 + ph, 0.011), pulse(t, 0.61 + ph, 0.011));
  return (
    <g transform={`scale(${1 + sq * 0.09} ${1 - sq * 0.11})`}>
      {/* badan duduk */}
      <Bl x={0} y={-96} r={96} ry={104} g={b} /><Bl x={-58} y={-26} r={46} ry={32} g={b} /><Bl x={58} y={-26} r={46} ry={32} g={b} /><Bl x={-74} y={-10} r={28} ry={19} g="hf" /><Bl x={74} y={-10} r={28} ry={19} g="hf" /><Bl x={0} y={-80} r={58} ry={62} g={m} />
      {[-1, 1].map((s) => <g key={s}><path d={tube([[s * 74, -132], [s * 60, -86], [s * 22, -50]], [40, 34, 30])} fill={`url(#${b})`} /><Bl x={s * 20} y={-46} r={20} ry={16} g="hf" /></g>)}
      <path d="M0 -44V6" stroke="#8a5a34" strokeWidth={15} strokeLinecap="round" />
      <g transform={`translate(0 ${-236 + vy * 7}) rotate(${wave(t, 2, ph) * 4})`}>
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><g transform={`rotate(${f1(18 + ear)} 74 -4)`}><Bl x={128} y={2} r={62} ry={29} g={h} /><ellipse cx={132} cy={5} rx={40} ry={15} fill="#ffb3a8" /></g><path d={tube([[28, -70], [36, -104], [58, -130]], [28, 23, 9])} fill="url(#hr)" /></g>)}
        <Bl x={0} y={0} r={92} ry={90} g={h} /><Bl x={0} y={44} r={56} ry={40} g={m} /><path d="M-15 32q8 -9 15 2q7 -11 15 -2" stroke="#7a4030" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M-20 52Q0 ${70 + Math.max(0, -vy) * 22} 20 52${Math.abs(vy) > 0.4 ? 'Z' : ''}`} fill={Math.abs(vy) > 0.4 ? '#b8453c' : 'none'} stroke="#7a4030" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 42} -10) scale(1 ${bl})`}><circle r={18} fill="#1b1016" /><circle cx={-5} cy={-6} r={6.4} fill="#fff" /><circle cx={6} cy={6} r={2.8} fill="#fff" opacity={0.8} /></g>)}{[-1, 1].map((s) => <ellipse key={s} cx={s * 68} cy={26} rx={16} ry={10} fill="#ff8f8a" opacity={0.6} />)}
        <Bl x={0} y={-82} r={30} ry={22} g={m} /><Bl x={-20} y={-74} r={20} ry={15} g={m} /><Bl x={20} y={-74} r={20} ry={15} g={m} />
      </g>
    </g>
  );
};
export const K041KidSeesaw: React.FC = () => {
  const t = useT(), P = {x: 960, y: 776}, k = 3, s = Math.sin(TAU * k * t), a = Math.sign(s) * Math.abs(s) ** 0.82 * 13.5, v = Math.cos(TAU * k * t), L = 470, hit = (c: number) => Math.max(0, Math.sin(TAU * k * t) * c) ** 10;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['wh', '#ffffff', '#f7ecdc', '#cfb59c'], ['br', '#d99a6a', '#a8683f', '#6b3c22'], ['cr', '#fffaf0', '#f3dfc4', '#cba784'], ['hf', '#7a5a4e', '#4b342d', '#2a1a16'], ['hr', '#f3e0bd', '#c9a878', '#8d6c46'], ['gn', '#c8ec8a', '#7fc05a', '#4a8f3f'], ['yl', '#fff0a0', '#ffc93c', '#d98f1c'], ['pp', '#d9b9ff', '#a67ff0', '#6b48b8'], ['pk', '#ffc9da', '#ff8fb3', '#c9557f']].map(([id, x, y, z]) => <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85"><stop offset="0" stopColor={x} /><stop offset=".55" stopColor={y} /><stop offset="1" stopColor={z} /></radialGradient>)}
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b79cf0" /><stop offset="1" stopColor="#f6d9ee" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#2c5a2c" stopOpacity=".6" /><stop offset="1" stopColor="#2c5a2c" stopOpacity="0" /></radialGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe07a" /><stop offset=".4" stopColor="#ffc03c" /><stop offset="1" stopColor="#c97f14" /></linearGradient>
          <pattern id="cl" width="260" height="200" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 71) % 260} ${(i * 47) % 200}q10 -7 22 -2`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.13} strokeLinecap="round" />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <Bl x={1640} y={210} r={104} g="yl" />{Array.from({length: 12}, (_, i) => { const q = (i / 12) * TAU + t * TAU / 12, r = 140 + 7 * wave(t, 3, i / 2); return <Bl key={i} x={1640 + Math.cos(q) * r} y={210 + Math.sin(q) * r} r={18} ry={11} g="yl" a={(q * 360) / TAU} />; })}
        {[0, 1, 2].map((i) => { const x = ((i * 0.37 + t) % 1) * 2500 - 300, y = 170 + i * 84; return <g key={i} transform={`translate(${x} ${y}) scale(${1.1 - i * 0.18})`}>{[[-92, 10, 46], [-40, -16, 62], [26, -24, 66], [88, 4, 48], [0, 20, 64]].map(([a1, b1, r], j) => <Bl key={j} x={a1} y={b1} r={r} g="wh" />)}</g>; })}
        <ellipse cx={330} cy={900} rx={720} ry={250} fill="url(#gn)" /><ellipse cx={1560} cy={910} rx={780} ry={270} fill="url(#gn)" /><ellipse cx={960} cy={1120} rx={1500} ry={300} fill="url(#gn)" />
        {[[150, 640, 1], [1800, 640, 1.15], [320, 690, 0.7]].map(([x, y, z], i) => <g key={i} transform={`translate(${x} ${y}) scale(${z}) rotate(${wave(t, 1, i * 0.3) * 1.6})`}><path d={tube([[0, 120], [-4, 30], [0, -20]], [40, 30, 26])} fill="url(#br)" />{[[-60, -60, 66], [54, -70, 70], [0, -130, 78], [0, -50, 74]].map(([a1, b1, r], j) => <Bl key={j} x={a1} y={b1} r={r} g={i === 1 ? 'pk' : 'gn'} />)}</g>)}
        <ellipse cx={P.x} cy={952} rx={620} ry={46} fill="url(#sh)" />
        {/* tumpuan */}
        <path d={`M${P.x} ${P.y - 10}C${P.x + 34} ${P.y - 10} ${P.x + 110} 900 ${P.x + 132} 942C${P.x + 60} 966 ${P.x - 60} 966 ${P.x - 132} 942C${P.x - 110} 900 ${P.x - 34} ${P.y - 10} ${P.x} ${P.y - 10}Z`} fill="url(#pp)" />
        <g transform={`translate(${P.x} ${P.y}) rotate(${f1(a)})`}>
          <rect x={-620} y={-28} width={1240} height={48} rx={24} fill="url(#pl)" /><path d="M-590 -16H590" stroke="#fff3c4" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          {[-1, 1].map((c) => <g key={c} transform={`translate(${c * L} -26) rotate(${f1(-a * 0.55)})`}><Kid b={c < 0 ? 'cr' : 'br'} m={c < 0 ? 'wh' : 'cr'} h={c < 0 ? 'cr' : 'br'} t={t} vy={v * c * -1} sq={hit(c)} ph={c < 0 ? 0 : 0.3} /></g>)}
          <Bl x={0} y={-4} r={34} g="pk" /><Bl x={0} y={-4} r={13} g="wh" />
        </g>
        {/* debu ketika mendarat */}
        {[-1, 1].map((c) => { const u = ((k * t - (c > 0 ? 0.25 : 0.75) + 1) % 1) / 0.42; return u < 1 ? [0, 1, 2, 3, 4].map((i) => <Bl key={c + '-' + i} x={P.x + c * 600 + (i - 2) * (26 + u * 54)} y={938 - Math.sin(u * Math.PI) * (20 + (i % 2) * 24)} r={(26 - i % 2 * 8) * Math.sin(Math.PI * (0.15 + u * 0.85))} g="wh" />) : null; })}
        {Array.from({length: 15}, (_, i) => { const x = 60 + i * 132, y = 1010 + (i % 3) * 22, b = wave(t, 2, i * 0.17) * 9, g = ['pk', 'yl', 'wh', 'pp'][i % 4]; return <g key={i}><path d={`M${x} ${y + 34}q${b * 0.3} -30 ${b} -56`} stroke="#4a8f3f" strokeWidth={9} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((q) => <Bl key={q} x={x + b + Math.cos(((q + b * 2) * Math.PI) / 180) * 19} y={y - 24 + Math.sin(((q + b * 2) * Math.PI) / 180) * 19} r={14} g={g} />)}<Bl x={x + b} y={y - 24} r={11} g={g === 'yl' ? 'wh' : 'yl'} /></g>; })}
        <rect width={W} height={H} fill="url(#cl)" />
      </svg>
    </AbsoluteFill>
  );
};
