import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Permaidani millefleur: biri-biri Jacob bertanduk empat antara ribuan bunga yang mekar. */
const RD = '#8c1f2b', GN = '#2f5a3c', GD = '#d9a94a', CR = '#f0e2c2', NV = '#1f2f52';
const FLW = (() => { const P: number[][] = [], r = R(6, 9000, (q) => q()); let k = 0; while (P.length < 92 && k < 8900) { const x = r[k++] * W, y = r[k++] * H, q = r[k++], z = r[k++]; if (Math.hypot((x - 1180) / 440, (y - 590) / 400) < 1) continue; if (P.every((p) => Math.hypot(p[0] - x, p[1] - y) > 104)) P.push([x, y, q, z]); } return P; })();
const SPOT = [[-180, -300, 70, 60], [60, -250, 90, 70], [-60, -150, 50, 40], [170, -330, 50, 44], [-250, -190, 44, 50]];
export const G0045JacobTapestry: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 2.6, L = '#2a1414';
  const plant = (x: number, y: number, q: number, z: number, i: number) => { const o = 0.72 + 0.28 * wave(t, 1, q), n = 5 + Math.floor(z * 3), ty = Math.floor(q * 4), c = [CR, '#e58f7a', GD, '#9db9c9'][Math.floor(z * 3.99)]; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, z) * 4})`}><path d={`M0 50C-4 26 4 10 0 -8M0 40C-20 34 -34 22 -38 4M0 34C18 30 32 18 36 -2`} stroke={GN} strokeWidth={6} fill="none" /><path d="M-10 44Q-44 46 -52 24Q-24 20 -10 44ZM10 42Q44 44 50 20Q24 18 10 42Z" fill={GN} stroke={L} strokeWidth={2} />
    {[[0, -18, 1], [-38, 0, 0.66], [36, -6, 0.66]].map(([X, Y, s], j) => <g key={j} transform={`translate(${X} ${Y}) scale(${s * o})`}>{ty === 3 ? <path d="M-20 10Q-26 -20 0 -36Q26 -20 20 10Q8 -6 0 10Q-8 -6 -20 10Z" fill={c} stroke={L} strokeWidth={3} /> : Array.from({length: n}, (_, k) => <ellipse key={k} transform={`rotate(${(k / n) * 360})`} cy={-16} rx={ty === 1 ? 6 : 10} ry={16} fill={c} stroke={L} strokeWidth={2.5} />)}{ty !== 3 && <circle r={8} fill={c === GD ? RD : GD} stroke={L} strokeWidth={2.5} />}</g>)}</g>; };
  return (
    <AbsoluteFill style={{background: RD}}><Svg>
      <defs><pattern id="wv" width={12} height={8} patternUnits="userSpaceOnUse"><path d="M0 2H6M6 6H12" stroke="#000" strokeWidth={2.6} opacity={0.2} /><path d="M0 0H6M6 4H12" stroke="#fff" strokeWidth={1.2} opacity={0.13} /></pattern></defs>
      <rect width={W} height={H} fill={RD} />{FLW.map(([x, y, q, z], i) => plant(x, y, q, z, i))}
      <ellipse cx={1180} cy={944} rx={430} ry={60} fill={GN} stroke={L} strokeWidth={4} />{R(8, 40, (r, i) => <path key={i} d={`M${800 + r() * 760} ${920 + r() * 60}q-6 -20 ${wave(t, 2, r()) * 4 - 8} -34m10 34q4 -18 ${10 + wave(t, 2, r()) * 4} -30`} stroke="#6b9a5a" strokeWidth={4} fill="none" />)}
      <g transform="translate(1160 930)" stroke={L} strokeWidth={6} strokeLinejoin="round">
        {[[-200, 1], [120, 1], [-250, 0], [70, 0]].map(([x, f], i) => <path key={i} d={tube([x, -150, x - 4, -70, x, 0], [30, 17, 19])} fill={f ? '#3a2420' : '#573a30'} />)}
        <path d={sm([-310, -290, -250, -380, -120, -400, 40, -400, 170, -390, 220, -290, 190, -180, 80, -120, -80, -110, -230, -130, -310, -200])} fill={CR} />{SPOT.map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill="#3a2420" strokeWidth={4} />)}
        <path d={R(5, 74, (r) => { const a = r() * TAU, q = Math.sqrt(r()), x = -50 + Math.cos(a) * q * 230, y = -256 + Math.sin(a) * q * 120; return `M${x - 14} ${y}a14 14 0 1 1 20 12`; }).join('')} fill="none" stroke="#b59a6a" strokeWidth={4} /><path d={tube([-300, -270, -350, -220, -346, -150], [20, 19, 12])} fill={CR} />
        <g transform={`rotate(${nd} 170 -330)`}>
          <path d={tube([196, -470, 130, -560, 110, -680, 160, -770], [24, 24, 18, 4])} fill={GD} /><path d={tube([256, -474, 300, -570, 300, -690, 250, -770], [24, 24, 18, 4])} fill={GD} /><path d={tube([184, -450, 90, -470, 50, -390, 100, -330], [24, 24, 18, 4])} fill="#b9852e" /><path d={tube([268, -450, 366, -460, 400, -380, 350, -320], [24, 24, 18, 4])} fill="#b9852e" />
          {[0, 1, 2, 3].map((i) => <g key={i} strokeWidth={4} fill="none"><path d={`M${134 - i * 6} ${-530 - i * 50}l46 -12`} /><path d={`M${262 + i * 6} ${-540 - i * 48}l46 12`} /></g>)}
          <path d={sm([170, -420, 110, -416 + wave(t, 3) * 6, 70, -384, 110, -366, 166, -380])} fill="#3a2420" /><path d={sm([282, -420, 340, -416 + wave(t, 3) * 6, 380, -384, 340, -366, 286, -380])} fill="#3a2420" />
          <path d={sym([0, -490, 50, -476, 72, -400, 60, -310, 46, -240, 0, -222], 226)} fill="#3a2420" /><path d={sym([0, -486, 20, -470, 24, -390, 18, -300, 30, -250, 0, -226], 226)} fill={CR} strokeWidth={3} />{[-1, 1].map((s) => <g key={s}><ellipse cx={226 + s * 44} cy={-386} rx={12} ry={10} fill={GD} strokeWidth={4} /><circle cx={226 + s * 44} cy={-386} r={4} fill={L} stroke="none" /></g>)}<path d="M210 -250l16 12 16 -12M226 -238v10" fill="none" strokeWidth={5} /></g>
        <path d="M150 -250Q210 -190 260 -226" stroke={L} strokeWidth={26} fill="none" /><path d="M150 -250Q210 -190 260 -226" stroke={NV} strokeWidth={16} fill="none" /><circle cx={208} cy={-196} r={17} fill={GD} strokeWidth={4} />
      </g>
      <path d="M0 0H1920V1080H0ZM64 64V1016H1856V64Z" fill={NV} fillRule="evenodd" /><path d="M64 64H1856V1016H64Z M20 20H1900V1060H20Z" fill="none" stroke={GD} strokeWidth={6} />{Array.from({length: 46}, (_, i) => { const a = i < 24, j = a ? i : i - 24, n = a ? 12 : 11, x = a ? 90 + (j % 12) * 158 : j < 11 ? 42 : 1878, y = a ? (j < 12 ? 42 : 1038) : 90 + (j % 11) * 90; return <path key={i} transform={`translate(${x} ${y}) rotate(${45 + t * 90 * 1}) scale(${n ? 0.9 : 1})`} d="M-14 -14H14V14H-14Z" fill={i % 2 ? RD : '#5f8f6a'} stroke={GD} strokeWidth={3} />; })}
      <rect width={W} height={H} fill="url(#wv)" />
    </Svg></AbsoluteFill>
  );
};
