import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Giroskop loyang dan keluli berputar laju di atas tiang walnut, kekal tegak walaupun condong perlahan. */
const V = (x: number, y: number, z: number): [number, number, number] => [x, y, z];
export const W448GyroStable: React.FC = () => {
  const t = useT(), pr = TAU * t, tilt = 0.24, tipX = 1240, tipY = 760, S = 300;
  // paksi giroskop: condong & berpusing (precession)
  const ax = V(Math.sin(tilt) * Math.cos(pr), Math.cos(tilt), Math.sin(tilt) * Math.sin(pr));
  const cr = (a: number[], b: number[]) => V(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]), nm = (a: number[]) => { const l = Math.hypot(a[0], a[1], a[2]); return V(a[0] / l, a[1] / l, a[2] / l); };
  const e1 = nm(cr(ax, V(0, 0, 1))), e2 = cr(ax, e1), CAM = 0.36, cc = Math.cos(CAM), sc = Math.sin(CAM);
  const pj = (p: number[]) => [tipX + p[0] * S, tipY - (p[1] * cc + p[2] * -sc) * S, p[2] * cc + p[1] * sc];
  const at = (h: number, r: number, a: number) => pj([0, 1, 2].map((i) => ax[i] * h + (e1[i] * Math.cos(a) + e2[i] * Math.sin(a)) * r));
  const ring = (h: number, r: number, a0 = 0, a1 = TAU, n = 64) => Array.from({length: n + 1}, (_, i) => { const q = at(h, r, a0 + ((a1 - a0) * i) / n); return `${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('L');
  const HC = 1.02, spin = t * TAU * 20;
  // gelang luar menegak dalam satah ax & e1'
  const pa = 0.6 + 0, dv = [0, 1, 2].map((i) => e1[i] * Math.cos(pa) + e2[i] * Math.sin(pa));
  const vr = (r: number, th: number) => pj([0, 1, 2].map((i) => ax[i] * (HC + Math.cos(th) * r) + dv[i] * Math.sin(th) * r));
  const half = (r: number, front: boolean) => { const s: string[] = []; const zc = pj([0, 1, 2].map((i) => ax[i] * HC))[2]; let d = ''; let on = false; for (let i = 0; i <= 120; i++) { const q = vr(r, (i / 120) * TAU), f = q[2] > zc; if (f === front) { d += `${on ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; on = true; } else on = false; } s.push(d); return s.join(''); };
  const top = at(HC + 0.94, 0, 0), bot = at(0.0, 0, 0), hub = at(HC, 0, 0);
  const seg = Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, b = ((i + 1) / 40) * TAU + 0.01, m = (a + b) / 2, z = at(HC, 0.8, m)[2]; return {a, b, m, z}; }).sort((p, q) => p.z - q.z);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.64" cy="0.4" r="0.85"><stop offset="0" stopColor="#e9d3ad" /><stop offset="0.5" stopColor="#b98a58" /><stop offset="1" stopColor="#4d2e1a" /></radialGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d4a28" /><stop offset="0.2" stopColor="#5c3219" /><stop offset="1" stopColor="#26130a" /></linearGradient><linearGradient id="wn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a1d0f" /><stop offset="0.32" stopColor="#c08250" /><stop offset="0.6" stopColor="#7a4524" /><stop offset="1" stopColor="#2b150a" /></linearGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d4511" /><stop offset="0.35" stopColor="#ffe7a4" /><stop offset="0.6" stopColor="#cf9736" /><stop offset="1" stopColor="#5a370c" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#120703" stopOpacity="0.75" /><stop offset="1" stopColor="#120703" stopOpacity="0" /></radialGradient><radialGradient id="dk" gradientUnits="userSpaceOnUse" cx={hub[0] - 90} cy={hub[1] - 40} r={330}><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#c5ced8" /><stop offset="1" stopColor="#67727f" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 480} -40L${-300 + i * 480} 900H${-60 + i * 480}L${400 + i * 480} -40Z`} fill="#fff1cf" opacity={0.08 + 0.025 * wave(t, 1, i * 0.25)} />)}
      <rect y={900} width={W} height={180} fill="url(#tb)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M0 ${912 + i * 14}C500 ${904 + i * 14 + (i % 3) * 8} 1300 ${922 + i * 14 - (i % 4) * 6} 1920 ${910 + i * 14}`} stroke={i % 2 ? '#a06a3e' : '#2f190c'} strokeWidth={3} fill="none" opacity={0.35} />)}
      <ellipse cx={tipX + 70} cy={972} rx={380} ry={48} fill="url(#sh)" /><ellipse cx={tipX + ax[0] * 260 + 40} cy={980} rx={300} ry={30} fill="url(#sh)" opacity={0.6} />
      {/* tiang */}
      <path d={`M${tipX - 170} 978C${tipX - 170} 940 ${tipX - 120} 930 ${tipX - 60} 922C${tipX - 26} 910 ${tipX - 22} 880 ${tipX - 20} 850H${tipX + 20}C${tipX + 22} 880 ${tipX + 26} 910 ${tipX + 60} 922C${tipX + 120} 930 ${tipX + 170} 940 ${tipX + 170} 978C${tipX + 90} 1000 ${tipX - 90} 1000 ${tipX - 170} 978Z`} fill="url(#wn)" /><path d={`M${tipX - 17} 852L${tipX - 26} 806H${tipX + 26}L${tipX + 17} 852Z`} fill="url(#wn)" /><path d={`M${tipX - 40} 806H${tipX + 40}V788C${tipX + 40} 774 ${tipX - 40} 774 ${tipX - 40} 788Z`} fill="url(#br)" /><ellipse cx={tipX} cy={780} rx={26} ry={8} fill="#4d2f0b" />
      {/* gelang belakang */}
      <path d={half(0.96, false)} stroke="#5a370c" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={half(0.96, false)} stroke="#c08a34" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M${bot[0]} ${bot[1]}L${hub[0]} ${hub[1]}`} stroke="#4b5561" strokeWidth={24} strokeLinecap="round" /><path d={`M${bot[0] - 3} ${bot[1]}L${hub[0] - 3} ${hub[1]}`} stroke="#e8eef4" strokeWidth={7} strokeLinecap="round" />
      {/* roda: rim bertebal */}
      {seg.map((s, i) => { const p = at(HC - 0.09, 0.8, s.a), q = at(HC - 0.09, 0.8, s.b), r = at(HC + 0.09, 0.8, s.b), u = at(HC + 0.09, 0.8, s.a), l = 0.5 + 0.5 * Math.cos(s.m + pr - 2.4), st = (Math.floor((s.m + spin) / (TAU / 8)) % 2 + 2) % 2; return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}L${r[0]} ${r[1]}L${u[0]} ${u[1]}Z`} fill={`rgb(${70 + 160 * l},${80 + 160 * l},${92 + 158 * l})`} stroke={`rgb(${70 + 160 * l},${80 + 160 * l},${92 + 158 * l})`} data-s={st} />; })}
      <path d={`M${ring(HC + 0.09, 0.8)}Z`} fill="url(#dk)" /><path d={`M${ring(HC + 0.09, 0.62)}Z`} fill="#4b3a2c" opacity={0.55} />
      {Array.from({length: 6}, (_, i) => { const a = (i / 6) * TAU + spin, p = at(HC + 0.09, 0.12, a), q = at(HC + 0.09, 0.64, a); return <g key={i}>{[0, 1, 2, 3, 4].map((g) => { const b = a - g * 0.11, w = at(HC + 0.09, 0.64, b); return <path key={g} d={`M${hub[0]} ${hub[1] - 26}L${w[0]} ${w[1]}`} stroke="#d5dde6" strokeWidth={22} opacity={0.16} />; })}<path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#dfe6ee" strokeWidth={15} opacity={0.5} /></g>; })}
      <path d={ 'M' + ring(HC + 0.095, 0.71)} stroke="#c0392b" strokeWidth={11} fill="none" /><path d={'M' + ring(HC + 0.095, 0.71, spin, spin + 0.7, 10)} stroke="#ffd0b8" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} /><path d={'M' + ring(HC + 0.095, 0.785, 2.6 - pr, 3.9 - pr, 20)} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d={`M${ring(HC + 0.13, 0.13)}Z`} fill="url(#br)" stroke="#5a370c" strokeWidth={3} />
      <path d={`M${at(HC + 0.13, 0, 0).slice(0, 2).join(' ')}L${top[0]} ${top[1]}`} stroke="#4b5561" strokeWidth={20} strokeLinecap="round" /><path d={`M${at(HC + 0.13, 0, 0)[0] - 3} ${at(HC + 0.13, 0, 0)[1]}L${top[0] - 3} ${top[1]}`} stroke="#e8eef4" strokeWidth={6} strokeLinecap="round" />
      {/* gelang hadapan */}
      <path d={half(0.96, true)} stroke="#5a370c" strokeWidth={27} fill="none" strokeLinecap="round" /><path d={half(0.96, true)} stroke="#e0aa4a" strokeWidth={18} fill="none" strokeLinecap="round" /><path d={half(0.965, true)} stroke="#fff3c4" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
      <circle cx={top[0]} cy={top[1] - 6} r={24} fill="url(#br)" stroke="#5a370c" strokeWidth={3} /><circle cx={top[0] - 7} cy={top[1] - 14} r={7} fill="#fff8dc" /><circle cx={bot[0]} cy={bot[1] + 4} r={16} fill="url(#br)" stroke="#5a370c" strokeWidth={3} />
      {/* benang gerakan */}
      {[0, 1].map((i) => <path key={i} d={'M' + ring(HC + (i ? 0.2 : -0.18), 1.06, -pr + (i ? 0.4 : 3.3), -pr + (i ? 1.5 : 4.5), 18)} stroke="#fff6df" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.0} />)}
    </svg></AbsoluteFill>
  );
};
