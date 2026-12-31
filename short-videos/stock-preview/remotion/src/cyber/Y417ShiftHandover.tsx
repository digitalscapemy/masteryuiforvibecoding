import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Bauhaus: tiga cakera syif (siang, petang, malam). Bola berjalan melilit ketiga-tiganya dalam laluan S bersambung. */
const R = 210, CX = [330, 750, 1170], CY = 590, BL = '#1f4e9c', RD = '#e23b2e', YL = '#f6b81e', INK = '#1d1b1a', CR = '#f3ead8';
/** 6 separuh bulatan: [cakera, arah(1 = ikut jam), mula kiri?] */
const LEG: [number, number, number][] = [[0, 1, Math.PI], [1, -1, Math.PI], [2, 1, Math.PI], [2, 1, 0], [1, -1, 0], [0, 1, 0]];
const ball = (t: number) => { const e = (((t % 1) + 1) % 1) * 6, i = Math.floor(e) % 6, [c, d, s] = LEG[i], a = s + d * Math.PI * (e - Math.floor(e)); return {x: CX[c] + (R + 34) * 0 + R * Math.cos(a), y: CY + R * Math.sin(a), c}; };
export const Y417ShiftHandover: React.FC = () => {
  const t = useT(), b = ball(t);
  const act = [0, 1, 2].map((c) => { let m = 0; LEG.forEach(([k], i) => { if (k === c) { const d = Math.abs(((((t - (i + 0.5) / 6) % 1) + 1.5) % 1) - 0.5); m = Math.max(m, Math.max(0, 1 - d * 9)); } }); return m; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <rect width={W} height={H} fill={CR} />
      {/* komposisi latar */}
      <path d="M0 0H540V270H0Z" fill="#e4d8bf" /><rect x={1500} width={420} height={H} fill="#eadfc8" />
      <g transform={`translate(1710 210) rotate(${90 * t * 4})`}><path d="M-110 -110H110V110H-110Z" fill="none" stroke={INK} strokeWidth={10} /><path d="M-110 -110A220 220 0 0 1 110 110" fill="none" stroke={RD} strokeWidth={26} /></g>
      <path d="M1500 560H1920" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={1530 + i * 54} y={590} width={28} height={70 + 60 * (1 + wave(t, 1, i / 7))} fill={i % 3 ? INK : RD} />)}
      <path d="M0 880H1500" stroke={INK} strokeWidth={6} /><rect y={960} width={1500} height={26} fill={INK} /><rect x={(1500 / 6) * 0} y={960} width={1500} height={26} fill={YL} clipPath="url(#pg)" />
      <defs><clipPath id="pg"><rect x={((t * 3) % 1) * 1860 - 360} y={950} width={360} height={50} /></clipPath><clipPath id="d0"><circle cx={CX[0]} cy={CY} r={R - 30} /></clipPath><clipPath id="d1"><circle cx={CX[1]} cy={CY} r={R - 30} /></clipPath><clipPath id="d2"><circle cx={CX[2]} cy={CY} r={R - 30} /></clipPath></defs>
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={70 + (i % 3) * 50} cy={70 + Math.floor(i / 3) * 50} r={11 + 4 * wave(t, 2, i * 0.11)} fill={i === 4 ? RD : INK} />)}
      <path d="M280 250L420 30L560 250Z" fill={BL} /><path d="M280 250L420 30V250Z" fill="#143569" />
      <path d={`M860 40V250M900 40V250M940 40V250M980 40V250`} stroke={INK} strokeWidth={12} /><circle cx={920} cy={145 + 70 * wave(t, 1)} r={44} fill={YL} />
      {/* rel laluan */}
      {CX.map((x, i) => <circle key={i} cx={x} cy={CY} r={R} fill="none" stroke={INK} strokeWidth={62} />)}{CX.map((x, i) => <circle key={i} cx={x} cy={CY} r={R} fill="none" stroke="#fff9ea" strokeWidth={46} />)}
      {/* cakera siang */}
      <g clipPath="url(#d0)"><rect x={CX[0] - R} y={CY - R} width={2 * R} height={2 * R} fill={YL} /><g transform={`translate(${CX[0]} ${CY}) rotate(${360 * t})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-15 -86L0 -150L15 -86Z" fill={INK} transform={`rotate(${i * 30})`} />)}<circle r={72 + 10 * act[0]} fill={RD} /><path d="M0 -72A72 72 0 0 1 0 72Z" fill="#a8241b" /></g></g>
      {/* cakera petang */}
      <g clipPath="url(#d1)"><rect x={CX[1] - R} y={CY - R} width={2 * R} height={2 * R} fill={RD} /><g transform={`translate(${CX[1]} ${CY}) rotate(${-360 * t})`}><path d={`M-200 0H200V200H-200Z`} fill={INK} /><path d="M-96 0A96 96 0 0 1 96 0Z" fill={YL} /><path d="M-200 44H200M-200 84H200M-200 124H200" stroke={RD} strokeWidth={13} /><circle r={18 + 10 * act[1]} fill={CR} /></g></g>
      {/* cakera malam */}
      <g clipPath="url(#d2)"><rect x={CX[2] - R} y={CY - R} width={2 * R} height={2 * R} fill={BL} /><g transform={`translate(${CX[2]} ${CY}) rotate(${360 * t})`}><circle r={104 + 8 * act[2]} fill={CR} /><circle cx={44} cy={-30} r={88} fill={BL} />{[[70, -20], [118, 60], [-20, -138], [100, -100], [-60, 140], [40, 40]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width={16} height={16} fill={YL} transform={`rotate(45 ${x} ${y})`} />)}</g></g>
      {/* ekor bola */}
      {Array.from({length: 16}, (_, i) => { const p = ball(t - (i + 1) * 0.0055); return <circle key={i} cx={p.x} cy={p.y} r={21 - i * 1.2} fill={RD} opacity={0.5 - i * 0.03} />; })}
      <circle cx={b.x} cy={b.y} r={31} fill={INK} /><circle cx={b.x} cy={b.y} r={24} fill={RD} /><circle cx={b.x - 8} cy={b.y - 9} r={7} fill="#fff" />
      {CX.map((x, i) => <rect key={i} x={x - 62} y={848} width={124} height={64} fill={act[i] > 0.05 ? [YL, RD, BL][i] : '#d9ccb0'} stroke={INK} strokeWidth={6} />)}
    </svg>
  );
};
