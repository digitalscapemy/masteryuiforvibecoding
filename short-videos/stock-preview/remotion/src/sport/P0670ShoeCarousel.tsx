import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const CL = [['#ff5d73', '#ffd1d9'], ['#ffb02e', '#fff0c9'], ['#36c6b0', '#d4fff6'], ['#5b8cff', '#dbe6ff'], ['#c86bff', '#f3dcff'], ['#f5f5fa', '#c9c9dc']];
/** Kasut pameran mengelilingi pentas putar di ekspo pelari. */
export const P0670ShoeCarousel: React.FC = () => {
  const t = useT(), cx = 960, cy = 700, RX = 640, RY = 150;
  const Shoe = ({i, s, d}: {i: number; s: number; d: number}) => { const [c, l] = CL[i], k = mix(c, '#1a0f3a', 0.45); return <g transform={`scale(${s * d} ${s})`}>
    <path d="M-132 -6C-150 4 -150 34 -128 38C-60 50 70 50 138 36C158 30 158 8 144 2Z" fill={l} /><path d="M-136 22C-60 36 76 36 150 20C148 30 144 34 138 36C70 50 -60 50 -128 38C-134 36 -138 30 -136 22Z" fill={k} />
    <path d={`M-132 -2C-144 -40 -140 -84 -126 -122C-116 -134 -102 -128 -94 -116C-76 -96 -46 -100 -30 -122C-22 -132 -8 -130 0 -118C28 -74 66 -52 112 -38C146 -28 156 -12 146 6C60 20 -60 18 -132 -2Z`} fill={`url(#s${i})`} /><path d="M-132 -2C-142 -32 -142 -60 -136 -88C-106 -84 -88 -46 -86 8C-102 7 -118 3 -132 -2Z" fill={k} />
    {i % 3 === 0 ? <path d="M-50 -14L-32 -42L-14 -14L4 -42L22 -14" stroke={l} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : i % 3 === 1 ? <><circle cx={-34} cy={-22} r={19} fill={l} /><circle cx={-34} cy={-22} r={9} fill={c} /></> : <path d="M-32 -46L-10 -22L-32 2L-54 -22Z" fill={l} />}
    {seq(4, (j) => <path key={j} d={`M${6 + j * 20} ${-102 + j * 18}l-22 22`} stroke={l} strokeWidth={8} strokeLinecap="round" />)}<path d="M-126 -122C-116 -134 -102 -128 -94 -116C-76 -96 -46 -100 -30 -122" stroke={k} strokeWidth={10} fill="none" strokeLinecap="round" /></g>; };
  const items = seq(6, (i) => { const a = TAU * (i / 6 + t) + 0.5; return {i, x: cx + Math.cos(a) * RX, y: cy + Math.sin(a) * RY, z: Math.sin(a), d: Math.sin(a) > -2 ? (Math.cos(a + Math.PI / 2) > 0 ? 1 : -1) : 1, f: Math.sin(a)}; }).sort((a, b) => a.z - b.z);
  return (
    <Sv>
      <defs>
        <G id="b" s={[[0, '#160c36'], [0.6, '#41207f'], [1, '#1b0f42']]} /><G id="bm" s={[[0, '#e9d9ff', 0.55], [1, '#e9d9ff', 0]]} /><G id="dk" a={[0, 0, 1, 0]} s={[[0, '#2b1a5c'], [0.35, '#8a63d8'], [0.6, '#5d3ea6'], [1, '#1f1246']]} /><G id="tp" a={[0, 0, 1, 1]} s={[[0, '#7f5bd0'], [0.5, '#4a2f92'], [1, '#2b1a5c']]} /><G id="gd" a={[0, 0, 1, 0]} s={[[0, '#a8742a'], [0.4, '#ffe9a6'], [1, '#a8742a']]} /><G id="hl" r s={[[0, '#ffe7ad', 0.55], [1, '#ffe7ad', 0]]} />
        {CL.map(([c, l], i) => <linearGradient key={i} id={`s${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset={0} stopColor={mix(c, l, 0.6)} /><stop offset={0.45} stopColor={c} /><stop offset={1} stopColor={mix(c, '#1a0f3a', 0.4)} /></linearGradient>)}
      </defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(7, (i) => { const x = 180 + i * 260, a = 0.16 * wave(t, 1, i * 0.15); return <g key={i}><path d={pl([[x - 14, -10], [x + 14, -10], [x + 150 + a * 900, 830], [x - 150 + a * 900, 830]])} fill="url(#bm)" opacity={0.35} /><rect x={x - 26} y={-10} width={52} height={34} rx={8} fill="#0d0722" /></g>; })}
      {seq(24, (i) => { const on = fr(t * 4 - i / 12) < 0.34; return <circle key={i} cx={60 + i * 78} cy={430} r={8} fill={on ? '#fff3c9' : '#6a49ad'} opacity={0.8} />; })}<path d="M0 452H1920" stroke="#8a63d8" strokeWidth={4} opacity={0.5} />
      <ellipse cx={cx} cy={cy + 210} rx={900} ry={170} fill="#0b061e" opacity={0.5} />
      {/* pentas */}
      <path d={`M${cx - 800} ${cy + 30}V${cy + 110}A800 200 0 0 0 ${cx + 800} ${cy + 110}V${cy + 30}Z`} fill="url(#dk)" /><path d={`M${cx - 800} ${cy + 64}A800 200 0 0 0 ${cx + 800} ${cy + 64}`} stroke="url(#gd)" strokeWidth={9} fill="none" />{seq(40, (i) => { const a = (i / 40) * Math.PI, on = fr(t * 4 - i / 10) < 0.4; return <circle key={i} cx={cx + Math.cos(a) * 797} cy={cy + 92 + Math.sin(a) * 199} r={7} fill={on ? '#fff6d8' : '#8d6a2c'} />; })}
      <ellipse cx={cx} cy={cy + 30} rx={800} ry={200} fill="url(#tp)" />{seq(12, (i) => { const a = TAU * (i / 12 + t) , b = a + TAU / 24; return <path key={i} d={`M${cx + Math.cos(a) * 270} ${cy + 30 + Math.sin(a) * 66}L${cx + Math.cos(a) * 790} ${cy + 30 + Math.sin(a) * 197}A790 197 0 0 1 ${cx + Math.cos(b) * 790} ${cy + 30 + Math.sin(b) * 197}L${cx + Math.cos(b) * 270} ${cy + 30 + Math.sin(b) * 66}Z`} fill="#fff" opacity={0.055} />; })}<ellipse cx={cx} cy={cy + 30} rx={800} ry={200} fill="none" stroke="#c7a8ff" strokeWidth={4} opacity={0.8} />
      {(() => { const col = <g key="c"><path d={`M${cx - 200} ${cy + 20}V${cy - 120}H${cx + 200}V${cy + 20}A200 50 0 0 1 ${cx - 200} ${cy + 20}Z`} fill="url(#dk)" /><ellipse cx={cx} cy={cy - 120} rx={200} ry={50} fill="#9a75e6" /><ellipse cx={cx} cy={cy - 120} rx={200} ry={50} fill="none" stroke="url(#gd)" strokeWidth={6} /><g transform={`translate(${cx} ${cy - 290 + 10 * wave(t, 2)})`}><circle r={240} fill="url(#hl)" /><path d={seq(10, (i) => { const a = (i / 10) * TAU - Math.PI / 2, R = i % 2 ? 46 : 104, x = Math.cos(a) * R * Math.cos(TAU * t); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('') + 'Z'} fill="url(#gd)" stroke="#ffe9a6" strokeWidth={9} strokeLinejoin="round" /></g></g>; const back = items.filter((q) => q.z < 0), front = items.filter((q) => q.z >= 0), dr = (q: typeof items[0]) => { const s = lerp(0.85, 1.5, (q.z + 1) / 2), x = q.x, y = q.y; return <g key={q.i}><ellipse cx={x} cy={y + 32 * s} rx={130 * s} ry={28 * s} fill="#1a0f3a" opacity={0.6} /><path d={`M${x - 112 * s} ${y + 8 * s}V${y + 32 * s}A${112 * s} ${25 * s} 0 0 0 ${x + 112 * s} ${y + 32 * s}V${y + 8 * s}Z`} fill="url(#gd)" /><ellipse cx={x} cy={y + 8 * s} rx={112 * s} ry={25 * s} fill="#fff3d0" /><g transform={`translate(${x} ${y - 38 * s})`}><Shoe i={q.i} s={s} d={Math.cos(TAU * (q.i / 6 + t) + 0.5 + 0.9) * 0.5 + (Math.cos(TAU * (q.i / 6 + t) + 1.4) >= 0 ? 0.5 : -0.5)} /></g></g>; }; return <>{back.map(dr)}{col}{front.map(dr)}</>; })()}
    </Sv>
  );
};
