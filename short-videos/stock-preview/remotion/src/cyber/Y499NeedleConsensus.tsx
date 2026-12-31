import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan 11x6 dail loyang: jarum bermula rawak, persetujuan merebak dari satu dail emas hingga semua sejajar, kemudian berselerak semula. */
const NX = 11, NY = 6, S = 162, r0 = mulberry32(70), D = Array.from({length: NX * NY}, (_, k) => { const i = k % NX, j = Math.floor(k / NX); return {i, j, a: (r0() - 0.5) * 300, e: r0(), d: Math.hypot(i - 7, j - 3), k: 1 + Math.floor(r0() * 2), p: r0()}; }), sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y499NeedleConsensus: React.FC = () => {
  const t = (useT() + 0.34) % 1, AIM = 45;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1f4034'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#356454" /><stop offset="0.5" stopColor="#214839" /><stop offset="1" stopColor="#0f261d" /></linearGradient>
        <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.4" stopColor="#c99a3c" /><stop offset="0.65" stopColor="#f2d586" /><stop offset="1" stopColor="#6a4710" /></linearGradient><radialGradient id="fc" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.7" stopColor="#f0e2c2" /><stop offset="1" stopColor="#cdb88a" /></radialGradient>
        <radialGradient id="fg" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.7" stopColor="#ffe08a" /><stop offset="1" stopColor="#d9a23a" /></radialGradient><radialGradient id="gl"><stop offset="0.5" stopColor="#ffd976" stopOpacity="0.6" /><stop offset="1" stopColor="#ffc94a" stopOpacity="0" /></radialGradient>
        <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c2018" stopOpacity="0.55" /><stop offset="0.5" stopColor="#0c2018" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 34}, (_, i) => <path key={i} d={`M0 ${i * 33}C500 ${i * 33 + 13 * Math.sin(i)} 1300 ${i * 33 - 12 * Math.cos(i * 2)} 1920 ${i * 33 + 6}`} stroke="#0c2018" strokeWidth={3} fill="none" opacity={0.17} />)}
      {/* tiub penghubung antara dail */}
      {D.map((q) => { const x = 150 + q.i * S, y = 135 + q.j * S; return <g key={`${q.i}-${q.j}`} stroke="#b0842f" strokeWidth={7} opacity={0.55}>{q.i < NX - 1 && <path d={`M${x + 60} ${y}h${S - 120}`} />}{q.j < NY - 1 && <path d={`M${x} ${y + 60}v${S - 120}`} />}</g>; })}
      {D.map((q) => { const x = 150 + q.i * S, y = 135 + q.j * S, seed = q.i === 7 && q.j === 3, u = (t - 0.08 - q.d * 0.042 - q.e * 0.02) / 0.1, ag = seed ? 1 : sm(u) * (1 - sm((t - 0.74 - q.e * 0.08) / 0.15)), wob = seed ? 0 : 26 * (u > 0.4 && u < 4 ? Math.exp(-(u - 0.4) * 1.3) * Math.sin((u - 0.4) * 9) * Math.min(1, (u - 0.4) * 5) : 0), un = (1 - ag) * 17 * wave(t, q.k * 2, q.p), a = AIM + q.a * (1 - ag) + wob + un, on = ag > 0.9 ? Math.min(1, (ag - 0.9) * 10) : 0, fl = Math.max(0, 1 - Math.abs(u - 1.1) / 0.9) * (seed ? 0 : 1);
        return <g key={`d${q.i}-${q.j}`} transform={`translate(${x} ${y})`}>{(fl > 0 || seed) && <circle r={104} fill="url(#gl)" opacity={seed ? 0.6 + 0.3 * wave(t, 3) : fl} />}<circle cx={6} cy={10} r={63} fill="#07140e" opacity={0.5} /><circle r={63} fill="url(#rm)" /><circle r={52} fill="#5a3c0c" /><circle r={50} fill={seed ? 'url(#fg)' : 'url(#fc)'} />{on > 0 && !seed && <circle r={50} fill="url(#fg)" opacity={on * 0.75} />}
          {Array.from({length: 12}, (_, k) => <path key={k} d={`M0 -46V${k % 3 ? -40 : -34}`} stroke="#5a3c0c" strokeWidth={k % 3 ? 2.6 : 5} transform={`rotate(${k * 30})`} />)}
          <g transform={`translate(3 5) rotate(${a})`} opacity={0.28}><path d="M0 -40L9 0L0 26L-9 0Z" fill="#000" /></g><g transform={`rotate(${a})`}><path d="M0 -41L9 0H-9Z" fill="#c23a22" /><path d="M0 -41L9 0H0Z" fill="#8a2010" /><path d="M-9 0H9L0 27Z" fill="#2f4a40" /></g><circle r={8} fill="url(#rm)" stroke="#5a3c0c" strokeWidth={2} /><path d="M-32 -26A41 41 0 0 1 -6 -41" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} /></g>; })}
      <rect width={W} height={H} fill="url(#dk)" />
      {[[36, 36], [1884, 36], [36, 1044], [1884, 1044]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill="url(#rm)" /><path d={`M${x - 11} ${y}h22`} stroke="#5a3c0c" strokeWidth={5} transform={`rotate(${i * 50 + 20} ${x} ${y})`} /></g>)}
    </svg>
  );
};
