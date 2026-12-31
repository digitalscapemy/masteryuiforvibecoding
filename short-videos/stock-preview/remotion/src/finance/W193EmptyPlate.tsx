import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Minimal bayang lembut: pinggan besar terakota dengan sebiji kacang pis bergolek mengelilingi lengkungannya; bayang tingkap bergerak. */
const X = 960, Y = 640, r = mulberry32(3), LN = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, l: 60 + r() * 220, o: r()}));

export const W193EmptyPlate: React.FC = () => {
  const t = useT(), a = TAU * (t * 2) + 0.5 * wave(t, 1), px = X + Math.cos(a) * 372, py = Y - 8 + Math.sin(a) * 158, sc = 0.86 + 0.2 * (Math.sin(a) + 1) / 2, rot = -a * 372 / 27, R = 31;
  const trail = Array.from({length: 26}, (_, i) => { const b = a - i * 0.045; return `${X + Math.cos(b) * 372} ${Y - 8 + Math.sin(b) * 158}`; }), lx = wave(t, 1) * 60;
  return (
    <AbsoluteFill style={{background: '#c8664a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".3" cy=".15" r="1.05"><stop offset="0" stopColor="#e88a68" /><stop offset=".55" stopColor="#c9684b" /><stop offset="1" stopColor="#8f3f2c" /></radialGradient><radialGradient id="pl" cx=".36" cy=".22" r=".9"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f6f1ea" /><stop offset="1" stopColor="#d6ccc0" /></radialGradient><radialGradient id="wl" cx=".6" cy=".72" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".62" stopColor="#f3ede5" /><stop offset="1" stopColor="#cfc4b6" /></radialGradient><radialGradient id="ps" cx=".34" cy=".28" r=".8"><stop offset="0" stopColor="#d8f59a" /><stop offset=".4" stopColor="#8fcc48" /><stop offset="1" stopColor="#467a1c" /></radialGradient><radialGradient id="sh"><stop offset=".45" stopColor="#4a160a" stopOpacity=".55" /><stop offset="1" stopColor="#4a160a" stopOpacity="0" /></radialGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a8a29c" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#8b847d" /></linearGradient><radialGradient id="pz"><stop offset="0" stopColor="#4a3a2a" stopOpacity=".65" /><stop offset="1" stopColor="#4a3a2a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{LN.map((l, i) => <path key={i} d={`M${l.x} ${l.y}h${l.l}`} stroke={l.o > 0.5 ? '#fff' : '#5a1f10'} strokeWidth={2} opacity={0.05} />)}
        {/* cahaya tingkap */}
        <g transform={`translate(${lx} 0) skewX(-24)`} fill="#ffd9b8" opacity={0.17}>{[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={520 + i * 300} y={-40 + j * 590} width={270} height={560} />))}</g>
        <ellipse cx={X + 46} cy={Y + 74} rx={690} ry={330} fill="url(#sh)" />
        <ellipse cx={X} cy={Y + 20} rx={606} ry={268} fill="#b9ad9d" /><ellipse cx={X} cy={Y} rx={606} ry={268} fill="url(#pl)" /><ellipse cx={X} cy={Y} rx={596} ry={262} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} /><ellipse cx={X} cy={Y - 2} rx={566} ry={247} fill="none" stroke="#c8664a" strokeWidth={5} opacity={0.6} />
        <ellipse cx={X} cy={Y + 2} rx={440} ry={190} fill="#cfc4b6" /><ellipse cx={X} cy={Y + 7} rx={436} ry={186} fill="url(#wl)" /><path d={`M${X - 420} ${Y - 40}A436 186 0 0 1 ${X + 60} ${Y - 178}`} stroke="#b9ad9d" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" /><path d={`M${X - 60} ${Y + 194}A436 186 0 0 0 ${X + 400} ${Y + 80}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
        <g transform={`translate(${lx * 0.6} 0)`} opacity={0.35}><path d={`M${X - 330} ${Y + 90}L${X - 180} ${Y - 120}H${X - 40}L${X - 190} ${Y + 90}Z`} fill="#fff" /></g>
        {/* jejak + kacang */}
        <path d={`M${trail.join('L')}`} stroke="#8fcc48" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="1 15" opacity={0.5} />
        <ellipse cx={px + 12} cy={py + 14 * sc} rx={R * 1.35 * sc} ry={R * 0.62 * sc} fill="url(#pz)" /><g transform={`translate(${px} ${py - R * sc + 12}) scale(${sc})`}><circle r={R} fill="url(#ps)" /><g transform={`rotate(${(rot * 360) / TAU})`} opacity={0.5}><path d="M-12 -19C2 -26 20 -14 21 2" stroke="#3f6e18" strokeWidth={3.4} fill="none" strokeLinecap="round" /><circle cx={-15} cy={11} r={3.4} fill="#3f6e18" /></g><ellipse cx={-10} cy={-13} rx={9} ry={5.5} transform="rotate(-32 -10 -13)" fill="#fff" opacity={0.85} /></g>
        {/* garpu + pisau */}
        <g transform="translate(222 640) rotate(-3)"><path d="M-46 -260V-120C-46 -76 -20 -66 -13 -52V250Q0 268 13 250V-52C20 -66 46 -76 46 -120V-260" fill="none" /><g transform="translate(18 24)" fill="#4a160a" opacity={0.3}><path d="M-46 -270h16v130h14v-130h14v130h14v-130h14v130C28 -80 14 -70 13 -52V250Q0 268 -13 250V-52C-14 -70 -46 -76 -46 -140Z" /></g><path d="M-44 -274h15v128h14v-128h15v128h14v-128h15v128h0C29 -84 14 -72 13 -52V250Q0 270 -13 250V-52C-14 -72 -44 -84 -44 -146Z" fill="url(#mt)" /></g>
        <g transform="translate(1702 640) rotate(3)"><path d="M-20 -274C26 -240 34 -120 26 -10H12V250Q0 270 -14 250V-10H-20Z" fill="#4a160a" opacity={0.3} transform="translate(18 24)" /><path d="M-20 -274C26 -240 34 -120 26 -10H12V250Q0 270 -14 250V-10H-20Z" fill="url(#mt)" /><path d="M-12 -240V-20" stroke="#fff" strokeWidth={4} opacity={0.8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
