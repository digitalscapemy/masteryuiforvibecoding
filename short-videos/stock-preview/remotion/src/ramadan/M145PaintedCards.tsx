import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dinding panel bercat bunga gaya Tetovo: panel terbalik seperti kad dalam gelombang dari kiri ke kanan, panel tengah kosong. */
const NX = 9, NY = 5, PW = 206, PH = 206, X0 = (W - NX * PW) / 2, Y0 = (H - NY * PH) / 2;
const PAL = [['#1f7a6b', '#f6e6c4', '#d8452f', '#f2b33c', '#123f3c'], ['#c93b2f', '#fbeccb', '#1f6f7a', '#f5bf4a', '#6d1a18'], ['#f3dcae', '#b8352b', '#1f7a6b', '#e39a2c', '#9c7a44'], ['#234f86', '#fbeccb', '#ee7a4a', '#f5c654', '#122c52'], ['#e9a43a', '#fff3d4', '#a82f2a', '#1f6f5f', '#97601a'], ['#6f3f78', '#fbe9d2', '#f0a63c', '#5fb59a', '#3c1f46']];
const r = mulberry32(145);
type C = {i: number; j: number; a: [number, number]; b: [number, number]};
const CELLS: C[] = Array.from({length: NX * NY}, (_, n) => { const i = n % NX, j = Math.floor(n / NX), p = (k: number) => (i * 2 + j * 3 + k) % 6; return {i, j, a: [p(0), Math.floor(r() * 5)] as [number, number], b: [p(3), Math.floor(r() * 5)] as [number, number]}; }).filter((c) => !(c.i >= 3 && c.i <= 5 && c.j >= 1 && c.j <= 3));
const PT = 'M0 0C-17 -12 -19 -38 0 -52C19 -38 17 -12 0 0Z', LF = 'M0 0C10 -20 34 -24 46 -12C34 4 12 8 0 0Z';

const Motif: React.FC<{p: string[]; k: number; t: number}> = ({p, k, t}) => {
  const [, c, f, y] = p;
  if (k === 0) return <g>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={PT} fill={f} stroke={c} strokeWidth={3} transform={`rotate(${a}) translate(0 -13)`} />)}{[30, 90, 150, 210, 270, 330].map((a) => <path key={a} d={PT} fill={y} transform={`rotate(${a}) translate(0 -20) scale(0.62)`} />)}<circle r={15} fill={y} stroke={c} strokeWidth={4} />{[45, 135, 225, 315].map((a) => <g key={a} transform={`rotate(${a})`}><path d={LF} fill={c} transform="translate(-4 -66) rotate(-60) scale(0.7)" /></g>)}</g>;
  if (k === 1) return <g><path d="M-34 66C-44 40 -24 34 -12 28H12C24 34 44 40 34 66Z" fill={f} stroke={c} strokeWidth={4} /><path d="M-14 28H14V18H-14Z" fill={y} /><path d="M-30 50Q0 60 30 50" stroke={c} strokeWidth={4} fill="none" />{[-46, -23, 0, 23, 46].map((a, i) => <g key={a} transform={`translate(0 20) rotate(${a})`}><path d="M0 0V-58" stroke={c} strokeWidth={4} /><path d={LF} fill={c} transform={`translate(0 -22) scale(${i % 2 ? -0.42 : 0.42} 0.42)`} /><g transform="translate(0 -64)">{i % 2 ? <><path d="M-12 8C-16 -8 -10 -18 -8 -20L0 -10L8 -20C10 -18 16 -8 12 8Z" fill={y} stroke={c} strokeWidth={2.4} /></> : [0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-9} rx={6} ry={9} fill={i === 2 ? y : f} stroke={c} strokeWidth={1.8} transform={`rotate(${q})`} />)}{i % 2 === 0 && <circle r={5} fill={c} />}</g></g>)}</g>;
  if (k === 2) return <g>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -8C-34 -14 -52 -46 -30 -62C-12 -72 2 -54 -10 -46C-18 -42 -24 -50 -18 -54" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={PT} fill={f} transform="translate(0 -14) scale(0.92)" stroke={c} strokeWidth={2.6} /><circle cx={0} cy={-72} r={7} fill={y} /></g>)}<path d="M0 -17L17 0L0 17L-17 0Z" fill={y} stroke={c} strokeWidth={4} /></g>;
  if (k === 3) return <g><path d="M0 -72C44 -52 60 -16 44 22C34 50 12 58 0 74C-12 58 -34 50 -44 22C-60 -16 -44 -52 0 -72Z" fill={c} /><path d="M0 -56C32 -40 44 -10 32 18C24 38 8 44 0 56C-8 44 -24 38 -32 18C-44 -10 -32 -40 0 -56Z" fill={f} /><path d="M0 -40V40M0 -20Q-20 -24 -22 -36M0 -20Q20 -24 22 -36M0 6Q-24 2 -27 -12M0 6Q24 2 27 -12M0 28Q-18 24 -21 12M0 28Q18 24 21 12" stroke={y} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cy={-44} r={6} fill={c} /></g>;
  return <g><circle r={62} fill="none" stroke={c} strokeWidth={5} /><circle r={52} fill="none" stroke={y} strokeWidth={4} strokeDasharray="4 9.6" strokeLinecap="round" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => <path key={a} d={PT} fill={i % 2 ? y : f} stroke={c} strokeWidth={2.2} transform={`rotate(${a}) translate(0 -8) scale(0.76)`} />)}<circle r={10} fill={c} /></g>;
};
const Card: React.FC<{p: string[]; k: number; t: number}> = ({p, k, t}) => (
  <g><rect x={-PW / 2 + 5} y={-PH / 2 + 5} width={PW - 10} height={PH - 10} rx={7} fill={p[0]} /><rect x={-PW / 2 + 5} y={-PH / 2 + 5} width={PW - 10} height={PH - 10} rx={7} fill="url(#br)" /><rect x={-PW / 2 + 13} y={-PH / 2 + 13} width={PW - 26} height={PH - 26} rx={4} fill="none" stroke={p[1]} strokeWidth={3.6} /><rect x={-PW / 2 + 20} y={-PH / 2 + 20} width={PW - 40} height={PH - 40} fill="none" stroke={p[3]} strokeWidth={1.8} />
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => <path key={`${a}${b}`} d="M0 0C24 2 30 16 26 30C16 20 10 26 0 26Z" fill={p[1]} transform={`translate(${a * (PW / 2 - 20)} ${b * (PH / 2 - 20)}) scale(${-a} ${-b})`} />)}<Motif p={p} k={k} t={t} /></g>
);
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export const M145PaintedCards: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4a2c1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6b4128" /><stop offset="1" stopColor="#331a10" /></linearGradient>
          <pattern id="br" width="46" height="34" patternUnits="userSpaceOnUse"><path d="M2 7q12 -4 24 0M22 22q10 4 22 -1M4 29q8 -2 14 1M30 9q7 2 14 -1" stroke="#fff" strokeWidth="2.4" opacity="0.12" fill="none" strokeLinecap="round" /><path d="M8 15q14 3 26 -1M28 31q8 -3 16 0" stroke="#000" strokeWidth="2.4" opacity="0.12" fill="none" strokeLinecap="round" /></pattern>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.3" /><stop offset="0.5" stopColor="#fff2c8" stopOpacity="0" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.36" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wd)" />
        {Array.from({length: NX * NY}, (_, n) => <rect key={n} x={X0 + (n % NX) * PW + 5} y={Y0 + Math.floor(n / NX) * PH + 5} width={PW - 10} height={PH - 10} rx={7} fill="#22100a" />)}
        {CELLS.map((c, n) => {
          const d = 0.03 + (c.i + c.j * 0.55) * 0.024, p = (((t - d) % 1) + 1) % 1, f = ss(p / 0.13) + ss((p - 0.5) / 0.13), a = f * Math.PI, k = Math.cos(a), side = k >= 0 ? c.a : c.b, up = Math.sin((f % 1) * Math.PI), vert = (c.i + c.j) % 2 === 0;
          const cx = X0 + (c.i + 0.5) * PW, cy = Y0 + (c.j + 0.5) * PH, z = 1 + 0.12 * up, sc = Math.max(0.012, Math.abs(k));
          return { n, up, el: (
            <g key={n}>
              {up > 0.01 && <rect x={cx - (PW / 2 - 5) * (vert ? sc : 1) * z + 26 * up} y={cy - (PH / 2 - 5) * (vert ? 1 : sc) * z + 34 * up} width={(PW - 10) * (vert ? sc : 1) * z} height={(PH - 10) * (vert ? 1 : sc) * z} rx={7} fill="#120604" opacity={0.42} />}
              <g transform={`translate(${cx} ${cy}) scale(${(vert ? sc : 1) * z} ${(vert ? 1 : sc) * z})`}><Card p={PAL[side[0]]} k={side[1]} t={t} /><rect x={-PW / 2 + 5} y={-PH / 2 + 5} width={PW - 10} height={PH - 10} rx={7} fill={Math.sin(a) > 0 ? '#fff6dc' : '#1a0a14'} opacity={up * 0.34} /></g>
            </g>)};
        }).sort((a, b) => a.up - b.up).map((q) => q.el)}
        {/* panel tengah kosong */}
        <g transform={`translate(${X0 + 3 * PW} ${Y0 + PH})`}><rect x={12} y={16} width={3 * PW - 10} height={3 * PH - 10} rx={10} fill="#120604" opacity={0.5} /><rect x={5} y={5} width={3 * PW - 10} height={3 * PH - 10} rx={10} fill="#fbefd4" /><rect x={5} y={5} width={3 * PW - 10} height={3 * PH - 10} rx={10} fill="url(#br)" /><rect x={18} y={18} width={3 * PW - 36} height={3 * PH - 36} rx={6} fill="none" stroke="#1f7a6b" strokeWidth={9} /><rect x={31} y={31} width={3 * PW - 62} height={3 * PH - 62} fill="none" stroke="#c93b2f" strokeWidth={3} />
          {[[0, 0, 0], [3 * PW, 0, 90], [3 * PW, 3 * PH, 180], [0, 3 * PH, 270]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) translate(44 44)`}><path d="M6 6C60 10 104 26 120 66M6 6C10 60 26 104 66 120" stroke="#1f7a6b" strokeWidth={5} fill="none" strokeLinecap="round" />{[[44, 13, 20], [84, 26, 50], [13, 44, 110], [26, 84, 80]].map(([lx, ly, q], m) => <path key={m} d={LF} fill="#1f7a6b" transform={`translate(${lx} ${ly}) rotate(${q + wave(t, 2, m * 0.2 + i * 0.1) * 7}) scale(0.62)`} />)}<g transform={`translate(30 30) rotate(${wave(t, 1, i / 4) * 14})`}>{[0, 72, 144, 216, 288].map((q) => <path key={q} d={PT} fill="#d8452f" stroke="#fbefd4" strokeWidth={2.4} transform={`rotate(${q}) scale(0.66)`} />)}<circle r={9} fill="#f2b33c" /></g>{[[122, 72], [72, 122]].map(([q, w], m) => <g key={m} transform={`translate(${q} ${w})`}>{[0, 90, 180, 270].map((z) => <ellipse key={z} cy={-8} rx={6} ry={8} fill="#234f86" transform={`rotate(${z})`} />)}<circle r={5} fill="#f2b33c" /></g>)}</g>)}</g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
