import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Segelas air di atas jubin putih, dilihat serong dari atas; kaustik cahaya dikira per piksel (canvas) dan bersambung. */
const CW = 640, CH = 360, GX = 640, GY = 600;
const R = mulberry32(8);
const BUB = Array.from({length: 24}, () => ({x: (R() - 0.5) * 260, p: R(), k: 1 + Math.floor(R() * 2), r: 3 + R() * 6, s: R()}));
const eight = (r: number, k = 0.7) => Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? r * k : r; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z';
const Tiles: React.FC<{l?: boolean}> = ({l}) => <g>{Array.from({length: 12}, (_, i) => Array.from({length: 14}, (_, j) => <g key={`${i}_${j}`} transform={`translate(${(i - 5.5) * 230} ${(j - 6.5) * 230})`}><rect x={-112} y={-112} width={224} height={224} rx={5} fill={l ? ((i + j) % 2 ? '#c9e8ea' : '#b7dfe3') : (i + j) % 2 ? '#4f97a3' : '#4a909d'} /><path d={eight(74)} fill="none" stroke={l ? '#6fb9c0' : '#66abb3'} strokeWidth={7} strokeLinejoin="round" /><path d={eight(36)} fill={l ? '#8accd0' : '#5fa5ae'} /><circle r={12} fill={l ? '#e9f8f8' : '#7cbcc1'} /></g>))}</g>;
export const M438WaterGlassCaustics: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!, im = c.createImageData(CW, CH), d = im.data, a = TAU * t, c1 = Math.cos(a), s1 = Math.sin(a), c2 = Math.cos(2 * a), s2 = Math.sin(2 * a);
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const dep = 1.7 - (y / CH) * 0.85, u = ((x / CW - 0.36) * 16 * dep) / 1.1, v = ((y / CH - 0.5) * 17 * dep) / 1.1;
      let X = u, Y = v, s = 0; // lipatan sinus; semua fasa kembali selepas satu gelung
      for (let n = 1; n < 5; n++) { const px = X; X = u + Math.cos(Y * 0.92 + n * 1.7 + 0.9 * c1 + 0.5 * s2) * 1.15 + Math.sin(px * 0.55 + n * 2.3 + s1) * 0.9; Y = v + Math.sin(px * 0.97 + n * 2.1 + 0.9 * s1 - 0.4 * c2) * 1.15 + Math.cos(Y * 0.6 - n + c1) * 0.85; s += 1 / (0.16 + Math.abs(Math.sin(X * 0.5 + Y * 0.5 + n))); }
      const g = Math.min(1, Math.max(0, s / 15 - 0.32)) ** 1.5;
      const dx = (x / CW) * W - GX - 210, dy = ((y / CH) * H - GY + 40) * 1.35, r = Math.hypot(dx * (dx > 0 ? 0.62 : 1.15), dy), f = Math.exp(-((r / 430) ** 2)), i = (y * CW + x) * 4;
      d[i] = 255; d[i + 1] = 250; d[i + 2] = 222; d[i + 3] = 255 * Math.min(1, g * (0.16 + 1.5 * f));
    }
    c.putImageData(im, 0, 0);
  });
  const RX = 196, RY = 74, T0 = GY - 330, B0 = GY + 190, wl = T0 + 104, rb = 150, br = 52;
  const side = (y: number) => rb + ((RX - rb) * (B0 - y)) / (B0 - T0);
  return (
    <AbsoluteFill style={{background: '#cfe3e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff6f4" stopOpacity={0.28} /><stop offset="1" stopColor="#1d5564" stopOpacity={0.5} /></linearGradient>
          <linearGradient id="sd" gradientUnits="userSpaceOnUse" x1={GX} y1={0} x2={GX + 720} y2={0}><stop offset="0" stopColor="#123f4c" stopOpacity={0.6} /><stop offset="1" stopColor="#2f6d7c" stopOpacity={0} /></linearGradient>
        </defs>
        <g transform={`translate(${W / 2} 470) scale(1 0.6) rotate(38) scale(1.12)`}><rect x={-2200} y={-2200} width={4400} height={4400} fill="#3c7f8c" /><Tiles /></g>
        <rect width={W} height={H} fill="url(#sh)" />
        <path d={`M${GX - 140} ${B0 + 6}C${GX + 60} ${B0 + 80} ${GX + 480} ${B0 + 60} ${GX + 800} ${B0 - 60}C${GX + 700} ${B0 - 150} ${GX + 300} ${B0 - 130} ${GX + 100} ${B0 - 60}Z`} fill="url(#sd)" />
      </svg>
      <canvas ref={ref} width={CW} height={CH} style={{position: 'absolute', width: W, height: H, mixBlendMode: 'overlay'}} />
      <CopyCanvas src={ref} t={t} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="wt" x1="0" x2="1"><stop offset="0" stopColor="#5fb9c9" stopOpacity={0.72} /><stop offset="0.25" stopColor="#d5f3f4" stopOpacity={0.35} /><stop offset="0.7" stopColor="#9adbe2" stopOpacity={0.4} /><stop offset="1" stopColor="#3a93a8" stopOpacity={0.8} /></linearGradient>
          <linearGradient id="gs" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.6} /><stop offset="0.12" stopColor="#fff" stopOpacity={0.1} /><stop offset="0.88" stopColor="#fff" stopOpacity={0.08} /><stop offset="1" stopColor="#fff" stopOpacity={0.55} /></linearGradient>
          <clipPath id="gc"><path d={`M${GX - side(wl)} ${wl}A${side(wl)} ${side(wl) * 0.38} 0 0 0 ${GX + side(wl)} ${wl}L${GX + rb} ${B0}A${rb} ${br} 0 0 1 ${GX - rb} ${B0}Z`} /></clipPath>
        </defs>
        {/* jubin terbias dalam air (terbalik kecil) */}
        <g clipPath="url(#gc)"><rect x={GX - 220} y={wl - 40} width={440} height={700} fill="#d5edef" /><g transform={`translate(${GX + 30 + 14 * wave(t, 1)} ${GY + 80}) scale(-0.62 0.5) rotate(38)`}><Tiles l /></g>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${GX - 210} ${wl + 60 + i * 80 + 14 * wave(t, 2, i * 0.2)}Q${GX - 60} ${wl + 100 + i * 80 - 26 * wave(t, 1, i * 0.3)} ${GX + 210} ${wl + 50 + i * 80 + 14 * wave(t, 2, i * 0.2 + 0.4)}`} stroke="#fff" strokeWidth={12 - i} fill="none" opacity={0.42} />)}<rect x={GX - 220} y={wl - 40} width={440} height={700} fill="url(#wt)" /></g>
        <ellipse cx={GX} cy={B0} rx={rb} ry={br} fill="none" stroke="#fff" strokeWidth={10} opacity={0.75} /><ellipse cx={GX} cy={B0 - 14} rx={rb - 14} ry={br - 10} fill="none" stroke="#4a9fb2" strokeWidth={5} opacity={0.6} />
        {BUB.map((b, i) => { const p = (t * b.k + b.p) % 1; return <circle key={i} cx={GX + b.x * (0.8 + 0.2 * p) + 8 * wave(t, 3, b.s)} cy={B0 - 10 - p * (B0 - wl - 6)} r={b.r * Math.min(1, p * 6, (1 - p) * 12)} fill="#fff" opacity={0.75} />; })}
        <ellipse cx={GX} cy={wl} rx={side(wl)} ry={side(wl) * 0.38} fill="#bfe9ed" opacity={0.75} />{[0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={GX + 20} cy={wl} rx={p * side(wl) * 0.88} ry={p * side(wl) * 0.33} fill="none" stroke="#fff" strokeWidth={7 * (1 - p)} opacity={0.9 * (1 - p)} />; })}<ellipse cx={GX} cy={wl} rx={side(wl)} ry={side(wl) * 0.38} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} />
        {/* daun pudina */}
        <g transform={`translate(${GX - 46 + 12 * wave(t, 1)} ${wl - 6 + 3 * wave(t, 2)}) rotate(${10 * wave(t, 1, 0.2)})`}>{[-28, 24, 150].map((a, i) => <g key={a} transform={`rotate(${a}) scale(1 0.62)`}><path d="M0 0C22 -34 74 -34 104 0C74 34 22 34 0 0Z" fill={['#5fae6b', '#7cc47c', '#4a9a5e'][i]} /><path d="M6 0H92M28 0l12 -16M28 0l12 16M52 0l12 -16M52 0l12 16" stroke="#d3f0c8" strokeWidth={3.4} fill="none" /></g>)}</g>
        <path d={`M${GX - RX} ${T0}L${GX - rb} ${B0}A${rb} ${br} 0 0 0 ${GX + rb} ${B0}L${GX + RX} ${T0}A${RX} ${RY} 0 0 1 ${GX - RX} ${T0}Z`} fill="url(#gs)" />
        <ellipse cx={GX} cy={T0} rx={RX} ry={RY} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeWidth={9} /><ellipse cx={GX} cy={T0} rx={RX - 10} ry={RY - 7} fill="none" stroke="#69a9b5" strokeWidth={3} opacity={0.6} />
        <path d={`M${GX - RX + 24} ${T0 + 56}L${GX - rb + 14} ${B0 - 40}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.75} /><path d={`M${GX + RX - 34} ${T0 + 84}L${GX + rb - 20} ${B0 - 130}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
/** lapisan kedua (screen) daripada canvas yang sama supaya kaustik lebih terang */
const CopyCanvas: React.FC<{src: React.RefObject<HTMLCanvasElement | null>; t: number}> = ({src}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d')!; c.clearRect(0, 0, CW, CH); c.drawImage(src.current!, 0, 0); });
  return <canvas ref={r} width={CW} height={CH} style={{position: 'absolute', width: W, height: H, opacity: 0.85}} />;
};
