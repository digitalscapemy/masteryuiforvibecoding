import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Darkfield: garis luar bercahaya, mahkota silia metakronal, pusaran alga masuk ke mulut, mastaks mengunyah. */
const r = mulberry32(35), AL = R(70, () => [r(), r(), r(), r() > 0.5 ? 1 : -1]), DS = R(90, () => [r() * W, r() * H, r(), r()]);
export const G0735RotiferCrown: React.FC = () => {
  const t = useT();
  const br = 1 + 0.03 * wave(t, 2), cr = [-1, 1];
  return (
    <Sv bg="#050604">
      <defs><G id="b" r c={['#2a2208', '#0c0b05 1 .6', '#030303']} u="0.38 0.5 0.7" /><G id="bd" r c={['#ffe9a8 .3', '#f2b53c .22 .6', '#ffd76a .55 .93', '#fff3c8 .75']} /><G id="gl" r c={['#ffcf5a .5', '#ffcf5a 0']} /><G id="eg" r c={['#fff0c0 .9', '#c9882c .7 .7', '#ffe9a8 .95']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{DS.map((d, i) => <circle key={i} cx={d[0] + 20 * wave(t, 1, d[3])} cy={d[1] + 14 * wave(t, 1, d[2] + 0.25)} r={1.5 + d[2] * 3} fill="#ffe3a0" opacity={0.15 + 0.3 * d[3]} />)}
      <g transform={`translate(740 560) rotate(${5 * wave(t, 1)}) scale(0.87)`}>
        <ellipse cy={40} rx={480} ry={470} fill="url(#gl)" opacity={0.45} />
        {/* alga dipusar */}
        {AL.map((a, i) => { const u = fr(t * (1 + (i % 2)) + a[0]), th = (1 - u) * (3.6 + 1.5 * a[1]) * a[3], q = 16 + 300 * (1 - u) ** 0.9 * (0.6 + 0.6 * a[2]), x = a[3] * 110 * (1 - u) ** 0.5 + Math.sin(th) * q, y = mix(-330, -190, u) - Math.cos(th) * q * 0.62 - 60 * (1 - u); return <circle key={i} cx={x} cy={y} r={7 + 6 * a[1]} fill={i % 3 ? '#9fe05a' : '#e9ff9a'} opacity={0.9 * Math.min(1, u * 5, (1 - u) * 8)} />; })}
        {/* kaki */}
        <path d={`M-34 330C-40 400 ${-20 + 26 * wave(t, 2)} 430 ${10 + 40 * wave(t, 2)} 470M34 330C30 400 ${30 + 26 * wave(t, 2)} 420 ${46 + 40 * wave(t, 2)} 462`} stroke="#ffd76a" strokeWidth={8} fill="none" /><path d={`M${10 + 40 * wave(t, 2)} 470l-26 44M${46 + 40 * wave(t, 2)} 462l22 46`} stroke="#fff0c0" strokeWidth={9} strokeLinecap="round" />{[390, 420].map((y) => <path key={y} d={`M${-28 + 14 * wave(t, 2)} ${y}h${54}`} stroke="#ffd76a" strokeWidth={4} opacity={0.6} />)}
        <g transform={`scale(${br} ${2 - br})`}>
          <path d="M-130 -200C-230 -110 -240 130 -130 270C-90 330 -50 350 0 350C50 350 90 330 130 270C240 130 230 -110 130 -200C80 -230 -80 -230 -130 -200Z" fill="url(#bd)" stroke="#ffe9a8" strokeWidth={9} /><path d="M-150 -150C-205 -60 -205 110 -120 240" stroke="#fff6d8" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
          {R(7, (i) => <path key={i} d={`M${-170 - 14 * hp(i / 6)} ${-110 + i * 54}Q0 ${-90 + i * 54} ${170 + 14 * hp(i / 6)} ${-110 + i * 54}`} stroke="#ffd76a" strokeWidth={3} fill="none" opacity={0.28} />)}
          {/* usus + mastaks */}
          <path d="M-60 10C-90 60 -70 130 -30 160C0 190 50 170 66 120C80 70 70 20 40 0Z" fill="#a8c43c" opacity={0.65} stroke="#e9ff9a" strokeWidth={5} />{R(12, (i) => { const a = TAU * (i / 12 + t); return <circle key={i} cx={4 + Math.cos(a) * 44} cy={84 + Math.sin(a) * 50} r={9} fill={i % 2 ? '#e9ff9a' : '#7fb52c'} opacity={0.8} />; })}<path d="M0 -190V-90" stroke="#fff0c0" strokeWidth={19} opacity={0.5} strokeLinecap="round" />{cr.map((s) => <g key={s} transform={`translate(0 -50) rotate(${s * (8 + 16 * wave(t, 8))})`}><path d={`M${s * 4} -36C${s * 54} -40 ${s * 60} 30 ${s * 8} 42C${s * 26} 10 ${s * 26} -10 ${s * 4} -36Z`} fill="#ffdf8a" stroke="#fff6d8" strokeWidth={5} /></g>)}
          <circle cx={0} cy={-152} r={15} fill="#ff5a3c" /><circle cx={-4} cy={-156} r={5} fill="#ffd0b0" />
          <ellipse cx={-110} cy={190} rx={44} ry={56} fill="url(#eg)" stroke="#fff0c0" strokeWidth={5} transform="rotate(20 -110 190)" /><ellipse cx={100} cy={210} rx={42} ry={54} fill="url(#eg)" stroke="#fff0c0" strokeWidth={5} transform="rotate(-22 100 210)" />
        </g>
        {/* mahkota dua cakera */}
        {cr.map((s) => <g key={s} transform={`translate(${s * 106} -262) rotate(${s * 9})`}>{R(44, (i) => { const a = (i / 44) * TAU, w = Math.sin(TAU * (t * 10 * s - i / 44 * 6)), x = Math.cos(a) * 112, y = Math.sin(a) * 38, L = 40 + 12 * w, b = a + 0.5 * w + 0.35 * s; return <path key={i} d={`M${x} ${y}Q${x + Math.cos(a) * L * 0.6} ${y + Math.sin(a) * L * 0.4 - 12} ${x + Math.cos(b) * L} ${y + Math.sin(b) * L * 0.6 - 24}`} stroke={w > 0.3 ? '#ffffff' : '#ffd76a'} strokeWidth={w > 0.3 ? 6 : 4} strokeLinecap="round" fill="none" opacity={w > 0.3 ? 1 : 0.65} />; })}<ellipse rx={112} ry={38} fill="#ffdf8a" fillOpacity={0.35} stroke="#fff6d8" strokeWidth={9} /><ellipse rx={70} ry={20} fill="#2a2208" opacity={0.5} /></g>)}
      </g>
    </Sv>
  );
};
