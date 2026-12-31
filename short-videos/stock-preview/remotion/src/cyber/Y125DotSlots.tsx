import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Neumorphic: titik kod sekali guna diisi satu demi satu, kemudian disedut keluar melalui tiub. */
const N = 6, X = (i: number) => 470 + i * 164, Y = 730;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const PIPE = 'M880 470C880 300 960 250 1090 250H1330C1500 250 1560 330 1560 420V470C1560 560 1640 600 1720 600H1990';

export const Y125DotSlots: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.36) % 1;
  const inn = (i: number) => 0.05 + i * 0.055, out = (i: number) => 0.5 + i * 0.055;
  const suck = ss(0.45, 0.5, t) * (1 - ss(0.86, 0.92, t));
  return (
    <AbsoluteFill style={{background: '#e3e8f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef2f8" /><stop offset="1" stopColor="#d3dae6" /></linearGradient>
          <linearGradient id="up" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6f9fd" /><stop offset="1" stopColor="#d8dfea" /></linearGradient>
          <linearGradient id="dn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bcc6d6" /><stop offset=".5" stopColor="#dce3ed" /><stop offset="1" stopColor="#f3f7fc" /></linearGradient>
          <radialGradient id="ds"><stop offset=".55" stopColor="#a5b1c5" stopOpacity=".6" /><stop offset="1" stopColor="#a5b1c5" stopOpacity="0" /></radialGradient>
          <radialGradient id="ls"><stop offset=".55" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="rd" cx=".34" cy=".3"><stop offset="0" stopColor="#ff9d92" /><stop offset=".5" stopColor="#f04e4a" /><stop offset="1" stopColor="#b81f35" /></radialGradient>
          <filter id="b1" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kad timbul */}
        <g filter="url(#b1)"><rect x={322} y={592} width={1140} height={340} rx={80} fill="#a9b5c9" opacity={0.75} /><rect x={278} y={538} width={1140} height={340} rx={80} fill="#fff" /></g>
        <rect x={300} y={560} width={1140} height={350} rx={80} fill="url(#up)" />
        {Array.from({length: N}, (_, i) => {
          const f = ss(inn(i), inn(i) + 0.04, t), o = ss(out(i) - 0.012, out(i) + 0.02, t);
          return <g key={i}><circle cx={X(i)} cy={Y} r={62} fill="url(#dn)" /><circle cx={X(i)} cy={Y} r={51} fill="#e2e8f1" /><circle cx={X(i)} cy={Y} r={62} fill="none" stroke="#f04e4a" strokeWidth={5} opacity={f * (1 - o) * 0.55} pathLength={1} strokeDasharray={`${f} 2`} transform={`rotate(-90 ${X(i)} ${Y})`} />
            {f > 0 && o < 1 && <g transform={`translate(${X(i)} ${Y - o * 60}) scale(${(1 + Math.sin(f * Math.PI) * 0.35) * f * (1 - o * 0.4)})`}><circle cx={8} cy={12} r={40} fill="url(#ds)" /><circle r={31} fill="url(#rd)" /></g>}</g>;
        })}
        {/* titik naik ke corong */}
        {Array.from({length: N}, (_, i) => { const u = (t - out(i)) / 0.07; if (u <= 0 || u >= 1) return null; const e = u * u, x = X(i) + (880 - X(i)) * e, y = Y - 60 + (500 - Y + 60) * (e * 0.8 + u * 0.2) - Math.sin(Math.PI * u) * 24; return <g key={i} transform={`translate(${x} ${y}) scale(${1 - e * 0.3})`}><circle cx={8} cy={12} r={38} fill="url(#ds)" /><circle r={29} fill="url(#rd)" /></g>; })}
        {[0, 1, 2].map((k) => { const u = (t * 8 + k / 3) % 1; return <path key={k} d={`M${880 - 210 * (1 - u)} ${650 - u * 120}Q880 ${600 - u * 90} ${880 + 210 * (1 - u)} ${650 - u * 120}`} fill="none" stroke="#f04e4a" strokeWidth={6} strokeLinecap="round" opacity={suck * Math.sin(Math.PI * u) * 0.35} />; })}
        {/* tiub */}
        <g fill="none" strokeLinecap="butt"><path d={PIPE} stroke="#a9b5c9" strokeWidth={84} transform="translate(16 20)" opacity={0.55} filter="url(#b1)" /><path d={PIPE} stroke="#fff" strokeWidth={84} transform="translate(-9 -10)" opacity={0.8} /><path d={PIPE} stroke="#d5dce8" strokeWidth={82} /><path d={PIPE} stroke="#eaeff6" strokeWidth={64} /><path d={PIPE} stroke="#c9d2e0" strokeWidth={46} /></g>
        <PipeDots t={t} out={out} />
        <path d={PIPE} fill="none" stroke="#fff" strokeWidth={11} transform="translate(-13 -15)" opacity={0.75} strokeLinecap="round" />
        <path d="M790 540L846 440H914L970 540Z" fill="url(#up)" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d="M790 540H970L962 556H798Z" fill="#b9c4d5" />
      </svg>
    </AbsoluteFill>
  );
};
// kedudukan di sepanjang tiub (hampiran segmen)
const SEG: [number, number][] = (() => { const o: [number, number][] = [], bz = (a: number[], b: number[], c: number[], d: number[]) => { for (let i = 0; i <= 24; i++) { const u = i / 24, v = 1 - u; o.push([0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]) as [number, number]); } }; bz([880, 470], [880, 300], [960, 250], [1090, 250]); bz([1090, 250], [1170, 250], [1250, 250], [1330, 250]); bz([1330, 250], [1500, 250], [1560, 330], [1560, 420]); bz([1560, 420], [1560, 437], [1560, 453], [1560, 470]); bz([1560, 470], [1560, 560], [1640, 600], [1720, 600]); bz([1720, 600], [1810, 600], [1900, 600], [1990, 600]); return o; })();
const CUM = SEG.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - SEG[i - 1][0], p[1] - SEG[i - 1][1]) : 0], []);
const at = (u: number): [number, number] => { const L = u * CUM[CUM.length - 1]; let i = CUM.findIndex((c) => c >= L); if (i < 1) i = 1; const k = (L - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1); return [SEG[i - 1][0] + (SEG[i][0] - SEG[i - 1][0]) * k, SEG[i - 1][1] + (SEG[i][1] - SEG[i - 1][1]) * k]; };
const PipeDots: React.FC<{t: number; out: (i: number) => number}> = ({t, out}) => <g>{Array.from({length: N}, (_, i) => { const u = (((t - out(i) - 0.066) % 1) + 1) % 1 / 0.2; if (u >= 1) return null; const [x, y] = at(u); return <circle key={i} cx={x} cy={y} r={21} fill="url(#rd)" />; })}</g>;
