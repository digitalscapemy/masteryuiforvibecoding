import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kartun lembut: tong hujan menggembung bila penuh, air turun paip, pili menitis ke tin penyiram. */
export const G0629RainBarrel: React.FC = () => {
  const t = useT();
  const lv = 0.5 - 0.5 * Math.cos(TAU * t), sq = 1 + 0.012 * wave(t, 4), dr = fr(t * 6);
  return (
    <Sv bg="#cdeee0">
      <defs><G id="sk" c={['#bfe3ea', '#e4f6e6']} /><G id="wd" h c={['#c97b45', '#f0a869 1 .3', '#e39350 1 .6', '#a85f33']} /><G id="wa" c={['#9fe3f5', '#4fb3dc']} /><G id="ml" h c={['#ffffff', '#e2edf0', '#b7cdd4']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {R(46, (i) => { const u = fr(t * (4 + (i % 2)) + i * 0.381), x = (i * 137) % (W + 200); return <path key={i} d={`M${x - u * 60} ${-60 + u * 1020}l-6 34`} stroke="#8ccbe0" strokeWidth={6} strokeLinecap="round" opacity={0.6} />; })}
      <path d={wl(-10, W + 10, 40, (x) => 760 - 50 * Math.sin(x / 260 + 1)) + 'V1090H-10Z'} fill="#a8dfae" /><path d={wl(-10, W + 10, 40, (x) => 880 - 16 * Math.sin(x / 190)) + 'V1090H-10Z'} fill="#7fcf8f" />
      {/* rumah */}
      <path d="M-10 190H470V930H-10Z" fill="#fff2dc" />{R(8, (i) => <path key={i} d={`M-10 ${270 + i * 84}H470`} stroke="#f1dcb9" strokeWidth={7} />)}<rect x={90} y={380} width={220} height={250} rx={18} fill="#ff9f6b" /><rect x={110} y={400} width={180} height={210} rx={9} fill="#9fdcec" /><path d="M200 400V610M110 505H290" stroke="#ff9f6b" strokeWidth={13} /><path d="M128 560L180 420M214 590L270 440" stroke="#e8fbff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /><rect x={70} y={626} width={260} height={34} rx={12} fill="#e8824f" />{R(5, (i) => <g key={i} transform={`translate(${110 + i * 45} 626) rotate(${5 * wave(t, 2, i * 0.2)})`}><path d="M0 0V-40" stroke="#4fa868" strokeWidth={7} /><circle cy={-50} r={19} fill={['#ff7f9f', '#ffd45c', '#fff'][i % 3]} /><circle cy={-50} r={8} fill="#f08a3c" /></g>)}
      <path d="M-20 200L440 40Q520 30 540 96L520 190Z" fill="#6fb6a5" /><path d="M-20 200L520 190" stroke="#4b9484" strokeWidth={14} /><path d="M-10 196H560Q580 196 580 220Q578 246 550 246H-10Z" fill="url(#ml)" stroke="#8fb0b8" strokeWidth={5} />
      {/* paip turun */}
      <path d="M548 226V300Q548 340 600 350Q650 362 650 410V452" stroke="#8fb0b8" strokeWidth={54} fill="none" /><path d="M548 226V300Q548 340 600 350Q650 362 650 410V452" stroke="#e6f1f3" strokeWidth={42} fill="none" /><path d="M540 236V300Q540 330 590 342" stroke="#fff" strokeWidth={10} fill="none" />
      {[-12, 0, 12].map((o, i) => <path key={i} d={`M${650 + o} 452V${556}`} stroke={i === 1 ? '#e4f8ff' : '#5fc0e4'} strokeWidth={13} strokeDasharray="34 12" strokeDashoffset={-t * 46 * (12 + i)} strokeLinecap="round" />)}
      {/* tong */}
      <g transform={`translate(680 ${930}) scale(${sq} ${2 - sq})`}>
        <ellipse cy={6} rx={250} ry={30} fill="#4f9a66" opacity={0.5} /><path d="M-170 0V-26H170V0Z" fill="#8a5a3c" /><path d="M-160 -26H-120V26H-160ZM120 -26H160V26H120Z" fill="#6f4630" />
        <path d="M-170 -390C-214 -260 -214 -160 -166 -26H166C214 -160 214 -260 170 -390Z" fill="url(#wd)" stroke="#7d4526" strokeWidth={8} />{[-108, -54, 0, 54, 108].map((x) => <path key={x} d={`M${x * 0.98} -388C${x * 1.24} -260 ${x * 1.24} -160 ${x * 0.96} -28`} stroke="#9a5a32" strokeWidth={6} fill="none" />)}
        {[-330, -96].map((y) => <path key={y} d={`M${-190 - (y < -200 ? -2 : -2)} ${y}Q0 ${y + 40} 190 ${y}V${y + 34}Q0 ${y + 74} -190 ${y + 34}Z`} fill="#7f99a3" stroke="#566f79" strokeWidth={5} />)}
        <ellipse cy={-390} rx={172} ry={36} fill="#7d4526" /><ellipse cy={-388} rx={156} ry={28} fill="#4a2716" /><clipPath id="o"><ellipse cy={-388} rx={156} ry={28} /></clipPath><g clipPath="url(#o)"><ellipse cy={-366 - 16 * lv} rx={156} ry={28} fill="url(#wa)" />{[0, 1, 2].map((i) => { const u = fr(t * 5 + i / 3); return <ellipse key={i} cx={-30} cy={-374 - 12 * lv} rx={12 + 110 * u} ry={3 + 18 * u} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - u} />; })}</g>
        {R(8, (i) => { const u = fr(t * 6 + i / 8), s = i % 2 ? 1 : -1; return <circle key={i} cx={-30 + s * (14 + 60 * u)} cy={-384 - 130 * u * (1 - u) * (1 + (i % 3) * 0.3)} r={8 * hp(u)} fill="#8fdcf4" />; })}
        {/* muka comel objek */}
        <circle cx={-56} cy={-206} r={15} fill="#4a2716" /><circle cx={56} cy={-206} r={15} fill="#4a2716" /><circle cx={-51} cy={-212} r={5} fill="#fff" /><circle cx={61} cy={-212} r={5} fill="#fff" /><path d="M-24 -190Q0 -162 24 -190" stroke="#4a2716" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-92} cy={-182} rx={20} ry={12} fill="#ff9f8f" opacity={0.7} /><ellipse cx={92} cy={-182} rx={20} ry={12} fill="#ff9f8f" opacity={0.7} />
      </g>
      {/* pili + titis */}
      <path d="M870 800H930Q950 800 950 822V838" stroke="#d99a2b" strokeWidth={26} fill="none" /><rect x={894} y={758} width={12} height={34} fill="#d99a2b" /><rect x={868} y={746} width={64} height={18} rx={9} fill="#ffc94f" /><path d={`M950 ${842 + 44 * dr * dr}q-13 20 0 28q13 -8 0 -28z`} fill="#4fb3dc" opacity={dr > 0.9 ? 0 : 1} />
      {/* tin penyiram */}
      <g transform="translate(980 970)"><ellipse cy={26} rx={130} ry={16} fill="#4f9a66" opacity={0.45} /><path d="M88 -10L180 -96L196 -80L100 30Z" fill="#f2744e" /><path d="M164 -118L216 -66L200 -54L152 -102Z" fill="#ff9a73" /><path d="M-84 -60Q-150 -60 -140 0Q-136 20 -84 10" stroke="#f2744e" strokeWidth={17} fill="none" /><path d="M-90 -86H76L96 26H-96Z" fill="#ff8b60" /><path d="M-90 -86H76L80 -62H-91Z" fill="#ffb18f" /><ellipse cx={-7} cy={-86} rx={83} ry={15} fill="#b84e2e" /><ellipse cx={-7} cy={-83} rx={74} ry={11} fill="#8fdcf4" />{[0, 1].map((i) => { const u = fr(t * 6 + i / 2); return <ellipse key={i} cx={-28} cy={-83} rx={6 + 40 * u} ry={2 + 7 * u} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - u} />; })}</g>
      {R(13, (i) => { const x = 1230 + i * 56, y = 950 + ((i * 47) % 90), c = ['#ff7f9f', '#ffd45c', '#ffffff', '#b79cf0'][i % 4]; return <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, i * 0.13)})`}><path d="M0 40V-46" stroke="#3f9a5c" strokeWidth={8} /><path d="M0 14Q-34 4 -40 -24Q-6 -22 0 8ZM0 2Q30 -8 36 -34Q6 -32 0 -4Z" fill="#4fb36c" />{R(5, (k) => <circle key={k} cx={Math.cos(k * 1.257) * 19} cy={-62 + Math.sin(k * 1.257) * 19} r={15} fill={c} />)}<circle cy={-62} r={11} fill="#f2a13c" /></g>; })}
    </Sv>
  );
};
