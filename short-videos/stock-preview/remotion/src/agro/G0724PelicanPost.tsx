import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Geometri tegas: bulatan dan lengkung; kantung paruh mengembang, kepala menunduk mengikut ikan melompat. */
export const G0724PelicanPost: React.FC = () => {
  const t = useT();
  const K = '#12263f', j = fr(t * 2), fx = 560 + 330 * j, fy = 860 - 4 * 330 * j * (1 - j), fa = Math.atan2(-4 * 330 * (1 - 2 * j), 330) * 57.3, nod = 7 * Math.sin(TAU * (t * 2 - 0.1)), po = 0.5 - 0.5 * Math.cos(TAU * t * 2), BX = 1290;
  return (
    <Sv bg="#ffb347">
      <rect width={W} height={H} fill="#ffb347" /><circle cx={1230} cy={430} r={400} fill="#ff8a2a" /><circle cx={1230} cy={430} r={290} fill="#ff6f2a" opacity={0.6} />{R(5, (i) => <rect key={i} x={90 + (i % 3) * 190 + 20 * wave(t, 1, i * 0.2)} y={130 + i * 74} width={260 - i * 20} height={22} rx={11} fill="#ffd08a" />)}
      <path d="M-10 820H1930V1090H-10Z" fill="#1f6fb5" />{R(5, (j2) => R(14, (i) => <path key={`${j2}${i}`} d={`M${(i - 1) * 160 + (j2 % 2) * 80 + fr(t * (j2 % 2 ? 1 : 2)) * 160} ${860 + j2 * 52}a80 40 0 0 1 160 0`} fill={['#2f86cf', '#1f6fb5', '#185a98', '#2f86cf', '#123f75'][j2]} stroke="#8fd0f5" strokeWidth={7} />))}
      {/* tiang */}
      {[[BX + 30, 640, 92], [1600, 740, 74], [1780, 700, 82]].map(([x, y, w], i) => <g key={i}><rect x={x - w / 2} y={y} width={w} height={460} fill="#7a4a2c" /><rect x={x - w / 2} y={y} width={w * 0.34} height={460} fill="#a8683c" /><ellipse cx={x} cy={y} rx={w / 2} ry={15} fill="#d9a06a" /><path d={`M${x - w / 2 - 6} ${y + 70}h${w + 12}v34h${-w - 12}z`} fill="#f2e0b8" /><path d={`M${x - w / 2} ${y + 80}l${w} 14`} stroke="#b89a64" strokeWidth={5} /><path d={`M${x - w / 2 - 26} ${880 + 6 * wave(t, 2, i * 0.2)}h${w + 52}`} stroke="#eafaff" strokeWidth={10} strokeLinecap="round" /></g>)}
      <path d={`M1645 790Q1710 ${850 + 9 * wave(t, 2)} 1742 750`} stroke="#f2e0b8" strokeWidth={9} fill="none" />
      {/* ikan */}
      <g transform={`translate(${fx} ${fy}) rotate(${fa})`} opacity={fy < 850 ? 1 : 0}><path d={`M-50 0L-96 ${-34 + 9 * wave(t, 12)}V${34 + 9 * wave(t, 12)}Z`} fill="#12263f" /><path d="M-64 0A66 44 0 0 1 64 0A66 44 0 0 1 -64 0Z" fill="#ffffff" /><path d="M-64 0A66 44 0 0 1 64 0Z" fill="#3fa0e0" /><circle cx={36} cy={-9} r={9} fill={K} /></g>
      {[[560, 0], [890, 1]].map(([x, e], n) => R(9, (i) => { const u = fr(j - (e ? 0.97 : 0.02) + 1), q = Math.min(1, u * 2.6), a = -Math.PI * (0.1 + 0.8 * (i / 8)); return q < 1 ? <circle key={`${n}${i}`} cx={x + Math.cos(a) * 120 * q} cy={850 + Math.sin(a) * 150 * q + 190 * q * q} r={13 * (1 - q)} fill="#eafaff" /> : null; }))}
      {/* pelikan */}
      <g transform={`translate(${BX} 640)`}><path d="M-10 0V-70M60 0V-70" stroke="#12263f" strokeWidth={24} /><path d="M-60 0H10L-10 -19H-36ZM14 0H84L62 -19H36Z" fill="#ffc93c" stroke={K} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-120 -170A170 150 0 0 1 220 -190L330 -110A230 180 0 0 1 20 -50A140 130 0 0 1 -120 -170Z" fill="#ffffff" stroke={K} strokeWidth={11} strokeLinejoin="round" /><g transform={`rotate(${3 * wave(t, 2)} 20 -200)`}><path d="M10 -260A170 130 0 0 1 340 -110A210 130 0 0 1 10 -140Z" fill="#dbe8f2" stroke={K} strokeWidth={10} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 50} ${-130 - i * 4}A150 90 0 0 0 ${300 + i * 10} ${-116 - i * 2}`} stroke={K} strokeWidth={8} fill="none" />)}<path d="M240 -140L352 -108L230 -84Z" fill={K} /></g>
        {/* leher S + kepala */}
        <g transform={`rotate(${nod * 0.4} -60 -180)`}><path d="M-40 -150C-150 -220 -170 -320 -90 -360C-20 -396 0 -450 -50 -480" stroke={K} strokeWidth={98} fill="none" strokeLinecap="round" /><path d="M-40 -150C-150 -220 -170 -320 -90 -360C-20 -396 0 -450 -50 -480" stroke="#ffffff" strokeWidth={76} fill="none" strokeLinecap="round" />
          <g transform={`translate(-60 -490) rotate(${nod})`}><path d={`M-40 30C${-130} ${70 + 190 * po} ${-330} ${60 + 120 * po} -470 32L-30 6Z`} fill="#ffc93c" stroke={K} strokeWidth={10} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${-90 - i * 90} 26Q${-110 - i * 90} ${50 + 70 * po} ${-130 - i * 90} ${46 + (110 - i * 24) * po}`} stroke="#e89a1a" strokeWidth={7} fill="none" strokeLinecap="round" />)}<path d="M-20 -24L-474 12Q-500 22 -478 46L-466 34L-20 30Z" fill="#ff6f2a" stroke={K} strokeWidth={10} strokeLinejoin="round" /><circle r={66} fill="#ffffff" stroke={K} strokeWidth={11} /><path d="M30 -58Q84 -96 110 -70M44 -44Q100 -64 122 -36" stroke={K} strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={-18} cy={-10} r={24} fill="#ffc93c" /><circle cx={-22} cy={-9} r={13} fill={K} /><circle cx={-27} cy={-14} r={4.5} fill="#fff" /></g></g></g>
    </Sv>
  );
};
