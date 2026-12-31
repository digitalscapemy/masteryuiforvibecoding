import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(151), CX = 700, CY = 540, TW = 480;
const GRID = Array.from({length: 90}, () => ({x: Math.floor(r() * 9) * 60 - 10, y: Math.floor(r() * 18) * 60, w: 1 + Math.floor(r() * 3), h: 1 + Math.floor(r() * 2), c: Math.floor(r() * 4)}));
/** Kumbang mekanikal berjalan atas permukaan cip: kaki tripod melangkah, sesungut mengimbas, lantai mengalir ke bawah. */
export const Y051BeetleChip: React.FC = () => {
  const t = useT(), step = 6, sc = t * 360 * 3 % 1080, bob = wave(t, step * 2) * 3;
  const leg = (s: number, i: number) => {
    const ph = (i % 2 ? 0.5 : 0) + (s > 0 ? 0.5 : 0), u = (((t * step + ph) % 1) + 1) % 1, y = u < 0.5 ? -1 + u * 4 : 3 - u * 4, lift = u >= 0.5 ? Math.sin((u - 0.5) * TAU) : 0;
    const hx = s * 92, hy = [-110, 10, 130][i], fx = s * ([250, 300, 260][i] - lift * 22), fy = [-250, 30, 300][i] + y * 48, kx = s * ([190, 215, 190][i]), ky = (hy + fy) / 2 - [40, 26, -20][i] - lift * 16;
    return <g key={`${s}${i}`} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}`} stroke="#000" strokeWidth={26} opacity={0.35} transform={`translate(${14 + lift * 14} ${20 + lift * 20})`} /><path d={`M${hx} ${hy}L${kx} ${ky}`} stroke="#2a1216" strokeWidth={30} /><path d={`M${hx} ${hy}L${kx} ${ky}`} stroke="#8f2a30" strokeWidth={18} /><path d={`M${kx} ${ky}L${fx} ${fy}`} stroke="#20262c" strokeWidth={18} /><path d={`M${kx} ${ky}L${fx} ${fy}`} stroke="#9aa7b0" strokeWidth={7} /><circle cx={kx} cy={ky} r={17} fill="#e0a45c" stroke="#2a1216" strokeWidth={5} /><circle cx={fx} cy={fy} r={9} fill="#e0a45c" /></g>;
  };
  return (
    <AbsoluteFill style={{background: '#0d1418'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a86" /><stop offset="0.25" stopColor="#d92b35" /><stop offset="0.7" stopColor="#7e0f1b" /><stop offset="1" stopColor="#34060d" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7d8890" /><stop offset="0.4" stopColor="#2b3238" /><stop offset="1" stopColor="#0c0f12" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff4a4a" stopOpacity="0.8" /><stop offset="1" stopColor="#ff2a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sd"><stop offset="0.3" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#05080a" stopOpacity="0.35" /><stop offset="0.35" stopColor="#05080a" stopOpacity="0" /><stop offset="1" stopColor="#05080a" stopOpacity="0.86" /></linearGradient>
          <g id="tile">{GRID.map((g, i) => <g key={i}><rect x={g.x + 4} y={g.y + 4} width={g.w * 60 - 8} height={g.h * 60 - 8} rx={4} fill={['#1c3138', '#223c3f', '#2f3a34', '#182a33'][g.c]} stroke="#35555a" strokeWidth={2} />{g.c === 2 && Array.from({length: g.w * 3}, (_, k) => <rect key={k} x={g.x + 12 + k * 20} y={g.y + 14} width={7} height={g.h * 60 - 28} fill="#c98b4a" opacity={0.7} />)}</g>)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 60 + 20} 0V1080`} stroke="#c98b4a" strokeWidth={3} opacity={0.35} />)}</g>
        </defs>
        <rect width={W} height={H} fill="#0f1d22" />
        {[-1, 0].map((j) => [0, 1, 2, 3].map((i) => <use key={`${i}${j}`} href="#tile" transform={`translate(${i * TW} ${j * 1080 + sc})`} />))}
        {[90, 1130, 1370, 1610, 1810].map((x, i) => <rect key={x} x={x} y={-160 + ((t * (2 + (i % 2)) + i * 0.23) % 1) * 1400} width={7} height={130} rx={3.5} fill="#ffb36a" opacity={0.85} />)}
        <circle cx={CX} cy={CY} r={620} fill="url(#gl)" opacity={0.2 + 0.05 * wave(t, 3)} />
        {/* sapuan sesungut */}
        <path d={`M${CX} 250L${CX - 330} -40H${CX + 330}Z`} fill="url(#gl)" opacity={0.18 + 0.1 * wave(t, 4)} />
        <g transform={`translate(${CX} ${CY + bob}) rotate(${wave(t, step, 0.1) * 1.5})`}>
          <ellipse cx={34} cy={60} rx={250} ry={330} fill="url(#sd)" />
          {[-1, 1].flatMap((s) => [0, 1, 2].map((i) => leg(s, i)))}
          {[-1, 1].map((s) => { const a = wave(t, 4, s * 0.12) * 14; return <g key={s} transform={`translate(${s * 34} -262) rotate(${s * 24 + a})`}><path d={`M0 0Q${s * 26} -80 ${s * 8} -170`} stroke="#0c0f12" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M0 0Q${s * 26} -80 ${s * 8} -170`} stroke="#e0a45c" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={s * 8} cy={-174} r={34} fill="url(#gl)" /><circle cx={s * 8} cy={-174} r={11} fill="#ff6a5a" /></g>; })}
          {/* rahang */}
          {[-1, 1].map((s) => <path key={s} d="M20 -276C66 -300 60 -350 16 -366C34 -334 26 -310 6 -290Z" fill="url(#dk)" stroke="#0c0f12" strokeWidth={4} transform={`scale(${s} 1) rotate(${6 + wave(t, 6) * 6} 20 -276)`} />)}
          <path d="M-74 -200C-78 -280 78 -280 74 -200L56 -176H-56Z" fill="url(#dk)" stroke="#0c0f12" strokeWidth={5} />{[-1, 1].map((s) => <g key={s}><circle cx={s * 50} cy={-232} r={20} fill="#2a0508" /><circle cx={s * 50} cy={-232} r={14} fill="#ff3b3b" /><circle cx={s * 50 - 4} cy={-237} r={5} fill="#fff" opacity={0.85} /></g>)}
          <path d="M-128 -92C-132 -160 -92 -196 0 -196C92 -196 132 -160 128 -92C90 -66 -90 -66 -128 -92Z" fill="url(#sh)" stroke="#22050a" strokeWidth={6} /><path d="M-104 -112C-100 -156 -62 -178 0 -178" stroke="#ffd0c4" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M4 -76C70 -80 140 -84 158 -20C184 90 130 240 8 286Z" fill={s < 0 ? 'url(#sh)' : 'url(#sh)'} stroke="#22050a" strokeWidth={6} strokeLinejoin="round" /><path d="M40 -40V30L84 70V170M84 0V34L120 66V130M36 90V200" stroke="#ffb36a" strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.65 + 0.35 * wave(t, 6)} />{[[40, -40], [84, 170], [84, 0], [120, 130], [36, 90], [36, 200]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#22050a" stroke="#ffb36a" strokeWidth={5} />)}</g>)}
          <path d="M-132 -10C-124 -56 -84 -62 -30 -62M-140 30C-140 80 -124 140 -92 184" stroke="#ffd9d0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M0 -78V284" stroke="#22050a" strokeWidth={9} />
        </g>
        <rect width={W} height={H} fill="url(#fd)" />
      </svg>
    </AbsoluteFill>
  );
};
