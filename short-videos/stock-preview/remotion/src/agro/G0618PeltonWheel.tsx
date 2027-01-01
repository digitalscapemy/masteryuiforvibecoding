import React from 'react';
import {H, mulberry32, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Logam: roda Pelton dengan 18 sudu berkembar, jet memukul dari bawah kiri, percikan radial. */
const CX = 1230, CY = 540, N = 18, r = mulberry32(28), SP = R(130, () => ({p: r(), a: r(), v: 0.5 + r() * 0.8, s: 3 + r() * 7, k: 3 + Math.floor(r() * 3)}));
export const G0618PeltonWheel: React.FC = () => {
  const t = useT();
  const rot = t * 360 * (36 / N); // dua pusingan
  return (
    <Sv bg="#10181c">
      <defs><G id="bg" r c={['#35505a', '#18262c', '#0a1013']} u="0.64 0.5 0.75" /><G id="st" c={['#f4fafc', '#9fb2ba', '#4d6069']} /><G id="bz" c={['#ffe2a3', '#d4933a', '#7b4a14']} /><G id="bk" r c={['#ffffff', '#c3d2d8', '#5f747d']} u="0.35 0.3 0.8" /><G id="jt" c={['#8fd6f2', '#ffffff', '#6fbfe4']} /><G id="ds" r c={['#dfe9ec', '#94a8b0', '#5b6f78', '#aebfc6', '#5a6d75']} u="0.4 0.35 0.75" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {R(8, (i) => <path key={i} d={`M${i * 260 - 60} 0V1080`} stroke="#20323a" strokeWidth={4} />)}{R(5, (i) => <path key={i} d={`M0 ${i * 240 + 60}H${W}`} stroke="#20323a" strokeWidth={4} />)}{R(40, (i) => <circle key={i} cx={(i % 8) * 260 - 30} cy={Math.floor(i / 8) * 240 + 88} r={7} fill="#2c434d" />)}
      <circle cx={CX + 22} cy={CY + 34} r={500} fill="#05090b" opacity={0.5} />
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={520} fill="none" stroke="#2c434d" strokeWidth={44} /><circle r={520} fill="none" stroke="#4d6872" strokeWidth={6} />{R(24, (i) => <circle key={i} r={10} fill="url(#st)" transform={`rotate(${i * 15}) translate(0 -520)`} />)}
        {/* sudu */}
        {R(N, (i) => <g key={i} transform={`rotate(${rot + (i * 360) / N})`}><path d="M-22 -250H22L16 -330H-16Z" fill="url(#st)" stroke="#2c3a41" strokeWidth={4} />
          <g transform="translate(0 -392)"><path d="M-66 -46C-70 -72 -18 -74 0 -58C18 -74 70 -72 66 -46C70 22 46 74 0 74C-46 74 -70 22 -66 -46Z" fill="#6f848d" stroke="#26333a" strokeWidth={5} /><path d="M-54 -40C-54 -56 -18 -56 -5 -44V58C-38 56 -56 12 -54 -40Z" fill="url(#bk)" /><path d="M54 -40C54 -56 18 -56 5 -44V58C38 56 56 12 54 -40Z" fill="url(#bk)" /><path d="M-44 -28C-46 6 -34 34 -18 46C-32 20 -34 -6 -28 -36Z" fill="#33464f" opacity={0.55} /><path d="M44 -28C46 6 34 34 18 46C32 20 34 -6 28 -36Z" fill="#33464f" opacity={0.35} /><path d="M0 -56V66" stroke="#fff" strokeWidth={5} /></g></g>)}
        <g transform={`rotate(${rot})`}><circle r={272} fill="url(#ds)" stroke="#26333a" strokeWidth={6} />{R(9, (i) => <g key={i} transform={`rotate(${i * 40})`}><circle cy={-196} r={33} fill="#172228" /><circle cy={-196} r={33} fill="none" stroke="#e7f1f4" strokeWidth={4} opacity={0.6} /></g>)}{R(18, (i) => <g key={i} transform={`rotate(${i * 20 + 10}) translate(0 -246)`}><path d="M-11 -6L0 -12L11 -6V6L0 12L-11 6Z" fill="url(#bz)" /></g>)}<circle r={122} fill="url(#bz)" stroke="#4f2f0b" strokeWidth={5} />{R(6, (i) => <circle key={i} r={13} fill="#4f2f0b" transform={`rotate(${i * 60}) translate(0 -88)`} />)}</g>
        <circle r={58} fill="url(#st)" stroke="#26333a" strokeWidth={5} /><g transform={`rotate(${rot})`}><path d="M-9 -58H9V-38H-9Z" fill="#26333a" /></g><path d="M-252 -96A270 270 0 0 1 -60 -262" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5} />
      </g>
      {/* muncung + jet */}
      <g transform={`translate(${CX - 360} ${CY + 250}) rotate(-52)`}>
        <rect x={-560} y={-25} width={600} height={50} fill="url(#jt)" /><path d="M-560 -12H30M-560 9H30" stroke="#fff" strokeWidth={7} strokeDasharray="70 40" strokeDashoffset={-t * 110 * 24} /><path d="M-560 -1H30" stroke="#4fa9d4" strokeWidth={5} strokeDasharray="46 64" strokeDashoffset={-t * 110 * 20} />
        <path d="M-700 -104H-420L-330 -36V36L-420 104H-700Z" fill="url(#bz)" stroke="#4f2f0b" strokeWidth={6} /><path d="M-440 -116V116M-470 -116V116" stroke="#4f2f0b" strokeWidth={7} /><rect x={-474} y={-122} width={36} height={244} fill="url(#st)" stroke="#26333a" strokeWidth={5} /></g>
      {SP.map((s, i) => { const u = fr(t * s.k + s.p), an = -0.9 - s.a * 2.5 + (s.a > 0.72 ? -1.3 : 0), d = 60 + 560 * u * s.v, x = CX - 352 + Math.cos(an) * d, y = CY + 226 + Math.sin(an) * d * 0.9 + 420 * u * u; return <path key={i} d={`M${x} ${y}l${-Math.cos(an) * s.s * 3} ${-Math.sin(an) * s.s * 3 - u * 22}`} stroke={i % 3 ? '#e8f8ff' : '#7fc8ea'} strokeWidth={s.s} strokeLinecap="round" opacity={0.9 * hp(Math.min(1, u * 1.02))} />; })}
    </Sv>
  );
};
