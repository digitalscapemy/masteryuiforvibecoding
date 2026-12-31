import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Robot penjaga gol menepis bola merah berduri ke kiri dan kanan; jaring bergetar, stadium kosong. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const R = mulberry32(285), GX = 960, GT = 330, GB = 838, GWW = 560;
const SHOT = [{x: -400, y: 500, s: -1}, {x: 380, y: 660, s: 1}, {x: 330, y: 470, s: 1}, {x: -360, y: 690, s: -1}];
const TUF = Array.from({length: 70}, () => ({x: R() * W, y: 880 + R() * 190, s: 0.6 + R() * 0.8}));

const Ball: React.FC<{r: number; a: number}> = ({r, a}) => <g transform={`rotate(${a})`}>{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d={`M${-r * 0.24} ${-r * 0.86}L0 ${-r * 1.42}L${r * 0.24} ${-r * 0.86}Z`} fill="#a81e2a" />)}<circle r={r} fill="#ef4444" /><path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.4} ${r * 1.4} 0 0 0 0 ${-r}Z`} fill="#c22b34" /><path d={`M${-r * 0.42} ${-r * 0.24}L${-r * 0.06} ${-r * 0.04}M${r * 0.42} ${-r * 0.24}L${r * 0.06} ${-r * 0.04}`} stroke="#5c0f18" strokeWidth={r * 0.15} strokeLinecap="round" /><circle cx={-r * 0.24} cy={r * 0.08} r={r * 0.13} fill="#fff" /><circle cx={r * 0.24} cy={r * 0.08} r={r * 0.13} fill="#fff" /><path d={`M${-r * 0.3} ${r * 0.46}Q0 ${r * 0.26} ${r * 0.3} ${r * 0.46}`} stroke="#5c0f18" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" /></g>;

export const Y285RobotGoalie: React.FC = () => {
  const t = (useT() + 0.095) % 1, f = t * 4, i = Math.floor(f) % 4, c = f - Math.floor(f), S = SHOT[i];
  // 0-.38 bola datang, terjun .2-.38, tepis .38, kembali .62-.95
  const dv = ss((c - 0.18) / 0.2) - ss((c - 0.62) / 0.3), rx = GX + S.x * 0.3 * dv, gr = 1 - dv, ry = 700 + (S.y - 570) * dv - 90 * Math.sin(Math.PI * Math.min(1, Math.max(0, (c - 0.18) / 0.44))) * 0.5, ro = S.s * 62 * dv, crouch = 14 * Math.sin(Math.PI * Math.min(1, c / 0.2)) * (c < 0.2 ? 1 : 0) + 5 * Math.abs(wave(t, 8)) * gr;
  const bx = GX + S.x, by = S.y, u = c / 0.38, hit = Math.exp(-(((c - 0.4) / 0.035) ** 2)), v = (c - 0.38) / 0.62;
  const net = (x: number, y: number) => { const d = Math.hypot(x - bx, y - by); return hit * 0 + 9 * Math.exp(-((d / 230) ** 2)) * Math.max(0, v) * Math.exp(-Math.max(0, v) * 6) * 6 * Math.sin(v * 40); };
  const arm = (s: number, up: number) => { const o = s * S.s > 0 ? dv : dv * 0.6; const ax = s * 70, ex = s * (128 + 24 * o), hx = s * (150 - 92 * o * (s * S.s > 0 ? 1 : 0.4)), hy = -100 - (150 + up) * o + 36 * (1 - o); return <g><path d={`M${ax} -132Q${ex} ${-110 - 60 * o} ${hx} ${hy}`} stroke="#33456e" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${ax} -132Q${ex} ${-110 - 60 * o} ${hx} ${hy}`} stroke="#ffd23f" strokeWidth={30} fill="none" strokeLinecap="round" strokeDasharray="60 400" /><g transform={`translate(${hx} ${hy}) rotate(${s * 12 - s * 20 * o})`}><rect x={-34} y={-46} width={68} height={74} rx={26} fill="#ff8a3c" />{[-20, 0, 20].map((k) => <rect key={k} x={k - 9} y={-66} width={18} height={40} rx={9} fill="#ff8a3c" />)}<rect x={-20} y={-24} width={40} height={34} rx={12} fill="#ffb877" /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#8fd6f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5fb9ee" /><stop offset="1" stopColor="#d4f1fb" /></linearGradient></defs>
        <rect width={W} height={760} fill="url(#s)" />
        {[[240, 130, 1], [1240, 90, 0.8], [1680, 170, 1.1], [720, 170, 0.6]].map(([x, y, s], k) => <g key={k} transform={`translate(${x + 30 * wave(t, 1, k * 0.25)} ${y}) scale(${s})`} fill="#fff"><rect x={-130} y={-10} width={260} height={48} rx={24} /><circle cx={-36} cy={-12} r={48} /><circle cx={38} cy={-22} r={60} /></g>)}
        {/* tribun kosong */}
        <path d="M0 520L240 430H1680L1920 520V780H0Z" fill="#4a7fc4" />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M${-10} ${548 + r * 44}H1930`} stroke={r % 2 ? '#5d93d6' : '#3b6db0'} strokeWidth={26} strokeDasharray="34 8" />)}<path d="M0 520L240 430H1680L1920 520" stroke="#fff" strokeWidth={9} fill="none" />
        {[180, 1740].map((x, k) => <g key={x}><path d={`M${x} 520V230`} stroke="#33456e" strokeWidth={17} /><rect x={x - 84} y={150} width={168} height={92} rx={10} fill="#33456e" />{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={x - 54 + (j % 3) * 54} cy={174 + Math.floor(j / 3) * 44} r={17} fill="#fff6c4" opacity={0.85 + 0.15 * wave(t, 3, j * 0.2 + k * 0.3)} />)}</g>)}
        <path d="M0 742H1920V790H0Z" fill="#fff" />{Array.from({length: 13}, (_, k) => <path key={k} d={k % 3 === 0 ? 'M0 -14C9 -9 16 -9 20 -9C21 6 14 14 0 20C-14 14 -21 6 -20 -9C-16 -9 -9 -9 0 -14Z' : k % 3 === 1 ? 'M-16 -12H16V12H-16Z' : 'M0 -15L15 0L0 15L-15 0Z'} transform={`translate(${70 + k * 150} 765)`} fill={['#3b82d6', '#ff8a3c', '#3fb27f'][k % 3]} />)}
        {/* padang */}
        <path d="M0 786H1920V1080H0Z" fill="#58b85a" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${k * 360 - 160} 786H${k * 360 + 20}L${(k * 360 + 20 - 960) * 1.6 + 960} 1080H${(k * 360 - 160 - 960) * 1.6 + 960}Z`} fill="#66c766" />)}<path d="M0 846H1920" stroke="#fff" strokeWidth={9} /><path d="M160 846L-60 1010H1980L1760 846" stroke="#fff" strokeWidth={8} fill="none" />
        {TUF.map((q, k) => <path key={k} transform={`translate(${q.x} ${q.y}) scale(${q.s})`} d="M-9 0l-5 -18M0 0v-24M9 0l5 -18" stroke="#3f9a48" strokeWidth={5} strokeLinecap="round" />)}
        {/* jaring */}
        <path d={`M${GX - GWW} ${GT}L${GX - GWW + 70} ${GT + 40}H${GX + GWW - 70}L${GX + GWW} ${GT}M${GX - GWW} ${GB}L${GX - GWW + 70} ${GB - 46}H${GX + GWW - 70}L${GX + GWW} ${GB}`} stroke="#cfdbe8" strokeWidth={5} fill="none" /><g stroke="#fff" strokeWidth={3.4} fill="none" opacity={0.8}>{Array.from({length: 25}, (_, k) => { const x = GX - GWW + 30 + (k * (GWW * 2 - 60)) / 24; return <path key={k} d={'M' + Array.from({length: 12}, (_, j) => { const y = GT + (j * (GB - GT)) / 11; return `${(x + net(x, y)).toFixed(1)} ${y.toFixed(1)}`; }).join('L')} />; })}{Array.from({length: 11}, (_, j) => { const y = GT + 30 + (j * (GB - GT - 40)) / 10; return <path key={j} d={'M' + Array.from({length: 25}, (_, k) => { const x = GX - GWW + (k * GWW * 2) / 24; return `${x.toFixed(1)} ${(y + net(x, y)).toFixed(1)}`; }).join('L')} />; })}</g>
        {/* folder data yang dilindungi di belakang */}
        <g transform="translate(960 800)" opacity={0.9}><path d="M-60 -76H-14L4 -58H60V8H-60Z" fill="#2f6fc0" /><path d="M-60 -44H60V8H-60Z" fill="#5b9bea" /></g>
        <path d={`M${GX - GWW} ${GB + 12}V${GT}H${GX + GWW}V${GB + 12}`} stroke="#33456e" strokeWidth={34} fill="none" strokeLinejoin="round" opacity={0.25} transform="translate(8 8)" /><path d={`M${GX - GWW} ${GB + 12}V${GT}H${GX + GWW}V${GB + 12}`} stroke="#fff" strokeWidth={30} fill="none" strokeLinejoin="round" /><path d={`M${GX - GWW + 9} ${GB + 12}V${GT + 9}H${GX + GWW}`} stroke="#c9d6e4" strokeWidth={8} fill="none" />
        {/* robot */}
        <ellipse cx={rx} cy={868} rx={130 - 40 * dv} ry={16} fill="#2f7f3c" opacity={0.55 - 0.2 * dv} />
        <g transform={`translate(${rx} ${ry + crouch}) rotate(${ro} 0 40)`}>
          {[-1, 1].map((s) => <g key={s}><path d={`M${s * 34} 60Q${s * (58 + 20 * dv)} ${100} ${s * (44 + 44 * dv * (s === S.s ? -0.4 : 1))} ${150 - crouch}`} stroke="#33456e" strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M${s * (44 + 44 * dv * (s === S.s ? -0.4 : 1)) - 34} ${166 - crouch}q34 -34 72 0z`} fill="#ff8a3c" /></g>)}
          {arm(-1, S.s < 0 ? 40 : 0)}{arm(1, S.s > 0 ? 40 : 0)}
          <rect x={-84} y={-168} width={168} height={236} rx={46} fill="#ffd23f" /><path d="M34 -168H38Q84 -168 84 -122V22Q84 68 38 68H34Z" fill="#e0ac1f" /><path d="M-84 6H84V22Q84 68 38 68H-38Q-84 68 -84 22Z" fill="#33456e" />
          <path d="M0 -132C22 -119 42 -117 58 -118C60 -70 42 -34 0 -12C-42 -34 -60 -70 -58 -118C-42 -117 -22 -119 0 -132Z" fill="#fff" /><path d="M-25 -76L-7 -56L29 -96" stroke="#3b82d6" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform={`translate(0 -178) rotate(${-ro * 0.45})`}><rect x={-20} y={-12} width={40} height={26} fill="#33456e" /><path d="M0 -140V-164" stroke="#33456e" strokeWidth={9} /><circle cy={-170} r={12} fill="#ff8a3c" /><rect x={-78} y={-140} width={156} height={132} rx={50} fill="#ffe27a" /><rect x={-62} y={-112} width={124} height={74} rx={34} fill="#22304f" />{[-26, 26].map((x) => <circle key={x} cx={x + S.s * 11 * ss((c - 0.02) / 0.1) * (c < 0.9 ? 1 : (1 - c) * 10)} cy={-76} r={15} fill="#7df0ff" />)}<rect x={-92} y={-92} width={18} height={40} rx={9} fill="#33456e" /><rect x={74} y={-92} width={18} height={40} rx={9} fill="#33456e" /></g>
        </g>
        {/* bola */}
        {u < 1 ? (() => { const k = 1 - u, x = bx + (GX - S.x * 0.3 - bx) * k ** 1.2, y = by + (1230 - by) * k ** 1.25 - 160 * Math.sin(Math.PI * k), r = 40 + 95 * k ** 1.4; return <g transform={`translate(${x} ${y})`}><Ball r={r} a={c * 900} /></g>; })() : (() => { const x = bx + S.s * 760 * v, y = by - 420 * v + 900 * v * v; return <g transform={`translate(${x} ${y})`}><Ball r={40 + 30 * v} a={S.s * v * 700} /></g>; })()}
        {hit > 0.03 ? <g transform={`translate(${bx} ${by})`} opacity={Math.min(1, hit * 1.6)}>{Array.from({length: 10}, (_, k) => <path key={k} transform={`rotate(${k * 36})`} d={`M0 ${-64 - 34 * (1 - hit)}V${-108 - 44 * (1 - hit)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />)}</g> : null}
      </svg>
    </AbsoluteFill>
  );
};
