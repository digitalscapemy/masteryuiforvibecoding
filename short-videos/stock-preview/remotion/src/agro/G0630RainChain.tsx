import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Makro: cawan kuntum tembaga bersambung rantai; air melimpah kelopak ke cawan bawah. */
const CX = 640, r = mulberry32(50), BK = R(30, () => ({x: r() * W, y: r() * H, s: 40 + r() * 130, o: 0.05 + r() * 0.12, c: r() > 0.5 ? '#4f8f5c' : '#a8c86a', p: r()}));
export const G0630RainChain: React.FC = () => {
  const t = useT();
  const Cup = (y: number, k: number) => { const sw = 3 * wave(t, 1, k * 0.12), pet = (x: number, s: number, c: string) => <path d={`M${x - 74 * s} -118C${x - 60 * s} -160 ${x + 60 * s} -160 ${x + 74 * s} -118C${x + 50 * s} -30 ${x * 0.5 + 20 * s} 60 ${x * 0.18} 110C${x * 0.5 - 20 * s} 60 ${x - 50 * s} -30 ${x - 74 * s} -118Z`} fill={c} stroke="#5e2410" strokeWidth={4} />;
    return <g key={k} transform={`translate(${CX + sw} ${y}) scale(1.12)`}>
      <path d="M0 112V176" stroke="#7a3518" strokeWidth={15} /><path d="M0 112V176" stroke="#f3a978" strokeWidth={5} /><ellipse cy={192} rx={15} ry={23} fill="none" stroke="#c06a3c" strokeWidth={10} />
      {pet(-96, 0.8, 'url(#cd)')}{pet(96, 0.8, 'url(#cd)')}<ellipse cy={-122} rx={158} ry={34} fill="#3a1508" /><ellipse cy={-118} rx={146} ry={26} fill="url(#wt)" />
      {[0, 1, 2].map((i) => { const u = fr(t * 4 + i / 3 + k * 0.2); return <ellipse key={i} cy={-118} rx={10 + 130 * u} ry={2 + 23 * u} fill="none" stroke="#eafcf6" strokeWidth={4} opacity={0.9 * (1 - u)} />; })}
      {pet(-142, 0.55, 'url(#cl)')}{pet(142, 0.55, 'url(#cl)')}{pet(0, 1.25, 'url(#cp)')}{pet(-82, 0.86, 'url(#cp)')}{pet(82, 0.86, 'url(#cp)')}
      <path d="M-26 -126C-20 -50 -12 20 -3 86" stroke="#ffd9b5" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} /><path d="M-118 -116C-96 -40 -60 20 -26 70" stroke="#ffe7cf" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />
      <ellipse cy={104} rx={26} ry={14} fill="#e29361" stroke="#5e2410" strokeWidth={4} />
      {/* filem air + titis */}
      {[-112, -52, 4, 62, 118].map((x, i) => <g key={i}><path d={`M${x} -116C${x * 0.9} -30 ${x * 0.5} 50 ${x * 0.16} 112`} stroke="#dff8f2" strokeWidth={i === 2 ? 11 : 7} fill="none" strokeLinecap="round" strokeDasharray="46 30" strokeDashoffset={-t * 76 * (5 + (i % 3))} opacity={0.62} /></g>)}
      {R(7, (i) => { const u = fr(t * 5 + i / 7 + k * 0.13), x = ((i * 37) % 60) - 30; return <path key={i} d={`M${x * (1 - u * 0.4)} ${112 + 92 * u * u}q-8 14 0 20q8 -6 0 -20z`} fill="#c9f2ea" stroke="#fff" strokeWidth={1.5} opacity={hp(Math.min(1, u * 1.05)) } />; })}
      {[-150, 150].map((x, i) => { const u = fr(t * 3 + i * 0.5 + k * 0.17); return <circle key={i} cx={x * (1 + 0.06 * u)} cy={-108 + 300 * u * u} r={8 * (1 - u * 0.3)} fill="#c9f2ea" opacity={Math.min(1, u * 8) * (1 - u)} />; })}
    </g>; };
  return (
    <Sv bg="#0c1f18">
      <defs><G id="b" r c={['#2f5f44', '#153527', '#081611']} u="0.3 0.35 0.95" /><G id="cp" h c={['#7a3518', '#e08a58 1 .25', '#ffc79c 1 .42', '#c8683a 1 .7', '#6b2b12']} /><G id="cl" h c={['#8f4522', '#d9875a', '#7a3518']} /><G id="cd" h c={['#5e2410', '#a5532c', '#4f1d0c']} /><G id="wt" c={['#bff0e6', '#4f9a94']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{BK.map((b, i) => <circle key={i} cx={b.x + 16 * wave(t, 1, b.p)} cy={b.y} r={b.s} fill={b.c} opacity={b.o * (0.85 + 0.15 * wave(t, 2, b.p))} />)}
      {R(54, (i) => { const u = fr(t * (5 + (i % 3)) + i * 0.381), x = (i * 173) % W; return <path key={i} d={`M${x} ${-120 + u * 1320}v${50 + (i % 4) * 26}`} stroke="#cfeee0" strokeWidth={2 + (i % 3)} strokeLinecap="round" opacity={0.16 + (i % 3) * 0.06} />; })}
      {R(6, (i) => <g key={i} transform={`translate(${1500 + i * 90} ${1120 - (i % 2) * 40}) rotate(${-26 + i * 11 + 2 * wave(t, 1, i * 0.2)})`}><path d="M0 0C-80 -120 -70 -330 0 -470C70 -330 80 -120 0 0Z" fill={i % 2 ? '#1d4a33' : '#2a6144'} /><path d="M0 0V-440" stroke="#4f8f5c" strokeWidth={5} /></g>)}
      {[-60, 330, 720, 1110].map((y, k) => Cup(y, k))}
    </Sv>
  );
};
