import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Flat Jepun: penekan turun naik, lapisan sisa dan dedak mampat, gelembung, pili menitis ke cawan. */
export const G0667BokashiBucket: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t * 2), pr = 26 * k, K = '#3b2a26', X = 640;
  const Ly = [['#7fa85a', 74], ['#f0c465', 30], ['#d9663c', 74], ['#f0c465', 30], ['#b98a5a', 80], ['#f0c465', 30], ['#6b8f4a', 66]] as [string, number][]; const sm = 384, s = (sm - pr * 1.4) / sm; let y = 866;
  return (
    <Sv bg="#f6ead3">
      <rect width={W} height={H} fill="#f6ead3" /><circle cx={X} cy={500} r={440} fill="#c8442f" />
      {R(3, (j) => R(9, (i) => <path key={`${j}${i}`} d={`M${1200 + i * 84 + (j % 2) * 42} ${150 + j * 34}a42 42 0 0 1 84 0M${1214 + i * 84 + (j % 2) * 42} ${150 + j * 34}a28 28 0 0 1 56 0`} stroke="#e9cfa4" strokeWidth={5} fill="none" />))}
      <rect y={930} width={W} height={160} fill="#e3c594" /><path d="M0 930H1920" stroke={K} strokeWidth={9} />{R(9, (i) => <path key={i} d={`M${60 + i * 220} ${980 + (i % 2) * 44}h${110 + (i % 3) * 30}`} stroke="#c9a468" strokeWidth={6} strokeLinecap="round" />)}
      {/* baldi dipotong */}
      <path d={`M${X - 250} 330L${X - 216} 926H${X + 216}L${X + 250} 330Z`} fill="#fffaf0" stroke={K} strokeWidth={11} strokeLinejoin="round" />
      <clipPath id="b"><path d={`M${X - 232} 350L${X - 200} 908H${X + 200}L${X + 232} 350Z`} /></clipPath><g clipPath="url(#b)">
        <rect x={X - 250} y={866} width={500} height={60} fill="#a86a2c" /><path d={wl(X - 250, X + 250, 30, (x) => 868 + 4 * Math.sin(TAU * (x / 125 + 3 * t))) + 'V926H' + (X - 250) + 'Z'} fill="#c9873c" />{R(14, (i) => <circle key={i} cx={X - 190 + i * 30} cy={856} r={7} fill={K} />)}
        {Ly.map(([c, h], i) => { const h2 = h * s; y -= h2; const yy = y; return <g key={i}><path d={wl(X - 250, X + 250, 24, (x) => yy + 6 * Math.sin(x / 34 + i * 2)) + `V${yy + h2 + 8}H${X - 250}Z`} fill={c} />{c === '#f0c465' ? R(26, (j) => <circle key={j} cx={X - 226 + j * 18} cy={yy + 14 + (j % 3) * 5} r={3.5} fill="#b98a2c" />) : R(8, (j) => { const a = X - 190 + j * 54 + (i % 2) * 20, b = yy + h2 * 0.5 + (j % 2) * 10; return i === 0 ? <path key={j} d={`M${a - 22} ${b}q22 -26 44 0q-22 24 -44 0z`} fill="#a9cf7c" stroke={K} strokeWidth={4} /> : i === 2 ? <g key={j}><circle cx={a} cy={b} r={19} fill="#f08a4c" stroke={K} strokeWidth={4} /><path d={`M${a} ${b}v-14m0 14l12 8m-12 -8l-12 8`} stroke={K} strokeWidth={3} /></g> : i === 4 ? <path key={j} d={`M${a - 24} ${b + 8}q24 -34 48 0l-10 6q-14 -16 -28 0z`} fill="#ffd97a" stroke={K} strokeWidth={4} /> : <path key={j} d={`M${a - 20} ${b + 12}l20 -28l20 28z`} fill="#8fb566" stroke={K} strokeWidth={4} strokeLinejoin="round" />; })}</g>; })}
        {R(20, (i) => { const u = fr(t * (2 + (i % 2)) + i * 0.381); return <circle key={i} cx={X - 200 + ((i * 83) % 400) + 6 * Math.sin(u * 12)} cy={850 - 330 * u} r={(5 + (i % 3) * 4) * hp(u)} fill="#fffaf0" stroke={K} strokeWidth={3} opacity={hp(u)} />; })}
        {R(4, (i) => { const u = fr(t * 4 + i / 4); return <path key={i} d={`M${X - 130 + i * 86} ${858 + 10 * u}q-6 10 0 14q6 -4 0 -14z`} fill="#a86a2c" />; })}
      </g>
      {/* penekan */}
      <g transform={`translate(0 ${pr * 1.4})`}><rect x={X - 212} y={470 - 32} width={424} height={36} rx={9} fill="#d9a766" stroke={K} strokeWidth={9} /><path d={`M${X - 180} 456h120m40 0h90m40 0h70`} stroke="#a8743c" strokeWidth={5} strokeLinecap="round" /><rect x={X - 17} y={190} width={34} height={252} fill="#d9a766" stroke={K} strokeWidth={9} /><rect x={X - 84} y={150} width={168} height={50} rx={25} fill="#e9bd80" stroke={K} strokeWidth={9} /></g>
      <path d={`M${X - 264} 316H${X + 264}V350H${X - 264}Z`} fill="#fffaf0" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={`M${X - 226} 820Q${X - 300} 560 ${X - 262} 346`} stroke={K} strokeWidth={0} fill="none" />
      <path d={`M${X - 218} 420L${X - 196} 800`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />
      {/* pili */}
      <path d={`M${X + 214} 866H${X + 286}V890`} stroke={K} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d={`M${X + 214} 866H${X + 286}V888`} stroke="#f0c465" strokeWidth={17} fill="none" strokeLinejoin="round" /><rect x={X + 236} y={820} width={56} height={20} rx={10} fill="#c8442f" stroke={K} strokeWidth={7} />
      <rect x={X + 210} y={930} width={0} height={0} />{[0, 1, 2].map((i) => { const u = fr(t * 4 + i / 3); return <path key={i} d={`M${X + 286} ${900 + 66 * u * u}q-9 15 0 21q9 -6 0 -21z`} fill="#a86a2c" opacity={u > 0.95 ? 0 : 1} />; })}<path d={`M${X + 236} 960H${X + 338}L${X + 326} 1046H${X + 248}Z`} fill="#8fb5b0" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={`M${X + 246} 984H${X + 328}`} stroke="#a86a2c" strokeWidth={17} />
      {/* balang dedak + tunas */}
      <g transform="translate(1180 930)"><path d="M-74 0V-130Q-74 -156 -50 -156H50Q74 -156 74 -130V0Z" fill="#f0c465" stroke={K} strokeWidth={9} /><rect x={-60} y={-190} width={120} height={38} rx={9} fill="#c8442f" stroke={K} strokeWidth={9} /><rect x={-44} y={-116} width={88} height={66} fill="#fffaf0" stroke={K} strokeWidth={6} /><path d="M0 -62C-26 -70 -28 -92 -14 -104C2 -100 6 -82 0 -62Z" fill="#7fa85a" stroke={K} strokeWidth={4} /></g>
      <g transform="translate(1400 930)"><path d="M-70 0L-84 -110H84L70 0Z" fill="#c8442f" stroke={K} strokeWidth={9} strokeLinejoin="round" /><g transform={`rotate(${2.5 * wave(t, 1)} 0 -110)`}><path d="M0 -110V-230" stroke={K} strokeWidth={9} />{[[-1, -150], [1, -176], [-1, -206], [1, -230]].map(([d, yy], i) => <path key={i} d={`M0 ${yy}Q${d * 50} ${yy - 64} ${d * 100} ${yy - 40}Q${d * 76} ${yy + 10} 0 ${yy}Z`} fill={i % 2 ? '#8fb566' : '#7fa85a'} stroke={K} strokeWidth={7} strokeLinejoin="round" />)}</g></g>
    </Sv>
  );
};
