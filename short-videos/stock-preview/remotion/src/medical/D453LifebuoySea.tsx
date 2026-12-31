import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelampung oren terapung di laut tropika dari atas: permukaan air dikira dari jumlah gelombang, buih jejak, tali beralun. Ruang teks kanan. */
const CW = 480, CH = 270, WV = [[1, 0, 1, 0.9], [2, 1, 1, 0.6], [1, 2, 2, 0.5], [3, -2, 2, 0.36], [-2, 3, 3, 0.3], [4, 3, 3, 0.22], [5, -3, 4, 0.18], [3, 6, 4, 0.16], [-6, 4, 5, 0.12], [7, 5, 5, 0.1]];
export const D453LifebuoySea: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []), X = 660 + wave(t, 1) * 30, Y = 540 + wave(t, 1, 0.25) * 22, R = wave(t, 1, 0.1) * 10 - 14, sc = 1 + 0.02 * wave(t, 2);
  useLayoutEffect(() => {
    const o = off.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CH), d = im.data, cxp = X / 4, cyp = Y / 4;
    for (let j = 0, q = 0; j < CH; j++) for (let i = 0; i < CW; i++, q += 4) {
      const u = i / CW, v = j / CW; let gx = 0, gy = 0, h = 0; const wx = u + 0.018 * Math.sin(TAU * (v * 5 + t)), wy = v + 0.018 * Math.sin(TAU * (u * 4 - t));
      for (const [a, b, k, m] of WV) { const p = TAU * (a * wx * 1.6 + b * wy * 1.6 - k * t), s = Math.sin(p), c = Math.cos(p); h += m * s; gx += m * a * c; gy += m * b * c; }
      const rd = Math.hypot(i - cxp, j - cyp), rp = rd > 62 ? Math.sin((rd - 62) / 7.5 - TAU * t * 3) * Math.exp(-(rd - 62) / 60) * 1.1 : 0; h += rp * 0.8;
      const sp = Math.max(0, -gx * 0.28 - gy * 0.34 + rp * 0.7), g = Math.min(1, Math.max(0, 0.5 + h * 0.2)), sh = Math.min(1, u * 0.8 + 0.1), ci = Math.abs(h - 0.2), ca = Math.max(0, 1 - ci * 5) ** 2 * 0.34, sf = Math.min(1, Math.max(0, (sp - 1.1) * 0.9)) ** 2;
      d[q] = 12 + g * 44 + ca * 120 + sf * 220 + (1 - sh) * 22; d[q + 1] = 116 + g * 74 + ca * 100 + sf * 130 + (1 - sh) * 26; d[q + 2] = 142 + g * 60 + ca * 84 + sf * 100 + (1 - sh) * 14; d[q + 3] = 255;
    }
    o.putImageData(im, 0, 0); const g = ref.current!.getContext('2d')!; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H);
  }, [t, off, X, Y]);
  const RO = 236, RI = 128, arc = (a0: number, a1: number) => { const P = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; return `M${P(a0, RO)}A${RO} ${RO} 0 0 1 ${P(a1, RO)}L${P(a1, RI)}A${RI} ${RI} 0 0 0 ${P(a0, RI)}Z`; }, rope = (() => { let s = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, x = X + 200 + u * 1160, y = Y + 170 + Math.sin(u * 9 + 0.6) * 70 * (0.4 + u) + u * 120 + Math.sin(TAU * (u * 2.5 - t * 2)) * 16 * u; s += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return s; })();
  return (
    <AbsoluteFill><canvas ref={ref} width={W} height={H} style={{position: 'absolute', width: W, height: H}} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
      <defs><radialGradient id="tb" gradientUnits="userSpaceOnUse" cx="0" cy="0" r={RO}><stop offset="0.54" stopColor="#5a1600" stopOpacity="0.5" /><stop offset="0.66" stopColor="#5a1600" stopOpacity="0" /><stop offset="0.76" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.86" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a1600" stopOpacity="0.45" /></radialGradient><radialGradient id="sh"><stop offset="0.45" stopColor="#023040" stopOpacity="0" /><stop offset="0.6" stopColor="#023040" stopOpacity="0.55" /><stop offset="0.9" stopColor="#023040" stopOpacity="0.4" /><stop offset="1" stopColor="#023040" stopOpacity="0" /></radialGradient></defs>
      <path d={rope} stroke="#023040" strokeWidth={17} fill="none" opacity={0.28} transform="translate(26 40)" /><path d={rope} stroke="#b8873f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={rope} stroke="#ffe2a3" strokeWidth={11} fill="none" strokeDasharray="13 9" />
      <g transform={`translate(${X + 40} ${Y + 58})`}><circle r={268} fill="url(#sh)" /></g>
      {[0, 1, 2].map((i) => <circle key={i} cx={X} cy={Y} r={RO + 10 + i * 13 + wave(t, 3, i * 0.2) * 5} fill="none" stroke="#fff" strokeWidth={7 - i * 2} strokeDasharray={`${40 + i * 30} ${16 + i * 26} ${12} ${20 + i * 14}`} strokeDashoffset={i * 40 + wave(t, 1, i * 0.3) * 30} opacity={0.75 - i * 0.18} strokeLinecap="round" />)}
      <g transform={`translate(${X} ${Y}) rotate(${R}) scale(${sc})`}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={arc((i / 8) * TAU - TAU / 16, ((i + 1) / 8) * TAU - TAU / 16 + 0.004)} fill={i % 2 ? '#ff6a1f' : '#fff7ea'} />)}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${i * 90 + 45})`}><path d={`M-24 ${-RO - 5}H24V${-RI + 5}H-24Z`} fill="#dfe6e8" /><path d={`M-24 ${-RO - 5}H-14V${-RI + 5}H-24Z`} fill="#fff" /><circle cy={-RO + 24} r={8} fill="#6b7a80" /></g>)}
        <circle r={182} fill="none" stroke="url(#tb)" strokeWidth={108} />
        {[0, 1, 2, 3].map((i) => { const a0 = (i * 90 + 45 - 90) / 57.3, a1 = a0 + Math.PI / 2, m = (a0 + a1) / 2, P = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`, q = 284 + wave(t, 2, i * 0.25) * 9, dd = `M${P(a0, RO + 4)}Q${P(m, q)} ${P(a1, RO + 4)}`; return <g key={i} fill="none" strokeLinecap="round"><path d={dd} stroke="#b8873f" strokeWidth={14} /><path d={dd} stroke="#ffe9b8" strokeWidth={8} strokeDasharray="11 8" /></g>; })}
        <path d={`M${-RO * 0.78} ${-40}A${RO * 0.8} ${RO * 0.8} 0 0 1 ${-60} ${-RO * 0.75}`} stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.65} />
      </g>
    </svg></AbsoluteFill>
  );
};
