import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Dari atas: sikat kayu menyisir gentian kashmir; gentian halus terapung mengikut laluan gigi. */
const N = 1500;
const FB = R(5, N, (r) => [r(), r(), r(), r()]);
const DN = R(8, 120, (r) => [r(), r(), r(), r()]);
export const G0036CashmereComb: React.FC = () => {
  const t = useT(), cx = 520 + 560 * (0.5 - 0.5 * Math.cos(t * TAU)), vel = Math.sin(t * TAU), cy = 470 + wave(t, 2) * 14;
  return (
    <AbsoluteFill style={{background: '#8f5f3f'}}>
      <Svg><defs>{lg('w', [[0, '#a8724b'], [1, '#7b4c30']], 1, 0.3)}{rg('v', [[0, '#000', 0], [1, '#2a1208', 0.5]], 0.45, 0.5, 0.75)}</defs><rect width={W} height={H} fill="url(#w)" />{R(2, 7, (r, i) => <g key={i}><path d={`M0 ${i * 160}H1920`} stroke="#4f2c18" strokeWidth={5} opacity={0.6} /><path d={Array.from({length: 7}, () => { const y = i * 160 + 14 + r() * 134; return `M0 ${y}C480 ${y + r() * 22 - 11} 1300 ${y + r() * 26 - 13} 1920 ${y + r() * 10}`; }).join('')} stroke="#5f3820" strokeWidth={2.5} opacity={0.4} fill="none" /></g>)}<rect width={W} height={H} fill="url(#v)" /></Svg>
      <Cv draw={(c) => {
        c.scale(2, 2); c.lineCap = 'round'; c.fillStyle = 'rgba(40,16,6,.35)'; c.beginPath(); c.ellipse(690, 620, 640, 330, 0, 0, 7); c.fill();
        for (let i = 0; i < N; i++) { const [a, b, q, z] = FB[i], an = a * TAU, rr = Math.pow(b, 0.55), x = 680 + Math.cos(an) * rr * 600, y = 590 + Math.sin(an) * rr * 300; if (q > 0.96) continue; const d = x - cx, near = Math.exp(-((d / 210) ** 2)) * Math.exp(-(((y - 560) / 330) ** 2)), behind = d < 0 ? Math.exp(-((d / 420) ** 2)) : 0, L = 70 + q * 130, tilt = (1 - near) * Math.sin(x * 0.012 + y * 0.02 + a * 9) * 0.9 * (1 - behind * 0.6), curl = (1 - near * 0.85) * (18 + z * 30), lift = near * vel * 34; c.strokeStyle = `hsla(${24 + z * 12},${30 + q * 16}%,${70 + z * 20 - (1 - rr) * 4}%,.62)`; c.lineWidth = 1.2 + z * 2.2; c.beginPath(); c.moveTo(x - Math.cos(tilt) * L * 0.5, y - Math.sin(tilt) * L * 0.5); c.bezierCurveTo(x - L * 0.2, y + curl - lift * 0.4, x + L * 0.2 + lift, y - curl + wave(t, 1, a) * 6, x + Math.cos(tilt) * L * 0.5 + lift, y + Math.sin(tilt) * L * 0.5); c.stroke(); }
        // gumpalan halus terapung
        for (const [a, b, q, z] of DN) { const u = (t + a) % 1, x = 1120 + b * 760 - u * 130 + Math.sin(TAU * (t + q)) * 50, y = 1040 - u * 1060 + Math.sin(TAU * (2 * t + z)) * 20, o = Math.sin(u * Math.PI), s = 12 + z * 26; c.strokeStyle = `hsla(${26 + q * 10},45%,${84 + z * 10}%,${0.55 * o})`; c.lineWidth = 1.6; for (let j = 0; j < 7; j++) { const g = j * 1.37 + a * 6 + TAU * (t * (q > 0.5 ? 1 : -1)), e = s * (0.7 + 0.9 * Math.abs(Math.sin(j * 2.3 + b * 9))), o2 = Math.sin(j * 4.1 + z * 7) * s * 0.7; c.beginPath(); c.moveTo(x - Math.cos(g) * e, y - Math.sin(g) * e); c.bezierCurveTo(x - Math.sin(g) * o2, y + Math.cos(g) * o2, x + Math.sin(g) * o2, y - Math.cos(g) * o2, x + Math.cos(g + 0.5) * e, y + Math.sin(g + 0.5) * e); c.stroke(); } }
      }} />
      <Svg><defs>{lg('k', [[0, '#e9c08a'], [0.5, '#c98e52'], [1, '#8a5528']])}</defs>
        <g transform={`translate(${cx} ${cy}) rotate(${vel * 3})`}><g opacity={0.3} transform="translate(26 34)"><rect x={-46} y={-330} width={92} height={560} rx={40} fill="#1f0d05" /></g>
          {Array.from({length: 21}, (_, i) => <path key={i} d={`M-30 ${-196 + i * 20}h-76q-12 5 0 10h76z`} transform="translate(-8 0)" fill={i % 2 ? '#b57a42' : '#d9a566'} stroke="#6b3f1c" strokeWidth={2} />)}
          <rect x={-46} y={-330} width={92} height={560} rx={40} fill="url(#k)" stroke="#6b3f1c" strokeWidth={5} /><path d="M-26 -290Q-34 -40 -24 190M4 -300Q-8 -60 8 200M28 -280Q20 -40 28 180" stroke="#8a5528" strokeWidth={3} opacity={0.6} fill="none" /><rect x={-36} y={-318} width={20} height={530} rx={10} fill="#fff" opacity={0.18} /><circle cy={-274} r={17} fill="#5f3518" /><circle cy={-274} r={11} fill="#8f5f3f" /></g></Svg>
    </AbsoluteFill>
  );
};
