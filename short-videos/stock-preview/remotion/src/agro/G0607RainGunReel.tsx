import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Poster retro: meriam air menyapu kiri kanan, jet melengkung pecah jadi titis, gegelung hos berputar. */
const GX = 1230, GY = 640;
const r = mulberry32(3), DR = R(150, () => ({p: r(), s: r(), k: 2 + Math.floor(r() * 2), o: (r() - 0.5)}));
export const G0607RainGunReel: React.FC = () => {
  const t = useT();
  const sw = 0.5 + 0.5 * wave(t, 1), L = mix(900, 1120, sw), hh = mix(470, 380, sw);
  const at = (u: number) => [GX - 52 - L * u, GY - 62 - hh * 4 * u * (1 - u) * 0.8 - 30 * u + 420 * u * u * u];
  return (
    <Sv bg="#f7b267">
      <defs><G id="sk" c={['#124559', '#2a8a8c 1 .3', '#f4c06a 1 .62', '#f08a3c']} /><G id="dr" h c={['#b7402a', '#e5673b', '#8f2c1e']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={620} cy={690} r={250} fill="#ffe2a0" />{R(7, (i) => <rect key={i} x={340} y={570 + i * 34} width={560} height={5 + i * 2.4} fill="#f4a957" />)}
      <path d="M0 720L260 610L520 690L820 600L1180 700L1500 590L1920 690V820H0Z" fill="#c8553a" /><path d="M0 760L340 690L700 760L1100 690L1560 760L1920 700V860H0Z" fill="#9c3b30" />
      {/* jet */}
      {R(5, (k) => <path key={k} d={pa(R(34, (i) => { const u = i / 33, p = at(u); return [p[0], p[1] + (k - 2) * 15 * u * (1 + 0.5 * wave(t, 4, u * 2 + k * 0.2))]; }), '')} fill="none" stroke={['#ffffff', '#bff1ec', '#ffffff', '#5cc7c4', '#dffaf6'][k]} strokeWidth={17 - Math.abs(k - 2) * 4} strokeLinecap="round" strokeDasharray={k === 2 ? undefined : '70 30'} strokeDashoffset={t * 100 * (12 + k)} opacity={0.92} />)}
      {DR.map((d, i) => { const u = fr(t * d.k * 3 + d.p), q = 0.35 + 0.65 * d.s, p = at(q), f = u * u * (880 - p[1]); return p[1] + f < 890 ? <path key={i} d={`M${p[0] + d.o * 90 - u * 40} ${p[1] + f}l-4 ${12 + 20 * u}`} stroke={i % 3 ? '#ffffff' : '#7fdad4'} strokeWidth={5} strokeLinecap="round" opacity={0.9 * (1 - u * 0.4)} /> : null; })}
      {/* jagung berlapis */}
      {[[800, '#1f6f5c', 0.8, 24], [880, '#155246', 1.05, 20], [985, '#0c3a36', 1.4, 15]].map(([y, c, s, n], k) => <g key={k} fill={c as string}><rect y={+y - 10} width={W} height={400} />{R(+n, (i) => { const x = (i + 0.5) * (W / +n) + (k % 2) * 20; return <g key={i} transform={`translate(${x} ${+y + 10}) scale(${s}) rotate(${2.4 * wave(t, 2, i * 0.13 + k * 0.3)})`}><path d="M-5 0L-3 -120H3L5 0Z" /><path d="M0 -30C-40 -70 -62 -60 -74 -26C-50 -46 -28 -38 0 -14ZM0 -56C40 -96 64 -84 76 -50C52 -70 28 -62 0 -40ZM0 -84C-32 -118 -52 -112 -62 -84C-42 -98 -22 -92 0 -70Z" /><path d="M0 -112L-16 -150M0 -112L0 -160M0 -112L16 -148" stroke={c as string} strokeWidth={6} strokeLinecap="round" /><ellipse cx={10} cy={-64} rx={9} ry={24} fill="#f2a33a" transform="rotate(16 10 -64)" /></g>; })}</g>)}
      {/* pelantar meriam */}
      <g transform={`translate(${GX} ${GY})`}>
        <path d="M0 0L-70 250M0 0L70 250M-52 170H52" stroke="#2b1b17" strokeWidth={16} strokeLinecap="round" /><rect x={-16} y={-16} width={32} height={80} fill="#d9dfd8" stroke="#2b1b17" strokeWidth={5} />
        <g transform={`rotate(${mix(40, 33, sw)})`}><path d="M10 -22H-96L-120 -11V11L-96 22H10Z" fill="#f4c542" stroke="#2b1b17" strokeWidth={6} /><path d="M-60 -22V22M-30 -22V22" stroke="#2b1b17" strokeWidth={5} /><g transform={`translate(-112 -20) rotate(${20 * wave(t, 20)})`}><path d="M0 0L-24 -26L-44 -20" stroke="#2b1b17" strokeWidth={9} fill="none" strokeLinecap="round" /></g></g><circle r={24} fill="#d9dfd8" stroke="#2b1b17" strokeWidth={6} /><circle r={8} fill="#2b1b17" />
        {[-70, 70].map((x) => <g key={x}><circle cx={x} cy={252} r={38} fill="#2b1b17" /><circle cx={x} cy={252} r={16} fill="#f4c542" /></g>)}</g>
      {/* gegelung */}
      <path d={`M${GX + 10} 690C1330 720 1390 850 1560 900`} stroke="#2b1b17" strokeWidth={20} fill="none" /><path d={`M${GX + 10} 690C1330 720 1390 850 1560 900`} stroke="#3f8f8a" strokeWidth={11} fill="none" />
      <g transform="translate(1610 760)"><path d="M-150 210L0 0L150 210" stroke="#2b1b17" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M-190 212H210" stroke="#2b1b17" strokeWidth={18} />
        <g transform={`rotate(${t * 180})`}><circle r={190} fill="url(#dr)" stroke="#2b1b17" strokeWidth={10} />{R(7, (i) => <circle key={i} r={174 - i * 17} fill="none" stroke={i % 2 ? '#1f5f60' : '#3f8f8a'} strokeWidth={15} />)}<circle r={56} fill="#f4c542" stroke="#2b1b17" strokeWidth={8} />{R(8, (i) => <path key={i} d="M0 -58V-186" stroke="#f7e3bf" strokeWidth={9} transform={`rotate(${i * 45})`} />)}<circle r={15} fill="#2b1b17" /></g>
        {[-120, 130].map((x) => <g key={x}><circle cx={x} cy={232} r={44} fill="#2b1b17" /><circle cx={x} cy={232} r={19} fill="#f7e3bf" /></g>)}</g>
    </Sv>
  );
};
