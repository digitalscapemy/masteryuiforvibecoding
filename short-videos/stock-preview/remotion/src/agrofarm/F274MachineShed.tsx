import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Diorama malam isometrik: garaj jentera lima petak, pintu gulung naik bergilir dan cahaya ambar tumpah ke halaman. */
type V = [number, number, number];
const S = 55, O = {x: 930, y: 560};
const pr = ([x, y, z]: V): [number, number] => [O.x + (x - y) * S * 0.866, O.y + (x + y) * S * 0.5 - z * S];
const P = (p: V[]) => 'M' + p.map((v) => pr(v).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const Box: React.FC<{a: V; b: V; c: [string, string, string]}> = ({a, b, c}) => { const [x0, y0, z0] = a, [x1, y1, z1] = b; return <g><path d={P([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} fill={c[0]} /><path d={P([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} fill={c[1]} /><path d={P([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} fill={c[2]} /></g>; };
const rnd = mulberry32(274);
const STAR = Array.from({length: 70}, () => ({x: rnd() * W, y: rnd() * H, r: 1 + rnd() * 1.6, p: rnd()}));
/** roda pada satah xz */
const Wh: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => { const [X, Y] = pr([x, y, r]); const k = r * S; return <g transform={`matrix(0.866 0.5 0 1 ${X} ${Y})`}><circle cx={-6} cy={0} r={k} fill="#10131f" /><circle r={k} fill="#262b3d" /><circle r={k * 0.55} fill={c} /><circle r={k * 0.2} fill="#10131f" /></g>; };
const BW = 2.5, N = 5, X0 = -6.25, D0 = -2.4, D1 = 1, ZH = 2.45;
const RED: [string, string, string] = ['#ff8a63', '#e2513a', '#a8322e'], GRN: [string, string, string] = ['#8fd46a', '#4fa04a', '#2f7040'], YEL: [string, string, string] = ['#ffe07a', '#f2b233', '#b97a1c'], BLU: [string, string, string] = ['#8fc4ff', '#4a84d9', '#2e569c'], GLS: [string, string, string] = ['#e8fbff', '#9fd8ea', '#5f9fbd'];

const Machine: React.FC<{k: number}> = ({k}) => {
  if (k === 0) return <g><Wh x={-0.45} y={-0.7} r={0.5} c="#ffd257" /><Box a={[-0.9, -0.6, 0.35]} b={[0.9, 0.4, 0.95]} c={RED} /><Box a={[-0.9, -0.55, 0.95]} b={[0, 0.35, 1.75]} c={GLS} /><Box a={[-0.98, -0.62, 1.75]} b={[0.08, 0.42, 1.88]} c={RED} /><Wh x={-0.45} y={0.45} r={0.55} c="#ffd257" /><Wh x={0.62} y={0.45} r={0.34} c="#ffd257" /></g>;
  if (k === 1) return <g><Wh x={-0.6} y={-0.6} r={0.3} c="#cfd6e6" /><Box a={[-1, -0.6, 0.45]} b={[1, 0.45, 0.6]} c={BLU} /><Box a={[-1, -0.6, 0.6]} b={[1, -0.5, 1.2]} c={BLU} /><Box a={[-1, 0.35, 0.6]} b={[1, 0.45, 1.2]} c={BLU} /><path d={P([[-0.95, 0.3, 1.2], [0, 0, 1.75], [0.95, 0.3, 1.2]])} fill="#f2c65a" /><Wh x={-0.5} y={0.5} r={0.34} c="#cfd6e6" /><Wh x={0.4} y={0.5} r={0.34} c="#cfd6e6" /></g>;
  if (k === 2) return <g><Box a={[-0.9, -0.6, 0.5]} b={[0.8, 0.4, 1.5]} c={GRN} /><Box a={[0.1, -0.55, 1.1]} b={[0.85, 0.42, 1.95]} c={GLS} /><Box a={[0.02, -0.6, 1.95]} b={[0.92, 0.48, 2.06]} c={GRN} /><Box a={[0.8, -0.95, 0.2]} b={[1.05, 0.95, 0.5]} c={YEL} /><Wh x={0.4} y={0.5} r={0.5} c="#ffd257" /><Wh x={-0.6} y={0.5} r={0.3} c="#ffd257" /></g>;
  if (k === 3) return <g><Box a={[-0.8, -0.4, 0.35]} b={[0.8, 0.4, 0.6]} c={YEL} /><Box a={[-0.7, -0.35, 0.6]} b={[-0.1, 0.35, 0.95]} c={['#4a5168', '#333a50', '#232839']} /><Box a={[0.3, -0.35, 0.6]} b={[0.8, 0.35, 0.9]} c={YEL} /><path d={`M${pr([0.35, 0, 0.9])}L${pr([0.2, 0, 1.35])}`} stroke="#10131f" strokeWidth={6} /><path d={`M${pr([0.2, -0.35, 1.38])}L${pr([0.2, 0.35, 1.38])}`} stroke="#10131f" strokeWidth={8} strokeLinecap="round" /><Wh x={-0.5} y={0.5} r={0.36} c="#ffd257" /><Wh x={0.55} y={0.5} r={0.36} c="#ffd257" /></g>;
  return <g>{[[-0.8, -0.5], [0, -0.5], [-0.8, 0.1], [0, 0.1]].map(([x, y], i) => <Box key={i} a={[x, y, 0]} b={[x + 0.72, y + 0.5, 0.55]} c={['#ffe9a3', '#e0b04c', '#a9781f']} />)}<Box a={[-0.4, -0.2, 0.55]} b={[0.32, 0.4, 1.1]} c={['#ffe9a3', '#e0b04c', '#a9781f']} /></g>;
};

export const F274MachineShed: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const op = (k: number) => ss((t - 0.04 - k * 0.075) / 0.13) * (1 - ss((t - 0.6 - k * 0.055) / 0.13));
  return (
    <AbsoluteFill style={{background: '#101a3f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b274" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#2f4488" /><stop offset="1" stopColor="#0c1433" /></radialGradient>
          <linearGradient id="r274" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a7fc0" /><stop offset="1" stopColor="#3b4c8c" /></linearGradient>
          <radialGradient id="l274"><stop offset="0" stopColor="#ffdf9a" stopOpacity=".9" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
          {Array.from({length: N}, (_, k) => { const a = pr([X0 + BW * (k + 0.5), D1, 0]), b = pr([X0 + BW * (k + 0.5), D1 + 3.6, 0]); return <linearGradient key={k} id={`f274${k}`} gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}><stop offset="0" stopColor="#ffd27a" stopOpacity=".95" /><stop offset="1" stopColor="#ff9d3a" stopOpacity="0" /></linearGradient>; })}
        </defs>
        <rect width={W} height={H} fill="url(#b274)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#c9d6ff" opacity={0.3 + 0.25 * wave(t, 2, s.p)} />)}
        <path d={P([[-8, -4.6, -1.3], [8, -4.6, -1.3], [8, 5.4, -1.3], [-8, 5.4, -1.3]])} fill="#050a20" opacity={0.6} />
        <Box a={[-8, -4.6, -0.55]} b={[8, 5.4, 0]} c={['#34508a', '#1d2c5c', '#15214a']} />
        <path d={P([[-7.2, 1, 0.01], [7.2, 1, 0.01], [7.2, 4.6, 0.01], [-7.2, 4.6, 0.01]])} fill="#46629c" />{Array.from({length: 6}, (_, i) => <path key={i} d={`M${pr([-7.2 + i * 2.88, 1, 0.01])}L${pr([-7.2 + i * 2.88, 4.6, 0.01])}`} stroke="#38528a" strokeWidth={3} />)}
        {/* pokok */}
        {[[-7.2, -3.6], [-5.4, -4], [-3.4, -3.8], [6.9, -3.6], [7.2, -1.6]].map(([x, y], i) => { const [X, Y] = pr([x, y, 0]), w = wave(t, 1, i * 0.2) * 4; return <g key={i} transform={`translate(${X} ${Y})`}><rect x={-6} y={-40} width={12} height={42} fill="#1a2348" /><path d={`M-46 -30L${w} -170L46 -30Q0 -12 -46 -30Z`} fill="#27437a" /><path d={`M0 -20L${w} -170L46 -30Q22 -22 0 -20Z`} fill="#1c3263" /></g>; })}
        {/* cahaya tumpah */}
        {Array.from({length: N}, (_, k) => { const o = op(k), a = X0 + BW * k + 0.2, b = a + BW - 0.4; return <path key={k} d={P([[a, D1, 0.02], [b, D1, 0.02], [b + 0.7 * o, D1 + 3.5 * o, 0.02], [a - 0.7 * o, D1 + 3.5 * o, 0.02]])} fill={`url(#f274${k})`} opacity={o} />; })}
        {/* bangunan: dalam */}
        <path d={P([[X0, D0, 0], [X0 + BW * N, D0, 0], [X0 + BW * N, D0, ZH], [X0, D0, ZH]])} fill="#8a4f26" />
        {Array.from({length: N}, (_, k) => {
          const cx = X0 + BW * (k + 0.5), o = op(k), l = 0.25 + 0.75 * Math.min(1, o * 1.6), A = X0 + BW * k, z = ZH * o;
          return <g key={k}>
            <path d={P([[A, D0, 0], [A + BW, D0, 0], [A + BW, D1, 0], [A, D1, 0]])} fill="#d98f3e" /><path d={P([[A, D0, 0], [A + BW, D0, 0], [A + BW, D0, ZH], [A, D0, ZH]])} fill="#ffc068" /><path d={P([[A, D0, 0], [A, D1, 0], [A, D1, ZH], [A, D0, ZH]])} fill="#e09a48" />
            {(() => { const [X, Y] = pr([cx, D0 + 1.4, 1.5]); return <ellipse cx={X} cy={Y} rx={90} ry={60} fill="url(#l274)" opacity={l} />; })()}
            <g transform={`translate(${pr([cx, 0.1, 0])[0] - O.x} ${pr([cx, 0.1, 0])[1] - O.y})`}><ellipse cx={O.x} cy={O.y - 6} rx={74} ry={24} fill="#5a2f12" opacity={0.45} /><Machine k={k} /></g>
            {/* pintu gulung */}
            <path d={P([[A + 0.18, D1, z], [A + BW - 0.18, D1, z], [A + BW - 0.18, D1, ZH], [A + 0.18, D1, ZH]])} fill="#5b72b5" />{Array.from({length: 12}, (_, i) => { const zz = z + i * 0.21; return zz < ZH - 0.02 && <path key={i} d={`M${pr([A + 0.18, D1, zz])}L${pr([A + BW - 0.18, D1, zz])}`} stroke={i ? '#40549a' : '#ffd27a'} strokeWidth={i ? 3.5 : 6} />; })}
          </g>;
        })}
        {/* tiang antara petak + palang */}
        {Array.from({length: N + 1}, (_, k) => <Box key={k} a={[X0 + BW * k - 0.2, D1 - 0.15, 0]} b={[X0 + BW * k + 0.2, D1 + 0.12, ZH]} c={['#a8bbee', '#7f93d0', '#4f63a5']} />)}
        <Box a={[X0 - 0.2, D1 - 0.15, ZH]} b={[X0 + BW * N + 0.2, D1 + 0.15, ZH + 0.5]} c={['#a8bbee', '#8a9edb', '#4f63a5']} />
        <path d={P([[X0 + BW * N + 0.2, D0, 0], [X0 + BW * N + 0.2, D1, 0], [X0 + BW * N + 0.2, D1, ZH + 0.6], [X0 + BW * N + 0.2, D0, ZH + 0.1]])} fill="#3d4f8f" />{[0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8].map((q) => <path key={q} d={`M${pr([X0 + BW * N + 0.2, D0 + q, 0])}L${pr([X0 + BW * N + 0.2, D0 + q, ZH + 0.1 + q * 0.147])}`} stroke="#33437e" strokeWidth={3} />)}
        {/* bumbung satu cerun */}
        <path d={P([[X0 - 0.6, D1 + 0.25, ZH + 0.75], [X0 + BW * N + 0.6, D1 + 0.25, ZH + 0.75], [X0 + BW * N + 0.6, D0 - 0.4, ZH + 0.15], [X0 - 0.6, D0 - 0.4, ZH + 0.15]])} fill="url(#r274)" />{Array.from({length: 28}, (_, i) => { const x = X0 - 0.6 + i * 0.507; return <path key={i} d={`M${pr([x, D1 + 0.25, ZH + 0.76])}L${pr([x, D0 - 0.4, ZH + 0.16])}`} stroke="#8398d6" strokeWidth={2.4} opacity={0.6} />; })}
        <path d={P([[X0 - 0.6, D1 + 0.25, ZH + 0.75], [X0 + BW * N + 0.6, D1 + 0.25, ZH + 0.75], [X0 + BW * N + 0.6, D1 + 0.25, ZH + 0.55], [X0 - 0.6, D1 + 0.25, ZH + 0.55]])} fill="#c9d6ff" /><path d={P([[X0 + BW * N + 0.6, D1 + 0.25, ZH + 0.75], [X0 + BW * N + 0.6, D0 - 0.4, ZH + 0.15], [X0 + BW * N + 0.6, D0 - 0.4, ZH - 0.05], [X0 + BW * N + 0.6, D1 + 0.25, ZH + 0.55]])} fill="#5468ab" />
        {/* tiang minyak + tong */}
        <Box a={[5.7, 3.4, 0]} b={[6.3, 4, 1.2]} c={['#ffb08f', '#e2513a', '#a8322e']} /><Box a={[-7, 2.8, 0]} b={[-6.3, 3.5, 0.5]} c={['#cfe0ff', '#7f93d0', '#4f63a5']} />
        {/* kelip-kelip */}
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={300 + ((i * 197) % 1400) + wave(t, 1 + (i % 2), i * 0.13) * 40} cy={720 + ((i * 83) % 260) + wave(t, 2, i * 0.21) * 24} r={4} fill="#ffe89a" opacity={Math.max(0, wave(t, 3, i * 0.17))} />)}
      </svg>
    </AbsoluteFill>
  );
};
