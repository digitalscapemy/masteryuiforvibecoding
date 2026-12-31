import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Claymation: anak lembu coklat terpegun melihat rama-rama yang hinggap di hidungnya, telinga berkibas, mata mengekor. */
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
const ss = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
export const K067ClayCalf: React.FC = () => {
  const t = useT(), X = 1230;
  // rama-rama: terbang mengelilingi, hinggap 0.42..0.72, terbang semula
  const land = ss(0.32, 0.42, t) - ss(0.72, 0.82, t), a = TAU * t * 2 - 1.2, bx0 = X - 180 + Math.cos(a) * 420, by0 = 330 + Math.sin(a * 1) * 170 + wave(t, 6) * 26, bx = bx0 + (X - bx0) * land, by = by0 + (556 - by0) * land, flap = Math.abs(wave(t, land > 0.9 ? 4 : 16, 0.2)) * 0.75 + 0.25;
  const ex = Math.max(-1, Math.min(1, (bx - X) / 300)) * 9, ey = Math.max(-1, Math.min(1, (by - 470) / 240)) * 8, sn = pulse(t, 0.76, 0.02), hd = wave(t, 1) * 3 + ex * 0.5 - sn * 4, ear = (s: number) => wave(t, 3, s * 0.12) * 5 + (pulse(t, 0.5, 0.014) + pulse(t, 0.55, 0.014)) * 24;
  const bl = 1 - 0.92 * Math.max(pulse(t, 0.13, 0.011), pulse(t, 0.6, 0.012), pulse(t, 0.93, 0.011));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['br', '#e0a072', '#b26c40', '#6b3a1e'], ['cr', '#fffaf0', '#f7e6ce', '#d3b08a'], ['pk', '#ffd6c9', '#f5a898', '#c9705e'], ['hf', '#8a6a5a', '#543c32', '#2e1f19'], ['hr', '#fff3d8', '#e6cfa0', '#a88a58'], ['gn', '#d8f28a', '#a3d64c', '#5f9a2c'], ['g2', '#b9e58a', '#7fc05a', '#3f8a3f'], ['wh', '#ffffff', '#fdf6ea', '#e0cdb8'], ['yl', '#fff2a0', '#ffd03c', '#d9951c'], ['bl', '#a9e3ff', '#4fb3f0', '#1f6fb8'], ['or', '#ffd09a', '#ff9340', '#c9581c']].map(([id, x, y, z]) => <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85"><stop offset="0" stopColor={x} /><stop offset=".55" stopColor={y} /><stop offset="1" stopColor={z} /></radialGradient>)}
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fdcf0" /><stop offset="1" stopColor="#e9fad8" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#2c5a1c" stopOpacity=".6" /><stop offset="1" stopColor="#2c5a1c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[0, 1, 2].map((i) => { const x = ((i * 0.37 + t) % 1) * 2500 - 300; return <g key={i} transform={`translate(${x} ${130 + i * 76}) scale(${1.05 - i * 0.2})`}>{[[-90, 10, 46], [-40, -14, 60], [26, -22, 64], [86, 4, 46], [0, 20, 60]].map(([p, q, r], j) => <Bl key={j} x={p} y={q} r={r} g="wh" />)}</g>; })}
        <ellipse cx={300} cy={930} rx={800} ry={300} fill="url(#g2)" /><ellipse cx={1600} cy={950} rx={840} ry={330} fill="url(#g2)" /><ellipse cx={900} cy={1180} rx={1600} ry={360} fill="url(#gn)" />
        {/* pagar plastisin */}
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={40 + i * 140} y={630} width={40} height={190} rx={18} fill="url(#wh)" /></g>)}{[676, 746].map((y) => <rect key={y} x={-20} y={y} width={960} height={32} rx={16} fill="url(#wh)" />)}
        <ellipse cx={X + 10} cy={1000} rx={390} ry={50} fill="url(#sh)" />
        {/* badan */}
        <g transform={`rotate(${wave(t, 3) * 12} ${X + 250} 700)`}><path d={tube([[X + 210, 700], [X + 290, 660], [X + 330, 560]], [34, 24, 18])} fill="url(#br)" /><Bl x={X + 334} y={545} r={28} ry={38} g="hf" /></g>
        {[[-130, 0], [140, 0]].map(([x], i) => <rect key={i} x={X + x - 44} y={800} width={88} height={180} rx={40} fill="url(#br)" />)}
        <Bl x={X} y={770} r={240} ry={176} g="br" /><Bl x={X} y={830} r={150} ry={110} g="cr" /><Bl x={X + 160} y={730} r={66} ry={50} g="cr" a={-20} />
        {[-82, 82].map((x) => <g key={x}><rect x={X + x - 46} y={820} width={92} height={180} rx={42} fill="url(#br)" /><rect x={X + x - 48} y={950} width={96} height={56} rx={24} fill="url(#hf)" /></g>)}
        {/* kepala */}
        <g transform={`translate(${X} ${470 - sn * 10}) rotate(${hd} 0 150)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><g transform={`rotate(${f1(16 - ear(s))} 130 -40)`}><Bl x={222} y={-34} r={104} ry={50} g="br" /><ellipse cx={230} cy={-28} rx={70} ry={28} fill="#f7b7a8" /></g><path d={tube([[72, -148], [92, -186], [86, -222]], [46, 38, 16])} fill="url(#hr)" /></g>)}
          <Bl x={0} y={0} r={176} ry={176} g="br" /><path d={curve([[0, -172], [44, -120], [40, -20], [84, 60], [0, 90], [-84, 60], [-40, -20], [-44, -120]])} fill="#fdf0dc" opacity={0.95} /><Bl x={0} y={104} r={122} ry={82} g="pk" />
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 48} cy={88} rx={17} ry={12} fill="#a85444" transform={`rotate(${s * -20} ${s * 48} 88)`} />)}<path d={`M-46 142Q0 ${166 + land * 14} 46 142`} stroke="#a85444" strokeWidth={9} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 84} -24) scale(1 ${bl})`}><circle r={41} fill="#fff" /><g transform={`translate(${ex + (land > 0.5 ? -s * 9 : 0)} ${ey})`}><circle r={29} fill="#2a1710" /><circle cx={-9} cy={-11} r={10} fill="#fff" /><circle cx={10} cy={10} r={4.6} fill="#fff" opacity={0.8} /></g></g>)}{[-1, 1].map((s) => <g key={s}><path d={`M${s * 54} ${-86 - land * 10}q${s * 28} -16 ${s * 58} 2`} stroke="#6b3a1e" strokeWidth={11} fill="none" strokeLinecap="round" /><ellipse cx={s * 142} cy={50} rx={27} ry={16} fill="#ff8f80" opacity={0.55} /></g>)}
          {[[-34, -158, 40], [0, -178, 46], [36, -158, 40], [6, -138, 34]].map(([x, y, r], i) => <Bl key={i} x={x} y={y} r={r} g="br" />)}
        </g>
        {/* rama-rama */}
        <g transform={`translate(${f1(bx + (land > 0.9 ? hd * -1.4 : 0))} ${f1(by - sn * 14)}) rotate(${f1((1 - land) * wave(t, 4) * 16)})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${(s * flap).toFixed(3)} 1)`}><Bl x={52} y={-34} r={52} ry={42} g="or" a={-24} /><Bl x={42} y={22} r={36} ry={30} g="yl" a={20} /><Bl x={58} y={-38} r={17} g="wh" /><Bl x={44} y={24} r={11} g="bl" /></g>)}<rect x={-9} y={-34} width={18} height={76} rx={9} fill="url(#hf)" /><circle cy={-42} r={14} fill="url(#hf)" /><path d="M-4 -52Q-14 -78 -26 -80M4 -52Q14 -78 26 -80" stroke="#2e1f19" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>
        {Array.from({length: 17}, (_, i) => { const x = 40 + i * 118, y = 1000 + (i % 3) * 26, b = wave(t, 2, i * 0.13) * 8, g = ['wh', 'yl', 'bl', 'pk'][i % 4]; return Math.abs(x - X) < 170 ? null : <g key={i}><path d={`M${x} ${y + 40}q${b * 0.3} -30 ${b} -56`} stroke="#4f8a2c" strokeWidth={10} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((q) => <Bl key={q} x={x + b + Math.cos((q * TAU) / 360 + b * 0.03) * 21} y={y - 18 + Math.sin((q * TAU) / 360 + b * 0.03) * 21} r={16} g={g} />)}<Bl x={x + b} y={y - 18} r={13} g={g === 'yl' ? 'or' : 'yl'} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
