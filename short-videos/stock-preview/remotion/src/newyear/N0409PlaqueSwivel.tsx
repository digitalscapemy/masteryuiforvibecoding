import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {cl, dig, ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Plak enamel kobalt: skru atas 7 tercabut, plat berayun pada skru bawah lalu jatuh; 8 turun dan diskru. */
const ST = (() => { const r = mulberry32(21), o: {x: number; y: number; w: number; h: number; c: number}[] = []; for (let y = 0; y < 1080; y += 120) for (let x = -r() * 150; x < 1920;) { const w = 150 + r() * 190; o.push({x, y, w, h: 120, c: r()}); x += w; } return o; })();
const IV = (() => { const r = mulberry32(5); return Array.from({length: 70}, (_, i) => { const u = r(); return {x: 1700 + 180 * u + 60 * Math.sin(i), y: r() * 1080, s: 0.7 + r() * 0.9, a: r() * 360, c: i % 3}; }); })();
export const N0409PlaqueSwivel: React.FC = () => {
  const t = fr(useT() + 0.5);
  const screw = (x: number, y: number, a: number, o = 0) => <g transform={`translate(${x + o * 10} ${y + o * 16}) rotate(${a})`}><circle r={15} cx={2} cy={4} fill="#03102e" opacity={0.5} /><circle r={15} fill="url(#br)" /><path d="M-10 0H10" stroke="#5b3a09" strokeWidth={5} /></g>;
  const tile = (c: string, x: number, y: number, r: number, k: string, sp = 0, px = 0, py = 0) => <g key={k} transform={`translate(${x} ${y}) rotate(${r} ${px} ${py})`}>
    <rect x={-132} y={-190} width={264} height={380} rx={20} fill="#1a150f" opacity={0.5} transform="translate(12 18)" /><rect x={-132} y={-190} width={264} height={380} rx={20} fill="url(#en)" /><rect x={-116} y={-174} width={232} height={348} rx={12} fill="none" stroke="#fff" strokeWidth={6} />
    <path d={dig('F', c, -74, -118, 148, 232)} fill="#fff" fillRule="evenodd" /><path d="M-132 -170Q-132 -190 -112 -190H112Q40 -60 -132 -20Z" fill="#fff" opacity={0.16} /><path d="M70 190L96 160L132 172V170Q132 190 112 190Z" fill="#2a2c33" opacity={0.75} />{screw(0, -156, sp)}{screw(0, 156, -sp)}</g>;
  const un = ez(t, 0.05, 0.13), sw = cl((t - 0.12) / 0.16), fall = cl((t - 0.28) / 0.1), ang = 176 * (1 - Math.exp(-sw * 5) * Math.cos(sw * 15)) * (sw > 0 ? 1 : 0), dn = ez(t, 0.36, 0.48), sc = ez(t, 0.48, 0.58), out = ez(t, 0.84, 0.91), in7 = ez(t, 0.9, 0.985);
  return (
    <Svg bg="#8a7f70">
      <defs><LG i="en" s={['#1f56c9', '#0c3594@0.6', '#08256e']} v={[0, 0, 1, 1]} /><RG i="br" s={['#ffe9ad', '#c8963a@0.6', '#6f4a10']} c={[0.35, 0.3, 0.8]} /><RG i="lt" s={['#fff1cf/0.5', '#fff1cf/0@0.7', '#1b130a/0.45']} c={[0.4, 0.3, 0.85]} /></defs>
      {ST.map((s, i) => <g key={i}><rect x={s.x + 4} y={s.y + 4} width={s.w - 8} height={s.h - 8} rx={16} fill={['#b9ab95', '#a5967f', '#c7baa4', '#98897a', '#ad9d8e'][Math.floor(s.c * 5)]} /><path d={`M${s.x + 18} ${s.y + 12}H${s.x + s.w - 22}`} stroke="#e9dfcc" strokeOpacity={0.6} strokeWidth={5} strokeLinecap="round" /><path d={`M${s.x + 18} ${s.y + 110}H${s.x + s.w - 18}`} stroke="#4f4436" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" /><circle cx={s.x + s.w * s.c} cy={s.y + 60} r={5} fill="#6e614f" opacity={0.5} /></g>)}
      <rect width={1920} height={1080} fill="url(#lt)" />
      <rect x={196} y={306} width={1328} height={470} rx={30} fill="#1a150f" opacity={0.45} transform="translate(14 20)" /><rect x={196} y={306} width={1328} height={470} rx={30} fill="#3b2a1b" /><rect x={208} y={318} width={1304} height={446} rx={24} fill="#5c4530" />{[380, 470, 600, 690].map((y) => <path key={y} d={`M212 ${y}Q860 ${y + 20} 1508 ${y - 6}`} stroke="#3b2a1b" strokeOpacity={0.5} strokeWidth={4} fill="none" />)}
      {[1390].map((x) => [385, 697].map((y) => <circle key={y} cx={x} cy={y} r={7} fill="#1c130a" />))}
      {tile('2', 360, 541, 0, 'a')}{tile('0', 703, 541, 0, 'b')}{tile('2', 1046, 541, 0, 'c')}
      {t < 0.39 && tile('7', 1390 + fall * 60, 541 + fall * fall * 900, ang, '7', 0, 0, 156)}{un > 0 && t < 0.3 && screw(1390 + 50 * sw, 385 + 900 * sw * sw, 720 * un + 400 * sw, un)}
      {t > 0.35 && t < 0.92 && tile('8', 1390, lerp(-260, 541, dn) - 850 * out, 7 * Math.sin(Math.PI * dn) * (1 - dn) + 5 * out, '8', 900 * sc)}
      {t > 0.89 && tile('7', 1390, lerp(-260, 541, in7), 0, '9')}
      {/* lampu + ivy */}
      <path d="M180 120H330Q380 120 380 170V190" stroke="#1d1b1a" strokeWidth={14} fill="none" /><path d="M300 250L340 186H420L460 250Z" fill="#1d1b1a" /><path d="M300 250H460L560 560H200Z" fill="#ffe2a0" opacity={0.13 + 0.03 * wave(t, 3)} />
      {[1760, 1840].map((x, i) => <path key={x} d={`M${x} 1080C${x - 90} 800 ${x + 80} 560 ${x - 30} 300S${x + 40} 60 ${x - 20} -20`} stroke="#3d3a1e" strokeWidth={9} fill="none" />)}
      {IV.map((l, i) => <path key={i} d="M0 0L-16 -18L-34 -14L-28 -38L-8 -40L0 -62L8 -40L28 -38L34 -14L16 -18Z" transform={`translate(${l.x} ${l.y}) rotate(${l.a + 9 * wave(t, 2, i * 0.07)}) scale(${l.s})`} fill={['#4d7a35', '#366026', '#6f9a48'][l.c]} stroke="#24451a" strokeWidth={2} />)}
    </Svg>
  );
};
