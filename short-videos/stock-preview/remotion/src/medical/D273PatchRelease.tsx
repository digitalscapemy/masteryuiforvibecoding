import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan: tampalan ubat atas kulit; bebola biru meresap dari takungan melalui sel ke kapilari dan dibawa pergi. */
const r = mulberry32(273);
const MO = Array.from({length: 70}, () => ({x: 520 + r() * 880, p: r(), s: 9 + r() * 7, w: r()}));
const CELL = Array.from({length: 4}, (_, j) => Array.from({length: 24}, (_, i) => ({x: -40 + i * 86 + (j % 2) * 43, y: 566 + j * 50, h: r()}))).flat();
const RBC = Array.from({length: 24}, (_, i) => ({u: i / 24 + r() * 0.02, o: (r() - 0.5) * 30, a: r() * 180}));
const capY = (x: number) => 900 + Math.sin(x / 210) * 22;
export const D273PatchRelease: React.FC = () => {
  const t = useT(), br = wave(t, 2) * 4;
  return (
    <AbsoluteFill style={{background: '#dff1fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2fafe" /><stop offset="1" stopColor="#c5e3f3" /></linearGradient>
          <linearGradient id="de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc7b0" /><stop offset="1" stopColor="#ee8f82" /></linearGradient>
          <linearGradient id="ve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9434f" /><stop offset="0.5" stopColor="#b02438" /><stop offset="1" stopColor="#8a1630" /></linearGradient>
          <linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff7ea" /><stop offset="1" stopColor="#e6c9a4" /></linearGradient>
          <radialGradient id="mo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e4f6ff" /><stop offset="0.45" stopColor="#4aa8f0" /><stop offset="1" stopColor="#1557a8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={960} cy={480} rx={620 + i * 120 + wave(t, 2, -i * 0.15) * 14} ry={190 + i * 70} fill="none" stroke="#9fcbe4" strokeWidth={3} strokeDasharray="5 18" strokeLinecap="round" opacity={0.6 - i * 0.15} />)}
        {/* dermis */}
        <path d="M0 540H1920V1080H0Z" fill="url(#de)" />
        {Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 92 - 30} ${780 + ((i * 37) % 60)}q40 -26 84 0t84 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.28} strokeLinecap="round" />)}
        {/* sel epidermis */}
        {CELL.map((c, i) => {const j = Math.floor(i / 24), near = MO.reduce((a, m) => {const u = (t * 2 + m.p) % 1, y = 470 + u * 440; return Math.max(a, Math.exp(-(((m.x - c.x - 40) / 40) ** 2) - ((y - c.y) / 30) ** 2));}, 0); return <g key={i}><rect x={c.x + 3} y={c.y - 22 + j * 1} width={80} height={44} rx={j < 1 ? 9 : 19} fill={['#f7d3b8', '#ffb59c', '#ff9f8c', '#f58b80'][j]} stroke="#e08573" strokeWidth={3} />{j > 0 && <ellipse cx={c.x + 43} cy={c.y + j} rx={11 + c.h * 4} ry={8} fill="#b9506a" opacity={0.75} />}<rect x={c.x + 3} y={c.y - 22 + j} width={80} height={44} rx={j < 1 ? 9 : 19} fill="#6cc0ff" opacity={near * 0.5} /></g>;})}
        {/* kapilari */}
        <path d={'M-40 ' + capY(-40) + Array.from({length: 51}, (_, i) => `L${i * 40} ${capY(i * 40).toFixed(1)}`).join('')} stroke="#8a1630" strokeWidth={112} fill="none" /><path d={'M-40 ' + capY(-40) + Array.from({length: 51}, (_, i) => `L${i * 40} ${capY(i * 40).toFixed(1)}`).join('')} stroke="#c9364a" strokeWidth={92} fill="none" /><path d={'M-40 ' + (capY(-40) - 32) + Array.from({length: 51}, (_, i) => `L${i * 40} ${(capY(i * 40) - 32).toFixed(1)}`).join('')} stroke="#ff9a95" strokeWidth={8} fill="none" opacity={0.7} />
        {RBC.map((c, i) => {const x = ((c.u + t) % 1) * 2060 - 70; return <g key={i} transform={`translate(${x} ${capY(x) + c.o}) rotate(${c.a + wave(t, 1, c.u) * 60}) scale(1 0.62)`}><circle r={26} fill="#7d1028" /><circle r={24} cy={-2} fill="#ef5560" /><circle r={11} fill="#b02438" /></g>;})}
        {/* tampalan */}
        <g transform={`translate(0 ${br * 0.4})`}>
          <path d="M392 540C396 470 430 436 500 432H1420C1490 436 1524 470 1528 540Z" fill="#7d5a3a" opacity={0.18} transform="translate(0 12)" /><path d="M392 542C396 466 430 424 500 420H1420C1490 424 1524 466 1528 542Z" fill="url(#pa)" stroke="#c9a273" strokeWidth={5} /><path d="M486 542V476Q486 460 504 460H1416Q1434 460 1434 476V542Z" fill="#bfe2fa" stroke="#6fb0dd" strokeWidth={5} />
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={514 + i * 22.6} cy={486 + (i % 2) * 24 + wave(t, 3, i * 0.13) * 4} r={9.5} fill="url(#mo)" />)}
          <path d="M486 540H1434" stroke="#fff" strokeWidth={9} strokeDasharray="22 11" />{Array.from({length: 17}, (_, i) => <circle key={i} cx={560 + i * 50} cy={441} r={4} fill="#c9a273" />)}<path d="M430 480C440 452 466 440 504 438" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* molekul meresap */}
        {MO.map((m, i) => {const u = (t * 2 + m.p) % 1, dn = Math.min(1, u / 0.72), al = Math.max(0, (u - 0.72) / 0.28), x = m.x + wave(t, 2, m.w) * 14 * dn + al * al * 420, y0 = 520 + dn * (capY(m.x) - 520), y = al > 0 ? capY(x) + (m.w - 0.5) * 40 * Math.min(1, al * 4) : y0; return <circle key={i} cx={x} cy={y} r={m.s * Math.min(1, u * 9, (1 - u) * 7)} fill="url(#mo)" />;})}
        <path d="M0 544H392M1528 544H1920" stroke="#c9775f" strokeWidth={5} opacity={0.6} />
        {[150, 260, 1690, 1800].map((x, i) => <path key={x} d={`M${x} 700C${x + 6} 620 ${x} 580 ${x + 4} 540Q${x + 18} 440 ${x + 52 + wave(t, 2, i * 0.2) * 14} 380`} stroke="#5a3626" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
