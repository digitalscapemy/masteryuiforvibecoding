import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gerhana syiling minimal: cakera gelap melintasi syiling emas, cincin korona dan kilau berlian muncul ketika gerhana penuh. */
const r = mulberry32(189), CX = 1190, CY = 540, R = 236;
const ST = Array.from({length: 190}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() ** 3 * 2.8, p: r(), k: 1 + Math.floor(r() * 3)}));
const ray = (n: number, seed: number, a: number, b: number, t: number, d: number) => { const q = mulberry32(seed), L = Array.from({length: n}, () => q()); return 'M' + Array.from({length: n * 2}, (_, i) => { const th = (i / (n * 2)) * TAU + d * 0.05 * Math.sin(TAU * t + seed), k = i % 2 ? a : a + b * (0.35 + 0.65 * L[i >> 1]) * (1 + 0.16 * Math.sin(TAU * (t * 2 + L[i >> 1]))) * (1 + 0.5 * Math.abs(Math.cos(th + 0.4))); return `${(k * Math.cos(th)).toFixed(1)} ${(k * Math.sin(th)).toFixed(1)}`; }).join('L') + 'Z'; };
export const W089CoinEclipse: React.FC = () => {
  const t = useT(), v = (t + 0.32) % 1, x = -R * 3.1 + v * R * 6.2, y = -(x * 0.2), ov = Math.max(0, 1 - Math.hypot(x, y) / (R * 2)), tot = Math.exp(-((Math.hypot(x, y) / (R * 0.36)) ** 2)), dia = Math.exp(-(((x - R * 0.3) / (R * 0.12)) ** 2)) + Math.exp(-(((x + R * 0.3) / (R * 0.12)) ** 2)), ds = x > 0 ? -1 : 1;
  return (
    <AbsoluteFill style={{background: '#050509'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w89b" cx=".62" cy=".5" r=".8"><stop offset="0" stopColor="#2a2118" /><stop offset=".4" stopColor="#12101a" /><stop offset="1" stopColor="#050509" /></radialGradient>
          <radialGradient id="w89c" cx=".4" cy=".34" r=".8"><stop offset="0" stopColor="#fff2b8" /><stop offset=".45" stopColor="#f0b840" /><stop offset="1" stopColor="#9a5f14" /></radialGradient>
          <radialGradient id="w89g"><stop offset=".22" stopColor="#ffd77a" stopOpacity=".55" /><stop offset=".45" stopColor="#ffb84a" stopOpacity=".16" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
          <radialGradient id="w89r"><stop offset=".38" stopColor="#fff6da" stopOpacity=".9" /><stop offset=".6" stopColor="#ffd98a" stopOpacity=".3" /><stop offset="1" stopColor="#ffc05a" stopOpacity="0" /></radialGradient>
          <radialGradient id="w89d" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#0b0a12" /><stop offset=".9" stopColor="#0e0d17" /><stop offset="1" stopColor="#2a2634" /></radialGradient>
          <radialGradient id="w89f"><stop offset="0" stopColor="#fff" /><stop offset=".2" stopColor="#fff3cf" stopOpacity=".9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w89b)" />
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={(0.25 + 0.75 * tot) * (0.55 + 0.35 * wave(t, s.k, s.p))} />)}
        {[330, 470, 640, 840].map((q, i) => <circle key={q} cx={CX} cy={CY} r={q + 7 * wave(t, 1, i * 0.2)} fill="none" stroke="#e3b45a" strokeWidth={2} strokeDasharray={i % 2 ? '3 15' : undefined} opacity={0.22 - i * 0.035} />)}
        <circle cx={CX} cy={CY} r={760} fill="url(#w89g)" opacity={1 - ov * 0.75} />
        <g transform={`translate(${CX} ${CY})`} opacity={tot}><path d={ray(46, 3, R, R * 1.15, t, 1)} fill="url(#w89r)" opacity={0.55} /><path d={ray(70, 8, R, R * 0.62, t, -1)} fill="url(#w89r)" opacity={0.8} /><circle r={R * 1.75} fill="url(#w89r)" /></g>
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={R} fill="url(#w89c)" /><circle r={R - 9} fill="none" stroke="#fff2b8" strokeWidth={5} opacity={0.8} />{Array.from({length: 60}, (_, i) => <path key={i} transform={`rotate(${i * 6 + t * 12})`} d={`M0 ${-R + 14}v15`} stroke="#8a5412" strokeWidth={5} />)}<circle r={R * 0.8} fill="none" stroke="#8a5412" strokeWidth={6} />
          <g transform={`rotate(${t * 45})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -148L20 -62L0 -44L-20 -62Z" fill="#d9992c" stroke="#8a5412" strokeWidth={4} strokeLinejoin="round" />)}<circle r={36} fill="#f6cf6a" stroke="#8a5412" strokeWidth={6} /></g>
          <circle r={R} fill="#1a0f08" opacity={0.5 * ov} />
        </g>
        <circle cx={CX + x} cy={CY + y} r={R * 1.025} fill="url(#w89d)" /><circle cx={CX + x} cy={CY + y} r={R * 1.025} fill="none" stroke="#6a5f78" strokeWidth={2.5} opacity={0.5} />
        {tot > 0.05 && <circle cx={CX} cy={CY} r={R * 1.03} fill="none" stroke="#fff6da" strokeWidth={6} opacity={tot} />}
        {dia > 0.02 && <g transform={`translate(${CX + ds * R * 0.99} ${CY - ds * R * 0.2})`} opacity={Math.min(1, dia)}><circle r={210 * dia} fill="url(#w89f)" /><path d="M-300 0Q0 -9 300 0Q0 9 -300 0ZM0 -230Q9 0 0 230Q-9 0 0 -230Z" fill="#fff" opacity={0.9} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
