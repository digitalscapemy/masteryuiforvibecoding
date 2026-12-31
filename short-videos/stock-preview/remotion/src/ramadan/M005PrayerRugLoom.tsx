import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Alat tenun tegak: sejadah tumbuh simpul demi simpul, sikat menghentak, kain digulung ke bawah satu period corak. */
const COLS = 84, KN = 13, ROWS = 48, X0 = 210, EDGE = 520;
const PAL = ['#7d1420', '#a81f2b', '#f1dfb8', '#16324f', '#d9982f', '#3f7a6b', '#5a0d18'];
const knot = (c: number, row: number) => {
  const r = ((row % ROWS) + ROWS) % ROWS, e = Math.min(c, COLS - 1 - c);
  if (e < 2) return 3; if (e === 2 || e === 11) return 2;
  if (e < 11) { // bingkai: bunga lapan petak
    const x = e - 6.5, y = (r % 12) - 5.5, d = Math.abs(x) + Math.abs(y), m = Math.max(Math.abs(x), Math.abs(y));
    if (m < 1.1) return 4; if (d < 4.2 && m < 3.2) return 2; if (d < 5.6) return 1; return 3;
  }
  if (e === 12 || e === 13) return 4;
  const x = Math.abs(c - (COLS - 1) / 2), y = Math.abs(r - 23.5);
  // mihrab-lozenge berulang
  const d = x * 0.95 + y;
  if (d < 2.6) return 4; if (d < 5) return 2; if (d < 8) return 3; if (d < 9.4) return 2;
  if (d < 15) return (x + r) % 4 === 0 && x > 1 ? 4 : 5; if (d < 16.6) return 2;
  if (d < 22) return Math.floor(x) % 3 === 0 && r % 3 === 0 ? 4 : 1;
  if (d < 23.6) return 4;
  const yy = 23.5 - y; if (x < 1 && yy < 9) return 2; if (Math.abs(x - yy) < 1 && yy < 8) return 5; if (Math.abs(x - 6) + Math.abs(yy - 3) < 2.5) return 4;
  if (Math.abs(x - 21) + Math.abs(yy - 2) < 4) return 2; if (Math.abs(x - 21) + Math.abs(yy - 2) < 6) return 3;
  return 0;
};
const JIT = (() => { const r = mulberry32(2); return Array.from({length: COLS * ROWS}, () => r()); })();

const Rug: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, COLS * KN + 20, 620);
    const p = t * ROWS, base = Math.floor(p), fr = p - base;
    for (let i = -1; i < 47; i++) {
      const row = base - i + 1, y = (i + fr - 1) * KN; // baris baru di atas (i=-1 sedang diikat)
      for (let c = 0; c < COLS; c++) {
        if (i <= 1) { const prog = fr + i + 0.0, need = 0.1 + (row % 2 ? c / COLS : 1 - c / COLS) * 1.3; if (prog + 1 < need + 0.5) continue; }
        const col = PAL[knot(c, row)], j = JIT[(((row % ROWS) + ROWS) % ROWS) * COLS + c];
        const x = c * KN + 4, w = KN - 1, h = KN - 1;
        g.fillStyle = col; g.beginPath(); g.roundRect(x, y + 8, w, h, 4); g.fill();
        g.fillStyle = `rgba(255,240,215,${0.08 + j * 0.16})`; g.beginPath(); g.ellipse(x + 4, y + 11.5, 4, 2.2, -0.5, 0, TAU); g.fill();
        g.fillStyle = `rgba(20,0,8,${0.16 + (1 - j) * 0.2})`; g.fillRect(x, y + 8 + h - 3, w, 2.6); g.fillRect(x + w - 2, y + 9, 2, h - 2);
      }
    }
  });
  return <canvas ref={ref} width={(COLS * KN + 8) * 2} height={1240} style={{position: 'absolute', left: X0 - 4, top: EDGE - 8, width: COLS * KN + 8, height: 620}} />;
};

const Yarn: React.FC<{x: number; y: number; r: number; c: string; d: string; t: number; ph: number}> = ({x, y, r, c, d, t, ph}) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={8} cy={r * 0.96} rx={r * 1.1} ry={r * 0.17} fill="#1d0f0a" opacity={0.5} />
    <g transform={`rotate(${wave(t, 2, ph) * 16})`}><circle r={r} fill={c} />
      {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((k) => <path key={k} d={`M${-r * Math.sqrt(1 - k * k)} ${k * r}Q0 ${k * r + r * 0.42} ${r * Math.sqrt(1 - k * k)} ${k * r}`} stroke={d} strokeWidth={5} fill="none" opacity={0.6} />)}
      <g transform="rotate(62)">{[-0.5, -0.2, 0.1, 0.4].map((k) => <path key={k} d={`M${-r * 0.7 * Math.sqrt(1 - k * k)} ${k * r}Q0 ${k * r - r * 0.35} ${r * 0.75 * Math.sqrt(1 - k * k)} ${k * r}`} stroke="#fff2d8" strokeWidth={4} fill="none" opacity={0.4} />)}</g></g>
    <circle r={r} fill="url(#ball)" /></g>
);

export const M005PrayerRugLoom: React.FC = () => {
  const t = useT();
  const RW = COLS * KN, bt = (t * 8) % 1, hit = Math.pow(Math.max(0, Math.sin(Math.PI * bt)), 1.6), comb = EDGE - 52 - 120 * hit, cx = X0 + RW / 2 + wave(t, 1, 0.75) * (RW / 2 - 170);
  return (
    <AbsoluteFill style={{background: '#3a2417'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor="#e8c79a" /><stop offset="0.55" stopColor="#d3a877" /><stop offset="1" stopColor="#8c5d3b" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a532c" /><stop offset="0.35" stopColor="#c08146" /><stop offset="1" stopColor="#4e2a15" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d59a5c" /><stop offset="0.5" stopColor="#965a2f" /><stop offset="1" stopColor="#44230f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w)" />
        {/* cahaya tingkap pada dinding */}
        <g opacity={0.5} transform={`translate(${wave(t, 1) * 8} 0)`}>{[0, 1, 2].map((i) => [0, 1].map((k) => <path key={i + '-' + k} d={`M${1420 + i * 150} ${120 + k * 250 + i * 34}l128 30v220l-128 -30Z`} fill="#fff0cc" />))}</g>
        <path d={`M${X0} 60H${X0 + RW}V${H}H${X0}Z`} fill="#6b4128" opacity={0.55} />
        {/* benang loseng */}
        {Array.from({length: COLS}, (_, i) => <path key={i} d={`M${X0 + i * KN + 6} 96Q${X0 + i * KN + 6 + (i % 2 ? 1 : -1) * 1.4 * wave(t, 8, i * 0.1)} 320 ${X0 + i * KN + 6} ${EDGE + 30}`} stroke={i % 2 ? '#fff4dc' : '#e3cfa8'} strokeWidth={4} fill="none" />)}
        <g transform={`translate(0 ${6 * wave(t, 4)})`}><rect x={X0 - 30} y={236} width={RW + 60} height={26} rx={12} fill="url(#wh)" />{Array.from({length: 42}, (_, i) => <path key={i} d={`M${X0 + i * KN * 2 + 6} 236v40`} stroke="#f7e6c2" strokeWidth={3} />)}</g>
      </svg>
      <Rug t={t} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#1a0508" stopOpacity="0.6" /></radialGradient>
          <linearGradient id="rs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1a0508" stopOpacity="0.4" /><stop offset="0.15" stopColor="#1a0508" stopOpacity="0" /><stop offset="0.8" stopColor="#1a0508" stopOpacity="0" /><stop offset="1" stopColor="#1a0508" stopOpacity="0.45" /></linearGradient>
        </defs>
        <rect x={X0} y={EDGE} width={RW} height={H - EDGE} fill="url(#rs)" />
        {/* sikat */}
        <g transform={`translate(${cx} ${comb})`}><path d="M-150 10H150L140 50H-140Z" fill="#1a0a05" opacity={0.25} transform="translate(8 22)" />
          {Array.from({length: 23}, (_, i) => <path key={i} d={`M${-141 + i * 12.8} 0V54`} stroke="#d9dfe0" strokeWidth={4.5} strokeLinecap="round" />)}
          <path d="M-156 -34C-80 -48 80 -48 156 -34V14H-156Z" fill="url(#wh)" /><path d="M-22 -42C-26 -110 -34 -150 -20 -176C-8 -190 8 -190 20 -176C34 -150 26 -110 22 -42Z" fill="url(#wd)" /><path d="M-146 -28C-80 -40 80 -40 146 -28" stroke="#f3c890" strokeWidth={4} fill="none" opacity={0.7} /></g>
        {/* rangka */}
        <rect x={X0 - 92} y={0} width={66} height={H} fill="url(#wd)" /><rect x={X0 + RW + 30} y={0} width={66} height={H} fill="url(#wd)" />
        <rect x={X0 - 120} y={54} width={RW + 246} height={58} rx={22} fill="url(#wh)" />
        {Array.from({length: 28}, (_, i) => <path key={i} d={`M${X0 + i * 39 + 8} 52q12 30 0 62`} stroke="#fff4dc" strokeWidth={5} fill="none" />)}
        {[[X0 - 59, 83], [X0 + RW + 63, 83], [X0 - 59, 560], [X0 + RW + 63, 560]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill="#4e2a15" /><circle cx={x - 3} cy={y - 3} r={9} fill="#e0a869" /></g>)}
        {/* gulungan benang */}
        <path d="M1400 900H1920V1080H1400Z" fill="#5d3820" /><path d="M1400 900H1920V916H1400Z" fill="#c08146" />
        <Yarn x={1530} y={832} r={74} c="#a81f2b" d="#5a0d18" t={t} ph={0} /><Yarn x={1690} y={822} r={84} c="#1f4a73" d="#0c2036" t={t} ph={0.3} /><Yarn x={1840} y={840} r={66} c="#d9982f" d="#7e4d0d" t={t} ph={0.6} /><Yarn x={1614} y={708} r={62} c="#f1dfb8" d="#a98f5e" t={t} ph={0.1} />
        <path d={`M${X0 + RW + 34} 470C1420 ${540 + wave(t, 2) * 20} 1440 700 1560 690`} stroke="#f1dfb8" strokeWidth={5} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
