import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art: penyuling air solar di gurun. Matahari memanaskan tanah lembap, embun mengalir di bawah plastik dan menitis ke cawan. Ruang teks kanan. */
const K = '#16464d', T = '#2ba7a3', S = '#f0b35a', st = {fill: 'none', stroke: K, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const SP = (() => { const r = mulberry32(4); return Array.from({length: 220}, () => [r() * W, r() * H, 1 + r() * 2, r()]); })(), GR = (() => { const r = mulberry32(14); return Array.from({length: 130}, () => ({x: r() * W, y: 720 + r() * 340, r: 2.4 + r() * 5})).filter((q) => !(q.x > 250 && q.x < 1090 && q.y < 1000 - Math.abs(q.x - 670) * 0.3)); })();
export const D478SolarStill: React.FC = () => {
  const t = useT(), CX = 670, GY = 690, dip = 806 + wave(t, 2) * 2, L = (u: number, s: number): [number, number] => [CX + s * (400 - 400 * u), GY - 6 + (dip - GY) * u], ND = 6;
  const drip = (t * ND) % 1, lvl = 926 - 16 * (0.5 + 0.5 * wave(t, 1, -0.25));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6e2" /><stop offset="1" stopColor="#f6dfb4" /></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff5f0" /><stop offset="1" stopColor="#b7e3dc" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{SP.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c98f45" opacity={0.14 + o * 0.16} />)}
      <circle cx={420} cy={250} r={150} fill="#ffe3a3" opacity={0.8} /><path d="M420 150A100 100 0 1 1 419 150A100 100 0 0 1 505 200A70 70 0 1 1 372 300" {...st} />
      {Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + t * 45} 420 250)`} d={`M420 ${122 - 6 * wave(t, 2, i % 2 ? 0.5 : 0)}V${88 - 13 * wave(t, 2, i % 2 ? 0.5 : 0)}`} {...st} stroke={i % 2 ? S : K} />)}
      {/* sinar ke penyuling */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${520 + i * 52} ${364 - i * 34}L${560 + i * 92} ${660 - i * 6}`} {...st} stroke={S} strokeWidth={7} strokeDasharray="24 22" strokeDashoffset={-t * 46 * 7} />)}
      {/* bukit pasir satu garis + kaktus */}
      <path d="M-20 650C120 560 210 600 300 640C340 660 300 690 250 690" {...st} stroke={K} strokeWidth={6} opacity={0.55} /><path d="M1090 690C1200 640 1300 560 1460 590C1620 620 1700 660 1940 600" {...st} strokeWidth={6} opacity={0.55} /><path d="M1240 640C1340 600 1420 640 1520 660" {...st} strokeWidth={5} opacity={0.35} />
      <g transform={`translate(1560 690) rotate(${wave(t, 1) * 1.2})`}><path d="M-34 0V-250C-34 -300 34 -300 34 -250V0M-34 -90H-70C-100 -90 -104 -110 -104 -130V-170C-104 -204 -62 -204 -62 -170V-140H-34M34 -130H62V-196C62 -230 104 -230 104 -196V-120C104 -100 96 -84 70 -84H34" fill="#d5efe6" stroke={K} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /><path d="M0 -20V-256M-83 -130V-160M83 -130V-186" {...st} stroke={T} strokeWidth={5} strokeDasharray="4 17" /><path d="M-13 -290C-26 -316 -4 -330 2 -312C10 -332 32 -314 16 -290Z" fill="#ff8f6b" stroke={K} strokeWidth={6} /></g>
      {/* lubang keratan */}
      <path d={`M250 ${GY}C290 760 350 900 460 962C560 1010 780 1010 880 962C990 900 1050 760 1090 ${GY}Z`} fill="url(#hl)" /><path d={`M330 850C420 960 560 1000 ${CX} 1000C780 1000 920 960 1010 850C960 960 800 1040 ${CX} 1040C540 1040 380 960 330 850Z`} fill="#c98f45" opacity={0.4} />
      <path d={`M-20 ${GY}H250C290 760 350 900 460 962C560 1010 780 1010 880 962C990 900 1050 760 1090 ${GY}H1940`} {...st} />
      {GR.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="none" stroke="#c98f45" strokeWidth={3} opacity={0.6} />)}
      {/* daun lembap di dalam */}
      {[[430, 916, -40], [500, 960, -10], [840, 960, 20], [912, 914, 46]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 2, i * 0.2) * 3})`}><path d="M0 0C-26 -20 -24 -62 0 -84C24 -62 26 -20 0 0ZM0 -6V-66" fill="#bfe3a8" stroke={K} strokeWidth={6} strokeLinejoin="round" /></g>)}
      {/* wap naik */}
      {Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 5), u = (r() + t * 2) % 1, x = 400 + i * 68, y0 = 930 - Math.abs(x - CX) * 0.2; if (Math.abs(x - CX) < 90) return null; return <path key={i} d={`M${x} ${y0 - u * 110}q13 -13 0 -26t0 -26`} {...st} stroke={T} strokeWidth={6} opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      {/* cawan */}
      <path d={`M${CX - 74} ${lvl}Q${CX - 36} ${lvl - 5 * Math.sin(drip * TAU)} ${CX} ${lvl}T${CX + 74} ${lvl}L${CX + 60} 984H${CX - 60}Z`} fill={T} opacity={0.65} /><path d={`M${CX - 84} 884L${CX - 62} 986H${CX + 62}L${CX + 84} 884`} {...st} />
      {[0, 1].map((i) => { const u = (drip + i * 0.5) % 1; return <ellipse key={i} cx={CX} cy={lvl} rx={8 + u * 56} ry={2 + u * 8} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - u} />; })}
      {/* plastik */}
      <path d={`M250 ${GY - 6}Q${460} ${GY + 30} ${CX} ${dip}Q880 ${GY + 30} 1090 ${GY - 6}`} fill="#fff" fillOpacity={0.4} stroke={T} strokeWidth={9} strokeLinejoin="round" /><path d={`M250 ${GY - 6}Q${460} ${GY + 30} ${CX} ${dip}`} {...st} stroke="#fff" strokeWidth={4} transform="translate(6 -9)" opacity={0.8} />
      {[250, 1090].map((x) => <g key={x}><path d={`M${x - 74} ${GY - 4}C${x - 78} ${GY - 54} ${x - 30} ${GY - 78} ${x + 6} ${GY - 68}C${x + 50} ${GY - 74} ${x + 78} ${GY - 40} ${x + 70} ${GY - 4}Z`} fill="#fbe6bd" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={`M${x - 36} ${GY - 40}Q${x - 14} ${GY - 54} ${x + 8} ${GY - 48}`} {...st} strokeWidth={5} opacity={0.6} /></g>)}
      <path d={`M${CX - 40} ${dip - 14}C${CX - 48} ${dip - 52} ${CX - 14} ${dip - 70} ${CX + 12} ${dip - 62}C${CX + 44} ${dip - 60} ${CX + 48} ${dip - 28} ${CX + 38} ${dip - 14}C${CX + 14} ${dip - 2} ${CX - 14} ${dip - 2} ${CX - 40} ${dip - 14}Z`} fill="#fbe6bd" stroke={K} strokeWidth={8} />
      {/* embun mengalir di bawah plastik */}
      {[-1, 1].map((s) => Array.from({length: 7}, (_, i) => { const u = (i / 7 + t * 3 / 7 * 1 + (s > 0 ? 0.07 : 0)) % 1, v = 0.1 + u * 0.88, x = CX + s * (420 * (1 - v)), q = 1 - v, y = GY - 6 + (dip - GY + 6) * (1 - q * q) * 0.55 + (dip - GY + 6) * v * 0.45 + 15, r = 6 + v * 8; void L; return <path key={`${s}${i}`} transform={`translate(${x} ${y}) scale(${(r / 10) * Math.min(1, u * 8)})`} d="M0 -12C-9 0 -11 5 -11 9A11 11 0 0 0 11 9C11 5 9 0 0 -12Z" fill={T} stroke={K} strokeWidth={4} />; }))}
      {drip < 0.62 && <path transform={`translate(${CX} ${dip + 16 + (drip / 0.62) ** 2 * (lvl - dip - 26)}) scale(1.35)`} d="M0 -13C-9 0 -11 5 -11 9A11 11 0 0 0 11 9C11 5 9 0 0 -13Z" fill={T} stroke={K} strokeWidth={4} />}{drip >= 0.62 && <path transform={`translate(${CX} ${dip + 14}) scale(${((drip - 0.62) / 0.38) * 1.35})`} d="M0 -13C-9 0 -11 5 -11 9A11 11 0 0 0 11 9C11 5 9 0 0 -13Z" fill={T} stroke={K} strokeWidth={4} />}
      {/* helang mengelilingi */}
      <path transform={`translate(${1240 + Math.cos(TAU * t) * 90} ${250 + Math.sin(TAU * t) * 26})`} d={`M-54 ${-8 + wave(t, 4) * 9}Q-26 -28 0 0Q26 -28 54 ${-8 + wave(t, 4) * 9}`} {...st} strokeWidth={6} />
    </svg></AbsoluteFill>
  );
};
