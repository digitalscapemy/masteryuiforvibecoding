import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan bukit: gua berbentuk gelang dengan pintu ajaib di hujung. Kereta tanglung masuk satu laluan, keluar satu lagi. */
const CX = 960, CY = 700, RX = 430, RY = 205, r0 = mulberry32(18), sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const ROCK = Array.from({length: 190}, () => ({x: r0() * W, y: 420 + r0() * 660, s: 8 + r0() * 34, a: r0() * 180, c: r0()})).filter((q) => Math.abs(Math.hypot((q.x - CX) / RX, (q.y - CY) / RY) - 1) * RY > 100);
const CRY = Array.from({length: 26}, (_, i) => { const a = (i / 26) * TAU + r0() * 0.2, s = i % 2 ? 1 : -1; return {a, s, l: 18 + r0() * 30, c: ['#8f7dff', '#5fd6d0', '#ff9ad0'][i % 3]}; }).filter((q) => Math.abs(Math.sin(q.a) + 1) > 0.12 && Math.abs(Math.sin(q.a) - 1) > 0.1);
const STAR = Array.from({length: 90}, () => ({x: r0() * W, y: r0() * 380, s: 1 + r0() * 2, p: r0(), k: 1 + Math.floor(r0() * 3)}));
export const Y462ZeroKnowledgeCave: React.FC = () => {
  const t = (useT() + 0.2) % 1;
  // 0-0.12 turun dari mulut gua, 0.12-0.78 kelilingi gelang (jeda depan pintu), 0.78-1 keluar
  const u = t < 0.12 ? 0 : t < 0.4 ? 0.5 * sm((t - 0.12) / 0.28) : t < 0.5 ? 0.5 : t < 0.78 ? 0.5 + 0.5 * sm((t - 0.5) / 0.28) : 1, door = sm((t - 0.41) / 0.06) * (1 - sm((t - 0.62) / 0.08)), dy = t < 0.12 ? 1 - sm(t / 0.12) : t > 0.8 ? sm((t - 0.8) / 0.18) : 0;
  const a0 = -Math.PI / 2 - TAU * u; const x = CX + RX * Math.cos(a0), y = CY + RY * Math.sin(a0) - dy * 340;
  const light = <><circle cx={x} cy={y - 20} r={330 + 14 * wave(t, 9)} fill="url(#lg)" /></>;
  const tun = `M${CX - RX} ${CY}A${RX} ${RY} 0 1 0 ${CX + RX} ${CY}A${RX} ${RY} 0 1 0 ${CX - RX} ${CY}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1d1540'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17103a" /><stop offset="0.6" stopColor="#4a2f78" /><stop offset="1" stopColor="#c0628a" /></linearGradient>
        <linearGradient id="ea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a6a" /><stop offset="0.25" stopColor="#553258" /><stop offset="1" stopColor="#241433" /></linearGradient>
        <radialGradient id="lg"><stop offset="0" stopColor="#ffeeb8" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ffc45e" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9a3a" stopOpacity="0" /></radialGradient>
        <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5fd6d0" /><stop offset="0.5" stopColor="#d6fff8" /><stop offset="1" stopColor="#3fa8b0" /></linearGradient>
        <mask id="tm" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><path d={tun} fill="none" stroke="#fff" strokeWidth={128} /><rect x={CX - 62} y={330} width={124} height={190} fill="#fff" /></mask>
      </defs>
      <rect width={W} height={480} fill="url(#sk)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}<circle cx={1560} cy={150} r={62} fill="#ffe9c0" /><circle cx={1536} cy={136} r={54} fill="#2a1c58" />
      <path d="M0 440C200 340 380 380 560 320S800 210 960 220S1220 260 1400 340S1720 380 1920 350V560H0Z" fill="#3a2560" /><path d="M0 460C240 400 420 420 600 370S820 290 960 292S1160 320 1340 390S1700 440 1920 410V1080H0Z" fill="url(#ea)" /><path d="M0 460C240 400 420 420 600 370S820 290 960 292S1160 320 1340 390S1700 440 1920 410" stroke="#8fae5a" strokeWidth={20} fill="none" />
      {Array.from({length: 16}, (_, i) => { const X = [50, 130, 220, 330, 440, 540, 1390, 1470, 1580, 1660, 1750, 1850, 90, 380, 1520, 1810][i], Y = 452 - (X < 960 ? (X / 960) * 80 : 0) + (X > 960 ? -30 + (X - 1400) * 0.02 : 0); return <g key={i} transform={`translate(${X} ${Y}) scale(${0.8 + (i % 4) * 0.16})`}><rect x={-5} y={-20} width={10} height={24} fill="#2a1833" /><path d={`M${3 * wave(t, 1, i * 0.17)} -112L-34 -14H34Z`} fill={i % 2 ? '#3f6a58' : '#2f5550'} /></g>; })}
      {ROCK.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y + 40}) rotate(${q.a})`} d={`M${-q.s} 0L${-q.s * 0.4} ${-q.s * 0.6}L${q.s * 0.7} ${-q.s * 0.5}L${q.s} ${q.s * 0.2}L0 ${q.s * 0.55}Z`} fill={q.c > 0.5 ? '#8a5a7a' : '#1d1029'} opacity={0.4} />)}
      {[600, 760, 920].map((Y, i) => <path key={Y} d={`M0 ${Y}C400 ${Y - 30} 700 ${Y + 40} 1100 ${Y}S1700 ${Y - 20} 1920 ${Y + 10}`} stroke="#8a5a7a" strokeWidth={5} fill="none" opacity={0.24 + i * 0.03} />)}
      {/* gua */}
      <path d={tun} fill="none" stroke="#1a0e26" strokeWidth={158} /><rect x={CX - 78} y={300} width={156} height={210} fill="#1a0e26" /><path d={tun} fill="none" stroke="#33204a" strokeWidth={128} /><rect x={CX - 62} y={296} width={124} height={220} fill="#33204a" />
      <g mask="url(#tm)">{light}{Array.from({length: 70}, (_, i) => { const q = (i / 70) * TAU, s = i % 2 ? 1 : -1, X = CX + (RX + s * 58) * Math.cos(q), Y = CY + (RY + s * 58) * Math.sin(q); return <ellipse key={i} cx={X} cy={Y} rx={26 + (i % 5) * 5} ry={13} fill="#1a0e26" transform={`rotate(${(q * 360) / TAU + 90} ${X} ${Y})`} opacity={0.75} />; })}
        {CRY.map((q, i) => { const X = CX + (RX + q.s * 62) * Math.cos(q.a), Y = CY + (RY + q.s * 62) * Math.sin(q.a), d = Math.hypot(X - x, Y - y), g = Math.max(0.25, 1 - d / 380), an = (Math.atan2(CY + RY * Math.sin(q.a) - Y, CX + RX * Math.cos(q.a) - X) * 360) / TAU + 90; return <g key={i} transform={`translate(${X} ${Y}) rotate(${an})`} opacity={g}><path d={`M-10 6L-5 ${-q.l}L4 ${-q.l * 0.8}L11 6Z`} fill={q.c} /><path d={`M-10 6L-5 ${-q.l}L-1 6Z`} fill="#fff" opacity={0.5} /></g>; })}</g>
      {/* pintu ajaib di dasar gelang */}
      <g transform={`translate(${CX} ${CY + RY})`}><path d="M-30 -66H30V66H-30Z" fill="#1a0e26" />{[-1, 1].map((s) => <g key={s} transform={`translate(0 ${s * 58 * door})`}><path d={s < 0 ? 'M-22 -64H22V0L11 -9L0 0L-11 -9L-22 0Z' : 'M-22 64H22V0L11 -9L0 0L-11 -9L-22 0Z'} fill="url(#dr)" opacity={0.95} /><circle cy={s * 34} r={9} fill="#7a3fd0" /></g>)}<path d="M-34 -72H34V72H-34Z" fill="none" stroke="#c9a8ff" strokeWidth={9} opacity={0.6 + 0.4 * door} />{door > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const e = (t * 9 + i / 6) % 1; return <circle key={i} cx={(i % 2 ? 1 : -1) * (30 + 60 * e)} cy={-50 + i * 20} r={6 * (1 - e)} fill="#d6fff8" opacity={door} />; })}</g>
      {/* mulut gua */}
      <path d={`M${CX - 96} 312C${CX - 100} 230 ${CX + 100} 230 ${CX + 96} 312Z`} fill="#1a0e26" /><path d={`M${CX - 96} 314C${CX - 100} 230 ${CX + 100} 230 ${CX + 96} 314`} stroke="#c9a8c0" strokeWidth={17} fill="none" strokeDasharray="34 6" />
      {/* tanglung terapung */}
      <g transform={`translate(${x} ${y + 5 * wave(t, 6)}) rotate(${5 * wave(t, 3)})`}><path d="M-13 -56A13 13 0 0 1 13 -56" stroke="#ffd98a" strokeWidth={6} fill="none" /><path d="M-27 -38L-15 -56H15L27 -38Z" fill="#b5762a" /><path d="M-24 -38H24L29 18H-29Z" fill="#fff3c8" /><path d={`M0 ${-24 - 3 * wave(t, 11)}C15 -6 11 12 0 13C-11 12 -15 -6 0 ${-24 - 3 * wave(t, 11)}Z`} fill="#ff8a2e" /><path d="M-9 -38L-11 18M9 -38L11 18" stroke="#b5762a" strokeWidth={4} /><rect x={-33} y={17} width={66} height={13} rx={5} fill="#b5762a" /></g>
    </svg>
  );
};
