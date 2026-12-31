import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tanduk biri-biri sebagai lingkaran logaritma: zoom serupa-diri tanpa penghujung, gaya ukiran garis emas. */
const C = {x: 760, y: 560}, B = Math.log(2.05) / TAU; // jejari x2.05 setiap pusingan
const f = (n: number) => n.toFixed(1);
const pol = (a: number, k: number): [number, number] => { const r = 26 * Math.exp(B * a) * k; return [C.x + Math.cos(a) * r, C.y + Math.sin(a) * r * 0.96]; };
const RIBS = 36; // ruas setiap pusingan
export const K003HornSpiral: React.FC = () => {
  const t = useT();
  const sh = t * TAU; // putar satu pusingan = zoom satu nisbah
  const zone = (k0: number, k1: number, a0: number, a1: number) => {
    const p: string[] = [], n = 220;
    for (let i = 0; i <= n; i++) p.push(pol(a0 + ((a1 - a0) * i) / n, k0).map(f).join(' '));
    for (let i = n; i >= 0; i--) p.push(pol(a0 + ((a1 - a0) * i) / n, k1).map(f).join(' '));
    return 'M' + p.join('L') + 'Z';
  };
  const A0 = -2 * TAU, A1 = 6.4 * TAU;
  const ribs: React.ReactNode[] = [];
  for (let i = -RIBS * 2; i < RIBS * 6.4; i++) {
    const a = ((i + (sh / TAU) * RIBS) / RIBS) * TAU - TAU * 0, R = 26 * Math.exp(B * a); if (R < 5 || R > 2700) continue;
    const m = ((i % RIBS) + RIBS) % RIBS, big = m % 3 === 0;
    const lit = 0.5 + 0.5 * Math.cos(a + 2.3), q: string[] = [];
    for (let j = 0; j <= 12; j++) { const u = j / 12, k = 1 + u * 0.98, w = Math.sin(u * Math.PI) * 0.085; q.push(pol(a + w, k).map(f).join(' ')); }
    ribs.push(<path key={i} d={'M' + q.join('L')} fill="none" stroke={lit > 0.6 ? '#ffe7a6' : lit > 0.3 ? '#d9a950' : '#8a6a34'} strokeWidth={Math.min(9, 0.7 + R * (big ? 0.011 : 0.005))} strokeLinecap="round" />);
    if (R > 30) for (let h = 1; h < 5; h++) { // arsir halus di bahagian gelap
      const aa = a + (h / 5) * (TAU / RIBS), dk = 1 - lit; if (dk < 0.25) continue;
      const q2: string[] = []; for (let j = 0; j <= 6; j++) { const u = 0.98 - (j / 6) * (0.16 + dk * 0.46), w = Math.sin(u * Math.PI) * 0.085; q2.push(pol(aa + w, 1 + u).map(f).join(' ')); }
      ribs.push(<path key={i + 'h' + h} d={'M' + q2.join('L')} fill="none" stroke="#b98a40" strokeWidth={Math.min(3, 0.5 + R * 0.0022)} opacity={0.75} />);
    }
  }
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={C.x} cy={C.y} r={1300}><stop offset="0" stopColor="#174a3c" /><stop offset=".55" stopColor="#0c2f28" /><stop offset="1" stopColor="#061a17" /></radialGradient>
          <linearGradient id="hn" gradientUnits="userSpaceOnUse" x1={C.x - 500} y1={C.y - 500} x2={C.x + 500} y2={C.y + 500}><stop offset="0" stopColor="#3f5a3c" /><stop offset=".45" stopColor="#1f4335" /><stop offset="1" stopColor="#092620" /></linearGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset=".56" stopColor="#071d19" stopOpacity="0" /><stop offset=".74" stopColor="#071d19" stopOpacity=".93" /><stop offset="1" stopColor="#071d19" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd98a" stopOpacity=".5" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={zone(1, 1.985, A0, A1)} fill="url(#hn)" />
        {ribs}
        <path d={'M' + Array.from({length: 520}, (_, i) => pol(A0 + ((A1 - A0) * i) / 519, 1).map(f).join(' ')).join('L')} fill="none" stroke="#ffe2a0" strokeWidth={3.4} />
        <path d={'M' + Array.from({length: 520}, (_, i) => pol(A0 + ((A1 - A0) * i) / 519, 1.985).map(f).join(' ')).join('L')} fill="none" stroke="#c4953f" strokeWidth={2} />
        <circle cx={C.x} cy={C.y} r={150 + 16 * wave(t, 2)} fill="url(#gl)" />
        <rect width={W} height={H} fill="url(#fd)" />
        {Array.from({length: 46}, (_, i) => { const u = (t + i * 0.618) % 1, a = i * 2.4 + u * 1.6, r = 90 * Math.exp(u * 2.5); return <circle key={i} cx={C.x + Math.cos(a) * r} cy={C.y + Math.sin(a) * r} r={1 + u * 3.2} fill="#ffe9b4" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
        <path d={`M1500 ${H / 2 - 210}V${H / 2 + 210}`} stroke="#d9a950" strokeWidth={0} />
      </svg>
    </AbsoluteFill>
  );
};
