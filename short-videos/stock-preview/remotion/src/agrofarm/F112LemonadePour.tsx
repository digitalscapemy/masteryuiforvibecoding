import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Air lemon dituang dari jag kaca ke gelas berais; buih naik, ais dan hirisan terapung. Ruang teks kiri. */
const GX = 1150, TOP = 470, BOT = 960, SURF = 590; // gelas
const gw = (y: number) => 178 - ((y - TOP) / (BOT - TOP)) * 34;
const Slice: React.FC<{r: number; o?: number}> = ({r, o = 1}) => (
  <g opacity={o}><circle r={r} fill="#f3c51f" /><circle r={r * 0.92} fill="#fffbe2" />{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 40})`} d={`M0 ${-r * 0.1}L${r * 0.26} ${-r * 0.72}Q0 ${-r * 0.94} ${-r * 0.26} ${-r * 0.72}Z`} fill="#ffe15a" stroke="#f7cf3a" strokeWidth={1.5} strokeLinejoin="round" />)}<circle r={r * 0.07} fill="#fffbe2" /><path d={`M${-r * 0.62} ${-r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.79}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.8} /></g>
);
const Ice: React.FC<{s: number}> = ({s}) => (
  <g transform={`scale(${s})`}><path d="M-58 -36L6 -62L62 -34L60 34L-2 62L-56 34Z" fill="#ffffff" opacity={0.36} /><path d="M-58 -36L6 -62L62 -34L0 -6Z" fill="#fff" opacity={0.62} /><path d="M0 -6L62 -34L60 34L-2 62Z" fill="#cfeaf2" opacity={0.42} /><path d="M-58 -36L0 -6L-2 62M0 -6L62 -34" stroke="#fff" strokeWidth={4} fill="none" opacity={0.9} strokeLinejoin="round" /><path d="M-40 -8L-38 22M20 10L36 2" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></g>
);
const BUB = (() => { const r = mulberry32(8); return Array.from({length: 46}, () => ({x: (r() - 0.5) * 1.6, k: 1 + Math.floor(r() * 3), p: r(), r: 3 + r() * 7, w: r()})); })();

export const F112LemonadePour: React.FC = () => {
  const t = useT();
  const sx = (x: number) => SURF + Math.sin(TAU * (x / 230 - 3 * t)) * 5 + Math.sin(TAU * (x / 140 + 4 * t)) * 3.4 * (1 + Math.max(0, 1 - Math.abs(x - 30) / 90));
  const surf = Array.from({length: 25}, (_, i) => { const x = -gw(SURF) + 8 + (i / 24) * (gw(SURF) * 2 - 16); return `${(GX + x).toFixed(1)} ${sx(x).toFixed(1)}`; }).join('L');
  // aliran: lengkung dari bibir jag ke permukaan
  const lip = [1392, 238], N = 26, hit = GX + 34;
  const st = Array.from({length: N + 1}, (_, i) => { const u = i / N, x = lip[0] + (hit - lip[0]) * (1 - (1 - u) ** 2.1), y = lip[1] + (SURF + 6 - lip[1]) * u ** 1.55, w = 27 - u * 11 + Math.sin(TAU * (u * 2.4 - 5 * t)) * 2.6 + Math.sin(TAU * (u * 5 - 9 * t)) * 1.3; return [x, y, w]; });
  const side = (s: number, k = 1, o = 0) => st.map(([x, y, w]) => `${(x + s * w * k + o).toFixed(1)} ${y.toFixed(1)}`);
  const stream = `M${side(-1).join('L')}L${side(1).reverse().join('L')}Z`;
  const body = `M${GX - gw(SURF) + 8} ${SURF}L${surf}L${GX + gw(BOT) - 6} ${BOT - 34}Q${GX + gw(BOT) - 14} ${BOT - 14} ${GX + gw(BOT) - 40} ${BOT - 14}H${GX - gw(BOT) + 40}Q${GX - gw(BOT) + 14} ${BOT - 14} ${GX - gw(BOT) + 6} ${BOT - 34}Z`;
  return (
    <AbsoluteFill style={{background: '#d9eef2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2fafb" /><stop offset="0.55" stopColor="#cfe9ef" /><stop offset="1" stopColor="#a4d2de" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d6e8ea" /></linearGradient>
          <linearGradient id="lm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3a0" stopOpacity="0.92" /><stop offset="0.6" stopColor="#ffe364" stopOpacity="0.92" /><stop offset="1" stopColor="#f6c52e" stopOpacity="0.96" /></linearGradient>
          <linearGradient id="sm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8c4" /><stop offset="0.35" stopColor="#ffe77a" stopOpacity="0.9" /><stop offset="0.7" stopColor="#f8cf45" stopOpacity="0.9" /><stop offset="1" stopColor="#fff6b8" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fb6c6" stopOpacity="0.55" /><stop offset="0.1" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.05" /><stop offset="0.93" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#6aa5b8" stopOpacity="0.6" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#2f6b7c" stopOpacity="0.45" /><stop offset="1" stopColor="#2f6b7c" stopOpacity="0" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#ffe668" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe668" stopOpacity="0" /></radialGradient>
          <radialGradient id="le" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff39a" /><stop offset="0.5" stopColor="#fbd52e" /><stop offset="1" stopColor="#cf940e" /></radialGradient>
          <clipPath id="bc"><path d={body} /></clipPath><clipPath id="jc"><path d="M-150 -40C-166 60 -170 190 -130 262C-60 292 70 292 130 262C172 180 160 60 140 -170L-20 -150Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[260, 260, 210], [560, 120, 130], [1720, 700, 240], [840, 480, 90]].map(([x, y, r], i) => <circle key={i} cx={x + wave(t, 1, i * 0.21) * 22} cy={y} r={r} fill="#fff" opacity={0.28} />)}
        <rect y={860} width={W} height={220} fill="url(#tb)" /><rect y={858} width={W} height={4} fill="#fff" />
        <ellipse cx={GX + 60} cy={968} rx={330} ry={44} fill="url(#sh)" /><ellipse cx={GX - 230 + wave(t, 2) * 8} cy={985} rx={250} ry={34} fill="url(#ca)" opacity={0.75 + 0.2 * wave(t, 3)} />
        {/* lemon di kaunter */}
        <g transform="translate(1560 890)"><ellipse cx={14} cy={82} rx={160} ry={26} fill="url(#sh)" /><path d="M-134 6C-128 -56 -60 -92 10 -88C70 -86 108 -50 124 -20C140 -16 154 -4 152 8C150 20 136 26 122 26C100 66 50 88 -4 86C-70 84 -120 52 -134 6Z" fill="url(#le)" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={-100 + ((i * 53) % 200)} cy={-58 + ((i * 31) % 116)} r={2.6} fill="#c58d10" opacity={0.35} />)}<path d="M-86 -34C-58 -62 -20 -70 12 -68" stroke="#fffbd4" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.8} /></g>
        <g transform="translate(1784 936) scale(1 .96)"><ellipse cx={10} cy={70} rx={100} ry={18} fill="url(#sh)" /><Slice r={74} /></g>
        {/* jag condong */}
        <g transform={`translate(1580 210) rotate(${-52 + wave(t, 1) * 1.2})`}>
          <path d="M142 -90C270 -96 290 120 150 168" stroke="#fff" strokeWidth={34} fill="none" opacity={0.55} /><path d="M142 -90C270 -96 290 120 150 168" stroke="#79b3c4" strokeWidth={34} fill="none" opacity={0.25} /><path d="M146 -80C250 -84 268 104 154 150" stroke="#fff" strokeWidth={5} fill="none" opacity={0.9} />
          <path d="M-168 -190C-150 -120 -166 60 -150 190C-146 262 -110 284 0 286C110 284 150 262 152 190C166 60 146 -100 150 -186Z" fill="#fff" opacity={0.26} />
          <g clipPath="url(#jc)"><path d="M-240 -190L300 170V400H-240Z" fill="url(#lm)" transform={`translate(0 ${wave(t, 2) * 3})`} /><g transform={`translate(-40 150) rotate(${wave(t, 1, 0.2) * 20})`}><Slice r={62} o={0.9} /></g><g transform={`translate(56 200) rotate(${40 + wave(t, 1, 0.5) * 16})`}><Slice r={54} o={0.85} /></g><g transform={`translate(-84 40) rotate(${wave(t, 2) * 5})`}><Ice s={0.8} /></g></g>
          <path d="M-168 -190C-150 -120 -166 60 -150 190C-146 262 -110 284 0 286C110 284 150 262 152 190C166 60 146 -100 150 -186" fill="none" stroke="#fff" strokeWidth={8} opacity={0.9} /><path d="M-126 -120C-122 0 -130 120 -112 206" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.65} />
          <path d="M-196 -214C-160 -196 -80 -190 0 -190C60 -190 120 -192 154 -188" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><path d="M-196 -214C-184 -196 -174 -180 -166 -160" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* gelas belakang */}
        <path d={`M${GX - gw(TOP)} ${TOP}L${GX - gw(BOT)} ${BOT - 20}Q${GX - gw(BOT) + 6} ${BOT} ${GX - gw(BOT) + 34} ${BOT}H${GX + gw(BOT) - 34}Q${GX + gw(BOT) - 6} ${BOT} ${GX + gw(BOT)} ${BOT - 20}L${GX + gw(TOP)} ${TOP}Z`} fill="#fff" opacity={0.3} />
        <ellipse cx={GX} cy={TOP} rx={gw(TOP)} ry={26} fill="#fff" opacity={0.3} stroke="#fff" strokeWidth={5} />
        <path d={stream} fill="url(#sm)" clipPath="none" /><path d={`M${side(-1, 0.4).join('L')}`} stroke="#fffde8" strokeWidth={6} fill="none" opacity={0.9} strokeDasharray="70 20 130 14" strokeDashoffset={-234 * 6 * t} />
        <path d={body} fill="url(#lm)" />
        <g clipPath="url(#bc)">
          <path d={`M${GX + 10} ${SURF}C${GX + 6} ${SURF + 90} ${GX - 20 + wave(t, 3) * 12} ${SURF + 160} ${GX + 24} ${SURF + 210}C${GX + 70 + wave(t, 2) * 14} ${SURF + 150} ${GX + 56} ${SURF + 80} ${GX + 58} ${SURF}Z`} fill="#fffde0" opacity={0.5} />
          <g transform={`translate(${GX - 62} ${742 + wave(t, 1) * 12}) rotate(${wave(t, 1, 0.2) * 14})`}><Slice r={84} o={0.88} /></g>
          <g transform={`translate(${GX + 84} ${850 + wave(t, 1, 0.4) * 9}) rotate(${50 + wave(t, 1, 0.1) * 12})`}><Slice r={62} o={0.75} /></g>
          <g transform={`translate(${GX - 92} ${626 + wave(t, 2, 0.1) * 9}) rotate(${-8 + wave(t, 1) * 8})`}><Ice s={0.92} /></g><g transform={`translate(${GX + 106} ${640 + wave(t, 2, 0.45) * 10}) rotate(${22 + wave(t, 1, 0.3) * 9})`}><Ice s={0.84} /></g><g transform={`translate(${GX + 34} ${730 + wave(t, 1, 0.7) * 12}) rotate(${48 + wave(t, 1, 0.6) * 12})`}><Ice s={0.76} /></g>
          {BUB.map((b, i) => { const u = (b.p + t * b.k) % 1, y = BOT - 30 - u * (BOT - SURF - 30), x = GX + b.x * 88 + Math.sin(TAU * (u * 2 + b.w)) * 8; return <circle key={i} cx={x} cy={y} r={b.r * Math.min(1, u * 8) * Math.min(1, (1 - u) * 12)} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={1.8} opacity={0.85} />; })}
        </g>
        <path d={`M${surf}`} stroke="#fffde2" strokeWidth={8} fill="none" strokeLinecap="round" />
        {Array.from({length: 14}, (_, i) => { const u = (t * 5 + i / 14) % 1, a = ((i * 5) % 14) / 14 - 0.5; return <circle key={i} cx={hit + a * 170 * u + a * 30} cy={SURF - Math.sin(u * Math.PI) * (34 + ((i * 7) % 5) * 13)} r={(3 + (i % 3) * 2.4) * Math.sin(u * Math.PI)} fill="#fff2a0" stroke="#fff" strokeWidth={1.2} />; })}
        <path d={`M${GX - gw(TOP)} ${TOP}L${GX - gw(BOT)} ${BOT - 20}Q${GX - gw(BOT) + 6} ${BOT} ${GX - gw(BOT) + 34} ${BOT}H${GX + gw(BOT) - 34}Q${GX + gw(BOT) - 6} ${BOT} ${GX + gw(BOT)} ${BOT - 20}L${GX + gw(TOP)} ${TOP}`} fill="url(#gs)" stroke="#fff" strokeWidth={5} />
        <path d={`M${GX - gw(TOP) + 28} ${TOP + 40}L${GX - gw(BOT) + 22} ${BOT - 60}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} /><path d={`M${GX + gw(TOP) - 22} ${TOP + 60}L${GX + gw(BOT) - 14} ${BOT - 150}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        <path d={`M${GX - gw(TOP)} ${TOP}A${gw(TOP)} 26 0 0 0 ${GX + gw(TOP)} ${TOP}`} fill="none" stroke="#fff" strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
