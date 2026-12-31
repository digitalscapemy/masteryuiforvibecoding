import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Tanah liat: mesin cincang. Pelbagai bentuk jatuh ke corong; kubus seragam bertanda keluar atas sawat. */
const SH = [<circle key="0" r={58} fill="url(#yl)" />, <path key="1" d="M-6 -66Q0 -76 6 -66L68 42Q72 56 58 56H-58Q-72 56 -68 42Z" fill="url(#bl)" />, <path key="2" d="M0 -68C14 -26 22 -20 66 -20C32 6 28 14 42 58C6 34 -6 34 -42 58C-28 14 -32 6 -66 -20C-22 -20 -14 -26 0 -68Z" fill="url(#gn)" />, <path key="3" d="M-58 -26C-58 -66 -6 -70 0 -34C6 -70 58 -66 58 -26C58 12 14 34 0 58C-14 34 -58 12 -58 -26Z" fill="url(#rd)" />, <rect key="4" x={-34} y={-68} width={68} height={136} rx={34} fill="url(#pu)" />, <g key="5"><circle r={56} fill="url(#pk)" /><circle r={20} fill="#ffe9ef" /></g>];
const N = 6;
const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; f: string}> = ({x, y, r, n, a, f}) => <g transform={`translate(${x} ${y})`}><g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => <rect key={i} x={-r * 0.17} y={-r * 1.26} width={r * 0.34} height={r * 0.5} rx={r * 0.12} fill={f} transform={`rotate(${(i * 360) / n})`} />)}<circle r={r} fill={f} /></g><circle r={r * 0.8} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={r * 0.09} /><g transform={`rotate(${a})`}>{[0, 120, 240].map((q) => <circle key={q} cy={-r * 0.5} r={r * 0.15} fill="#7a2f58" opacity={0.5} transform={`rotate(${q})`} />)}</g><circle r={r * 0.24} fill="url(#yl)" /></g>;
export const Y464HashMachine: React.FC = () => {
  const t = useT(), e = t * N, MX = 760, sq = Math.abs(wave(t, N, 0.12)), jig = 3 * wave(t, 24);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#ffd9e4'}}>
      <defs>
        {[['yl', '#fff0a0', '#ffc93a', '#d9921a'], ['bl', '#a8dcff', '#4f9fe8', '#2a66b0'], ['gn', '#b8f2c0', '#54bf80', '#2f8558'], ['rd', '#ffb0a0', '#f0604c', '#b8362a'], ['pu', '#dcc6ff', '#9a74e0', '#6644ac'], ['pk', '#ffc6da', '#f57fae', '#c04a80'], ['bd', '#ffb8d2', '#ee6ca2', '#b53c74']].map(([k, a, b, c]) => <radialGradient key={k} id={k} cx="0.34" cy="0.26" r="0.95"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
        <radialGradient id="bg" cx="0.4" cy="0.3" r="1"><stop offset="0" stopColor="#fff1f4" /><stop offset="0.6" stopColor="#ffd3e0" /><stop offset="1" stopColor="#f0a0be" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#7a2f58" stopOpacity="0.5" /><stop offset="1" stopColor="#7a2f58" stopOpacity="0" /></radialGradient>
        <linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd4ff" /><stop offset="1" stopColor="#3f8fd8" /></linearGradient><clipPath id="wn"><rect x={MX - 190} y={520} width={380} height={230} rx={60} /></clipPath><clipPath id="hp"><rect x={0} y={-200} width={W} height={510} /></clipPath><clipPath id="ot"><rect x={MX + 330} y={0} width={1400} height={H} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M0 900C500 884 1300 910 1920 892V1080H0Z" fill="#f7b3cc" />
      {Array.from({length: 34}, (_, i) => <g key={i} transform={`translate(${(i * 311) % 1920} ${(i * 173) % 1080}) rotate(${i * 47})`}><ellipse rx={36} ry={9} fill="#e88fb2" opacity={0.22} /><ellipse cy={-4} rx={34} ry={7} fill="#fff" opacity={0.3} /></g>)}
      <ellipse cx={MX} cy={930} rx={460} ry={54} fill="url(#sh)" /><ellipse cx={1480} cy={930} rx={460} ry={40} fill="url(#sh)" />
      {/* bentuk jatuh */}
      <g clipPath="url(#hp)">{Array.from({length: N}, (_, i) => { const u = (((e - i) % N) + N) % N / 2; if (u > 1) return null; const y = -110 + 500 * u * u + 60 * u, x = MX + (i % 2 ? 52 : -52) * (1 - u) + 14 * Math.sin(i * 3); return <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 1 : -1) * 120 * u}) scale(1.12)`}>{SH[i]}<ellipse cx={-20} cy={-26} rx={13} ry={8} fill="#fff" opacity={0.6} transform="rotate(-35 -20 -26)" /></g>; })}</g>
      {/* corong */}
      <g transform={`translate(${jig * 0.4} 0)`}><path d={`M${MX - 240} 226C${MX - 244} 204 ${MX + 244} 204 ${MX + 240} 226L${MX + 116} 430H${MX - 116}Z`} fill="url(#yl)" /><ellipse cx={MX} cy={226} rx={240} ry={34} fill="#a86a10" /><ellipse cx={MX} cy={232} rx={214} ry={24} fill="#6a3f08" /></g>
      <g clipPath="url(#hp)">{Array.from({length: N}, (_, i) => { const u = (((e - i) % N) + N) % N / 2; if (u > 0.86 || u < 0.6) return null; const y = -110 + 500 * u * u + 60 * u; return y > 170 && y < 234 && <g key={i} transform={`translate(${MX + (i % 2 ? 52 : -52) * (1 - u) + 14 * Math.sin(i * 3)} ${y}) rotate(${(i % 2 ? 1 : -1) * 120 * u}) scale(1.12)`}>{SH[i]}</g>; })}</g>
      <path d={`M${MX - 240} 230C${MX - 200} 268 ${MX + 200} 268 ${MX + 240} 230L${MX + 116} 430H${MX - 116}Z`} fill="url(#yl)" transform={`translate(${jig * 0.4} 0)`} /><path d={`M${MX - 190} 272L${MX - 104} 410`} stroke="#fff6c8" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
      {/* badan */}
      <g transform={`translate(${MX} 900) scale(${1 + 0.012 * sq} ${1 - 0.018 * sq}) translate(${-MX + jig * 0.5} -900)`}>
        <path d={`M${MX - 330} 500C${MX - 336} 420 ${MX - 290} 404 ${MX - 220} 406H${MX + 220}C${MX + 290} 402 ${MX + 336} 424 ${MX + 330} 500L${MX + 338} 810C${MX + 338} 880 ${MX + 300} 900 ${MX + 230} 898H${MX - 230}C${MX - 304} 900 ${MX - 340} 880 ${MX - 338} 810Z`} fill="url(#bd)" /><path d={`M${MX - 290} 520C${MX - 292} 462 ${MX - 260} 446 ${MX - 200} 446`} stroke="#ffe3ee" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.75} />
        <rect x={MX - 204} y={506} width={408} height={258} rx={70} fill="#8f2f60" /><rect x={MX - 190} y={520} width={380} height={230} rx={60} fill="#5a1a40" />
        <g clipPath="url(#wn)"><Gear x={MX - 96} y={612} r={78} n={9} a={360 * 2 * t} f="url(#bl)" /><Gear x={MX + 62} y={668} r={78} n={9} a={-360 * 2 * t + 20} f="url(#gn)" /><Gear x={MX + 166} y={560} r={50} n={6} a={360 * 3 * t} f="url(#rd)" />{Array.from({length: 12}, (_, i) => { const u = (t * 6 + i / 12) % 1; return <rect key={i} x={MX - 130 + ((i * 53) % 260)} y={510 + 250 * u} width={20} height={20} rx={6} fill={['#ffc93a', '#4f9fe8', '#54bf80', '#f0604c'][i % 4]} transform={`rotate(${360 * u} ${MX - 120 + ((i * 53) % 260)} ${520 + 250 * u})`} />; })}</g>
        <path d={`M${MX - 150} 540H${MX + 60}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.28} />
        {[0, 1, 2].map((i) => <circle key={i} cx={MX - 90 + i * 90} cy={828} r={25} fill={(Math.floor(e * 2) + i) % 3 === 0 ? 'url(#yl)' : '#a83a70'} />)}
        <path d={`M${MX - 340} 640H${MX - 400}V${560 + 30 * wave(t, 6)}`} stroke="#c04a80" strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={MX - 400} cy={546 + 30 * wave(t, 6)} r={36} fill="url(#rd)" />
      </g>
      {/* sawat */}
      <rect x={1010} y={770} width={960} height={84} rx={42} fill="#6a2a50" /><rect x={1010} y={762} width={960} height={26} rx={13} fill="#c98aa8" />{Array.from({length: 14}, (_, i) => <rect key={i} x={1030 + ((i * 70 + 70 * 18 * t) % 980)} y={762} width={15} height={26} fill="#a8648a" />)}{[1080, 1270, 1460, 1650, 1840].map((x) => <g key={x}><circle cx={x} cy={814} r={29} fill="#f3c4d6" /><path d="M-15 0H15M0 -15V15" stroke="#a83a70" strokeWidth={7} strokeLinecap="round" transform={`translate(${x} 814) rotate(${360 * 6 * t})`} /></g>)}
      {[1150, 1750].map((x) => <rect key={x} x={x - 22} y={850} width={44} height={80} rx={14} fill="#c04a80" />)}
      {/* kubus seragam */}
      <g clipPath="url(#ot)">{Array.from({length: 6}, (_, i) => { const x = 960 + ((i * 210 + 210 * 6 * t) % 1260), s = 1 + 0.05 * Math.max(0, 1 - Math.abs(x - 1130) / 90); return <g key={i} transform={`translate(${x} ${762}) scale(${s})`}><path d="M-62 -124Q-62 -132 -54 -132H54Q62 -132 62 -124V-8Q62 0 54 0H-54Q-62 0 -62 -8Z" fill="url(#ct)" /><path d="M-54 -132L-28 -160Q-24 -164 -16 -164H86Q94 -164 90 -158L62 -130Z" fill="#c9ecff" /><path d="M62 -128L90 -158Q96 -162 96 -152V-40Q96 -32 90 -28L62 -4Z" fill="#2a66b0" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <circle key={k} cx={-32 + (k % 3) * 32} cy={-98 + Math.floor(k / 3) * 32} r={11} fill={[1, 0, 1, 1, 1, 0, 0, 1, 1][k] ? '#fff' : '#2f78bc'} />)}</g>; })}</g>
      <path d={`M${MX + 316} 640H${MX + 380}C${MX + 404} 640 ${MX + 410} 660 ${MX + 410} 690V772H${MX + 316}Z`} fill="url(#bd)" /><rect x={MX + 392} y={622} width={34} height={158} rx={15} fill="#8f2f60" />
    </svg>
  );
};
