import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kawah bubur lambuk di halaman kampung, cat air: senduk kayu mengacau sendiri, wap mengalir. */
type V = [number, number];
// blob cat air: poligon digerak rawak, beberapa lapis lutsinar + tepi pigmen
const wob = (pts: V[], seed: number, amp: number) => {
  const r = mulberry32(seed), o: V[] = [];
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 34)); for (let k = 0; k < n; k++) { const u = k / n; o.push([p[0] + (q[0] - p[0]) * u + (r() - 0.5) * amp, p[1] + (q[1] - p[1]) * u + (r() - 0.5) * amp]); } });
  let d = ''; for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += i ? `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; } return d + 'Z';
};
const Wash: React.FC<{p: V[]; c: string; s: number; a?: number; o?: number; e?: number}> = ({p, c, s, a = 16, o = 0.42, e = 0.4}) => <g style={{mixBlendMode: 'multiply'}}>{[0, 1, 2].map((k) => <path key={k} d={wob(p, s + k * 7, a * (1 + k * 0.6))} fill={c} opacity={o * (0.75 - k * 0.12)} />)}<path d={wob(p, s, a)} fill="none" stroke={c} strokeWidth={3.5} opacity={e} /></g>;
const el = (x: number, y: number, rx: number, ry: number, n = 22): V[] => Array.from({length: n}, (_, i) => [x + Math.cos((i / n) * TAU) * rx, y + Math.sin((i / n) * TAU) * ry]);
const SPL = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 1 + r() ** 3 * 9, c: ['#7fa38a', '#c98a5a', '#8aa9b5', '#b7a16c'][Math.floor(r() * 4)], o: 0.12 + r() * 0.25})); })();
const PAP = (() => { const r = mulberry32(30); return Array.from({length: 1400}, () => [r() * W, r() * H, 1 + r() * 3, r()]); })();
const STM = Array.from({length: 11}, (_, i) => ({p: i / 11, x: ((i * 67) % 100) / 100 - 0.5}));
const PX = 1230, PY = 640, RX = 340, RY = 84;
const TOP: [number, number, number][] = (() => { const r = mulberry32(12); return Array.from({length: 46}, () => { const d = 0.15 + Math.sqrt(r()) * 0.78; return [r() * TAU, d, r()] as [number, number, number]; }); })();

const Static = React.memo(() => (
  <g>
    <rect width={W} height={H} fill="#fbf7ec" />
    <Wash p={[[-40, 40], [600, 10], [1300, 60], [1960, 20], [1960, 420], [1200, 470], [500, 420], [-40, 470]]} c="#bcd8dd" s={1} a={70} o={0.32} e={0.05} />
    <Wash p={[[200, 330], [800, 280], [1500, 320], [1960, 280], [1960, 520], [-40, 540], [-40, 380]]} c="#f0d2ae" s={5} a={60} o={0.3} e={0.05} />
    <Wash p={[[-40, 520], [240, 430], [520, 500], [860, 420], [1220, 500], [1600, 410], [1960, 490], [1960, 640], [-40, 640]]} c="#8fb0a6" s={9} a={30} o={0.42} />
    {/* rumah kampung */}
    <Wash p={[[150, 470], [560, 470], [560, 640], [150, 640]]} c="#b98254" s={21} a={8} o={0.6} />
    <Wash p={[[90, 480], [230, 330], [330, 296], [470, 330], [630, 480]]} c="#8c6a5c" s={23} a={10} o={0.72} />
    {[190, 290, 460].map((x, i) => <g key={x}><Wash p={[[x, 510], [x + 56, 510], [x + 56, 590], [x, 590]]} c="#5d4636" s={26 + i} a={4} o={0.75} /><path d={`M${x + 6} 530h44M${x + 6} 550h44M${x + 6} 570h44`} stroke="#f5dfb4" strokeWidth={3} opacity={0.7} /></g>)}
    {[170, 260, 350, 440, 530].map((x, i) => <Wash key={x} p={[[x, 640], [x + 14, 640], [x + 13, 722], [x + 1, 722]]} c="#6e4f3b" s={31 + i} a={3} o={0.8} />)}
    <Wash p={[[372, 640], [426, 640], [470, 736], [380, 736]]} c="#9c7350" s={41} a={5} o={0.6} />
    {/* rumput */}
    <Wash p={[[-40, 690], [500, 710], [1100, 690], [1960, 700], [1960, 1120], [-40, 1120]]} c="#a9c08a" s={11} a={40} o={0.5} e={0.1} /><Wash p={[[-40, 900], [600, 860], [1300, 920], [1960, 880], [1960, 1120], [-40, 1120]]} c="#8bab74" s={13} a={50} o={0.42} e={0.1} />
    <Wash p={el(PX, 960, 520, 76)} c="#8a7350" s={15} a={34} o={0.4} e={0.1} />
    {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={s.o} />)}
  </g>
));
const Pot = React.memo(() => (
  <g>
    {/* batu tungku + periuk */}
    {[[-250, 950, 92, 60], [250, 950, 92, 60], [0, 984, 80, 50]].map(([x, y, a, b], i) => <Wash key={i} p={el(PX + x, y, a, b)} c="#6d6a68" s={51 + i} a={12} o={0.75} />)}
    <path d={wob([[PX - RX, PY], [PX + RX, PY], [PX + RX * 0.93, PY + 150], [PX + RX * 0.62, PY + 258], [PX, PY + 292], [PX - RX * 0.62, PY + 258], [PX - RX * 0.93, PY + 150]], 61, 5)} fill="#dde3e2" />
    <Wash p={[[PX - RX, PY], [PX + RX, PY], [PX + RX * 0.93, PY + 150], [PX + RX * 0.62, PY + 258], [PX, PY + 292], [PX - RX * 0.62, PY + 258], [PX - RX * 0.93, PY + 150]]} c="#8d9ea6" s={61} a={7} o={0.6} />
    <Wash p={[[PX + 90, PY + 60], [PX + RX * 0.98, PY + 20], [PX + RX * 0.9, PY + 150], [PX + RX * 0.6, PY + 254], [PX + 30, PY + 286]]} c="#5a6d7a" s={67} a={16} o={0.42} e={0.05} />
    <Wash p={[[PX - 200, PY + 210], [PX + 200, PY + 210], [PX + 180, PY + 266], [PX, PY + 292], [PX - 180, PY + 266]]} c="#3b3a40" s={69} a={16} o={0.5} e={0.05} />
    <path d={`M${PX - 280} ${PY + 70}C${PX - 268} ${PY + 150} ${PX - 230} ${PY + 210} ${PX - 180} ${PY + 236}`} stroke="#fff" strokeWidth={15} opacity={0.75} fill="none" strokeLinecap="round" />
    {[-1, 1].map((s) => <path key={s} d={`M${PX + s * (RX - 6)} ${PY + 44}C${PX + s * (RX + 66)} ${PY + 30} ${PX + s * (RX + 62)} ${PY + 104} ${PX + s * (RX - 14)} ${PY + 100}`} stroke="#5a6d7a" strokeWidth={14} fill="none" opacity={0.75} strokeLinecap="round" />)}
  </g>
));
const Palm: React.FC<{x: number; y: number; h: number; t: number; ph: number; s: number}> = ({x, y, h, t, ph, s}) => {
  const b = 8 * wave(t, 1, ph);
  return <g style={{mixBlendMode: 'multiply'}}><path d={`M${x - 11} ${y}C${x - 4} ${y - h * 0.4} ${x + 26} ${y - h * 0.7} ${x + 34 + b} ${y - h}L${x + 46 + b} ${y - h}C${x + 40} ${y - h * 0.66} ${x + 16} ${y - h * 0.4} ${x + 12} ${y}Z`} fill="#8a6b52" opacity={0.7} />{[-168, -140, -112, -80, -48, -20, 6, 30, 160].map((a, i) => <g key={a} transform={`translate(${x + 40 + b} ${y - h}) rotate(${a + 4 * wave(t, 2, ph + i * 0.1)}) scale(${s})`}><path d="M0 0C50 -30 120 -24 176 26C120 8 60 8 0 10Z" fill={i % 2 ? '#5f8f6a' : '#7ba46a'} opacity={0.62} /><path d="M20 2l8 26M48 -4l10 32M78 -8l12 34M108 -4l12 30M138 4l10 24" stroke="#5f8f6a" strokeWidth={7} opacity={0.45} strokeLinecap="round" /></g>)}</g>;
};

export const M024BuburLambuk: React.FC = () => {
  const t = useT();
  const k = 3, a = TAU * k * t, sx = PX + Math.cos(a) * 170, sy = PY + 4 + Math.sin(a) * 36, hx = PX + 90 + Math.cos(a) * 90, hy = PY - 400 + Math.sin(a) * 22;
  return (
    <AbsoluteFill style={{background: '#fbf7ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><clipPath id="b"><ellipse cx={PX} cy={PY} rx={RX - 16} ry={RY - 12} /></clipPath></defs>
        <Static />
        <Palm x={690} y={700} h={350} t={t} ph={0.1} s={0.9} /><Palm x={1740} y={720} h={470} t={t} ph={0.5} s={1.2} /><Palm x={1850} y={730} h={330} t={t} ph={0.8} s={0.9} /><Palm x={50} y={700} h={300} t={t} ph={0.3} s={0.8} />
        <Pot />
        {/* api */}
        <g>{Array.from({length: 9}, (_, i) => { const x = PX - 200 + i * 50, h = 86 + 26 * wave(t, 5 + (i % 3), i * 0.3), s = 14 * wave(t, 4, i * 0.21); return <g key={i}><path d={`M${x - 28} 986C${x - 40} ${986 - h * 0.5} ${x - 8 + s} ${986 - h * 0.6} ${x + s} ${986 - h * 1.2}C${x + 12 + s} ${986 - h * 0.6} ${x + 40} ${986 - h * 0.45} ${x + 28} 986Z`} fill={i % 2 ? '#f6a84e' : '#ea7439'} opacity={0.86} /><path d={`M${x - 13} 986C${x - 18} ${986 - h * 0.3} ${x + s * 0.5} ${986 - h * 0.4} ${x + s * 0.5} ${986 - h * 0.72}C${x + 8} ${986 - h * 0.4} ${x + 18} ${986 - h * 0.3} ${x + 13} 986Z`} fill="#ffe08a" opacity={0.85} /></g>; })}</g>
        <g>{[[-170, 984, -8], [40, 1000, 5], [170, 980, 12]].map(([x, y, r], i) => <path key={i} transform={`translate(${PX + x} ${y}) rotate(${r})`} d="M-96 -13Q0 -20 96 -11V13Q0 18 -96 12Z" fill="#5b4031" opacity={0.85} />)}</g>
        {/* bubur */}
        <ellipse cx={PX} cy={PY} rx={RX} ry={RY} fill="#74858d" /><ellipse cx={PX} cy={PY} rx={RX - 16} ry={RY - 12} fill="#efe3bd" />
        <g clipPath="url(#b)">
          {[0, 1, 2, 3].map((i) => { let d = ''; for (let q = 0; q <= 40; q++) { const u = q / 40, an = a - u * 3.6 + i * 0.12, r = (0.24 + i * 0.2) + u * 0.06; d += `${q ? 'L' : 'M'}${(PX + Math.cos(an) * r * RX).toFixed(1)} ${(PY + Math.sin(an) * r * RY).toFixed(1)}`; } return <path key={i} d={d} stroke={i % 2 ? '#c9ab6a' : '#fffbe8'} strokeWidth={8 - i} fill="none" opacity={0.7} strokeLinecap="round" />; })}
          {TOP.map(([an, d, c], i) => { const q = an + a / 3 * (d < 0.5 ? 2 : 1), x = PX + Math.cos(q) * d * RX * 0.96, y = PY + Math.sin(q) * d * RY * 0.9; return c > 0.6 ? <ellipse key={i} cx={x} cy={y} rx={13} ry={5} fill="#4f8a4c" opacity={0.75} transform={`rotate(${c * 180} ${x} ${y})`} /> : c > 0.35 ? <circle key={i} cx={x} cy={y} r={7} fill="#d9742e" opacity={0.75} /> : <ellipse key={i} cx={x} cy={y} rx={12} ry={6} fill="#a5603f" opacity={0.65} />; })}
          <ellipse cx={sx} cy={sy + 4} rx={50} ry={14} fill="none" stroke="#fffbe8" strokeWidth={6} opacity={0.8} />
        </g>
        {/* senduk dayung */}
        {(() => { const an = Math.atan2(sy - hy, sx - hx), n = [-Math.sin(an), Math.cos(an)], q = (u: number, w: number) => `${(hx + (sx - hx) * u + n[0] * w).toFixed(1)} ${(hy + (sy - hy) * u + n[1] * w).toFixed(1)}`; return <g><path d={`M${q(0, -9)}Q${q(-0.03, 0)} ${q(0, 9)}L${q(0.74, 11)}L${q(0.8, 36)}L${q(1, 40)}L${q(1.01, -40)}L${q(0.8, -36)}L${q(0.74, -11)}Z`} fill="#b07a48" /><path d={`M${q(0, 2)}L${q(0.74, 3)}L${q(0.8, 10)}L${q(1, 12)}L${q(1, 40)}L${q(0.8, 36)}L${q(0.74, 11)}L${q(0, 9)}Z`} fill="#7c4e2a" opacity={0.55} /><path d={`M${q(0.05, -4)}L${q(0.7, -5)}`} stroke="#ecc493" strokeWidth={4} opacity={0.8} /></g>; })()}
        <path d={`M${PX - RX + 8} ${PY + 6}A${RX - 8} ${RY - 4} 0 0 0 ${PX + RX - 8} ${PY + 6}`} stroke="#b9c6ca" strokeWidth={14} fill="none" />
        {/* wap */}
        {STM.map((s, i) => { const u = (t * 2 + s.p) % 1, x = PX + s.x * 380 + 60 * Math.sin(TAU * (u * 0.8 + s.x)) * u - 120 * u; return <ellipse key={i} cx={x} cy={PY - 20 - u * 470} rx={50 + 120 * u} ry={40 + 90 * u} fill="url(#st)" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
        {PAP.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.6} fill={p[3] > 0.5 ? '#fff' : '#a59b84'} opacity={p[3] > 0.5 ? 0.35 : 0.14} />)}
      </svg>
    </AbsoluteFill>
  );
};
