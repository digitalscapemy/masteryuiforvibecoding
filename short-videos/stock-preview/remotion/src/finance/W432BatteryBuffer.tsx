import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bateri kaca glossy berisi syiling: paras dicas dan dinyahcas sebagai simpanan penampan. */
const CX = 1200, T0 = 220, B0 = 850, RX = 210, RY = 50;
const COINS = (() => { const r = mulberry32(5), o: {x: number; y: number; r: number; z: number}[] = []; for (let l = 0; l < 26; l++) for (let i = 0; i < 6; i++) o.push({x: (r() - 0.5) * 290, y: l * 21 + r() * 14, r: (r() - 0.5) * 34, z: r()}); return o; })();
export const W432BatteryBuffer: React.FC = () => {
  const t = useT(), lv = 0.5 - 0.5 * Math.cos(TAU * (t + 0.12)), chg = Math.sin(TAU * (t + 0.12)) > 0, h = 90 + 440 * lv, top = B0 - 26 - h;
  const col = lv < 0.3 ? '#ff5b57' : lv < 0.62 ? '#ffc04a' : '#48e0c0', mix = (a: number, b: number) => a + (b - a) * lv;
  const amp = Math.abs(Math.sin(TAU * (t + 0.12)));
  const Body = (rf: boolean) => (
    <g>
      <path d={`M${CX - RX} ${T0}V${B0}A${RX} ${RY} 0 0 0 ${CX + RX} ${B0}V${T0}A${RX} ${RY} 0 0 0 ${CX - RX} ${T0}Z`} fill="#0c2c66" opacity={0.55} />
      <clipPath id={rf ? 'cr' : 'cb'}><path d={`M${CX - RX + 16} ${T0}V${B0 - 8}A${RX - 16} ${RY - 8} 0 0 0 ${CX + RX - 16} ${B0 - 8}V${T0}Z`} /></clipPath>
      <g clipPath={`url(#${rf ? 'cr' : 'cb'})`}><ellipse cx={CX} cy={top} rx={RX - 16} ry={RY - 8} fill="#b9761b" /><rect x={CX - RX} y={top} width={RX * 2} height={B0 - top + 50} fill="url(#gd)" />
        {COINS.map((c, i) => { const y = B0 + 14 - c.y; if (y < top - 14) return null; const near = Math.min(1, (y - top + 14) / 26); return <g key={i} transform={`translate(${CX + c.x} ${y - (1 - near) * 60}) rotate(${c.r})`} opacity={near}><path d="M-44 0A44 15 0 0 0 44 0V9A44 15 0 0 1 -44 9Z" fill="#96590f" /><ellipse rx={44} ry={15} fill={c.z > 0.5 ? '#ffd766' : '#f0b53a'} /><ellipse rx={30} ry={9} fill="none" stroke="#b9761b" strokeWidth={2.5} /><path d="M-36 -4A44 15 0 0 1 4 -14" stroke="#fff6cf" strokeWidth={3} fill="none" /></g>; })}
        {!rf && Array.from({length: 5}, (_, i) => { const u = (t * 6 + i / 5) % 1; return chg ? <g key={i} transform={`translate(${CX - 90 + i * 45} ${T0 + (top - T0) * u * u}) rotate(${u * 300 + i * 60})`} opacity={amp * Math.sin(Math.PI * Math.min(1, u * 1.02))}><ellipse rx={32} ry={12 + 14 * Math.abs(Math.sin(u * 9))} fill="#ffd766" stroke="#b9761b" strokeWidth={3} /></g> : null; })}</g>
      <path d={`M${CX - RX} ${T0}V${B0}A${RX} ${RY} 0 0 0 ${CX + RX} ${B0}V${T0}`} fill="url(#gl)" stroke="#a9d8ff" strokeWidth={4} strokeOpacity={0.6} /><path d={`M${CX - RX + 34} ${T0 + 60}V${B0 - 30}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.42} /><path d={`M${CX - RX + 74} ${T0 + 64}V${B0 - 200}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} /><path d={`M${CX + RX - 26} ${T0 + 90}V${B0 - 60}`} stroke="#7cc4ff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${CX + 60} ${B0 - 26 - 560 * k + 24}A${RX} ${RY} 0 0 0 ${CX + RX - 6} ${B0 - 26 - 560 * k - 10}`} stroke="#d8f0ff" strokeWidth={6} fill="none" opacity={0.65} strokeLinecap="round" />)}
      <path d={`M${CX - RX - 14} ${T0 - 44}V${T0 + 22}A${RX + 14} ${RY + 6} 0 0 0 ${CX + RX + 14} ${T0 + 22}V${T0 - 44}Z`} fill="url(#mt)" /><ellipse cx={CX} cy={T0 - 44} rx={RX + 14} ry={RY + 6} fill="#d7dfea" /><ellipse cx={CX} cy={T0 - 44} rx={RX - 30} ry={RY - 8} fill="#9fabbe" /><path d={`M${CX - 74} ${T0 - 96}V${T0 - 50}A74 20 0 0 0 ${CX + 74} ${T0 - 50}V${T0 - 96}Z`} fill="url(#mt)" /><ellipse cx={CX} cy={T0 - 96} rx={74} ry={20} fill="#eef3f9" />
      <path d={`M${CX - RX - 14} ${B0 - 8}V${B0 + 48}A${RX + 14} ${RY + 6} 0 0 0 ${CX + RX + 14} ${B0 + 48}V${B0 - 8}A${RX + 14} ${RY + 6} 0 0 1 ${CX - RX - 14} ${B0 - 8}Z`} fill="url(#mt)" /><path d={`M${CX - RX - 14} ${B0 + 20}A${RX + 14} ${RY + 6} 0 0 0 ${CX + RX + 14} ${B0 + 20}`} stroke={col} strokeWidth={9} fill="none" opacity={0.9} /></g>
  );
  const w = (s: number) => `M${CX + s * (RX + 14)} ${B0 + 24}C${CX + s * 420} ${B0 + 70} ${CX + s * 480} ${B0 - 60} ${CX + s * 1280} ${B0 - 20}`;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.62" cy="0.45" r="0.8"><stop offset="0" stopColor="#1f6fd8" /><stop offset="0.45" stopColor="#0f3a8c" /><stop offset="1" stopColor="#050f2e" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5210" /><stop offset="0.35" stopColor="#f0b53a" /><stop offset="1" stopColor="#7a450c" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfe4ff" stopOpacity="0.35" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#6fb6ff" stopOpacity="0.05" /><stop offset="1" stopColor="#bfe4ff" stopOpacity="0.4" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5f6c82" /><stop offset="0.25" stopColor="#f6f9fd" /><stop offset="0.5" stopColor="#a5b1c4" /><stop offset="0.85" stopColor="#4c586d" /><stop offset="1" stopColor="#8794aa" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c2f78" /><stop offset="1" stopColor="#040b22" /></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#071c4c" stopOpacity="0.55" /><stop offset="0.6" stopColor="#040b22" stopOpacity="1" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor={col} stopOpacity="0.5" /><stop offset="1" stopColor={col} stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{[[260, 260, 200], [1720, 200, 160], [560, 620, 120]].map(([x, y, r], i) => <circle key={i} cx={x + wave(t, 1, i * 0.3) * 26} cy={y + wave(t, 1, i * 0.3 + 0.25) * 20} r={r} fill="#5fb0ff" opacity={0.07} />)}
      <rect y={B0 + 30} width={W} height={H} fill="url(#fl)" /><ellipse cx={CX} cy={560} rx={560} ry={460} fill="url(#gw)" opacity={mix(0.35, 0.8)} />
      <g transform={`translate(0 ${2 * (B0 + 100)}) scale(1 -1)`}>{Body(true)}</g><rect y={B0 + 96} width={W} height={200} fill="url(#fd)" />
      {[-1, 1].map((s) => { const on = s < 0 ? chg : !chg; return <g key={s} fill="none"><path d={w(s)} stroke="#071436" strokeWidth={34} /><path d={w(s)} stroke="#2b4f96" strokeWidth={22} /><path d={w(s)} stroke="#6f9ee8" strokeWidth={5} transform="translate(0 -6)" opacity={0.7} /><path d={w(s)} stroke={s < 0 ? '#48e0c0' : '#ffc04a'} strokeWidth={9} strokeDasharray="34 46" strokeDashoffset={(s < 0 ? 1 : -1) * 80 * 14 * t} opacity={on ? amp : 0} strokeLinecap="round" /></g>; })}
      {Body(false)}
      <g transform={`translate(${CX} 545)`} opacity={0.96}><circle r={76} fill="#071c4c" opacity={0.5} /><path d="M12 -56L-34 12H-4L-14 56L36 -14H4Z" fill="#fff" stroke={col} strokeWidth={6} strokeLinejoin="round" /></g>
    </svg></AbsoluteFill>
  );
};
