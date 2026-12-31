import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: pilin logaritma cengkerang siput dibina oleh kotak emas dan jangka lukis, garis dilukis dan dipadam. */
const LN = '#dff1ff', DIM = '#8fc4ee';
const PHI = 1.61803399, B = Math.log(PHI) / (Math.PI / 2);
const CX = 650, CY = 500;
const TURN = 3.35 * TAU, R1 = 330;
const rad = (th: number) => R1 * Math.exp(B * 0.62 * (th - TURN));
const A0 = 0.62; // sudut bukaan
const at = (th: number, k = 1): [number, number] => { const q = rad(th) * k; return [CX + Math.cos(th - TURN + A0) * q, CY + Math.sin(th - TURN + A0) * q * 0.97]; };
const path = (f: (u: number) => [number, number], n: number) => Array.from({length: n + 1}, (_, i) => f(i / n)).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
const SPIRAL = path((u) => at(u * TURN), 260), MIDSP = path((u) => at(u * TURN, 0.8), 260);
const RIBS = Array.from({length: 58}, (_, i) => { const th = TURN - i * 0.24, a = at(th), b = at(th - TAU * 0.98), m = at(th + 0.13, 0.76); return {d: `M${a}Q${m} ${b}`, u: 1 - i / 58}; }).filter((x) => x.u > 0);
// siri kotak emas dari bukaan
const SQ: {x: number; y: number; s: number; k: number}[] = []; { let x = 236, y = 176, w = 1000 * 0.86, h = w / PHI; for (let k = 0; k < 9; k++) { const d = k % 4; const s = Math.min(w, h); if (d === 0) { SQ.push({x, y, s, k}); x += s; w -= s; } else if (d === 1) { SQ.push({x, y, s, k}); y += s; h -= s; } else if (d === 2) { SQ.push({x: x + w - s, y, s, k}); w -= s; } else { SQ.push({x, y: y + h - s, s, k}); h -= s; } } }
const BODY = 'M930 700C1010 720 1060 660 1070 590C1078 540 1110 508 1156 512C1206 518 1226 566 1214 620C1198 706 1120 790 1000 800H300C240 800 200 812 150 836C220 770 330 744 420 724C510 704 566 656 622 624';

export const F450SnailBlueprint: React.FC = () => {
  const t = (useT() + 0.79) % 1, sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  // lukis a→b, padam c→d (dari pangkal)
  const dash = (a: number, b: number) => { const g = sm((t - a) / (b - a)), e = sm((t - 0.86) / 0.12); return {strokeDasharray: `${Math.max(0, g - e).toFixed(4)} 3`, strokeDashoffset: -e, opacity: g - e > 0.001 ? 1 : 0}; };
  const pen = sm((t - 0.12) / 0.36), [px, py] = at(Math.max(0.02, pen) * TURN), show = sm((t - 0.09) / 0.03) * (1 - sm((t - 0.5) / 0.04)), er = 1 - sm((t - 0.86) / 0.1);
  const ang = (Math.atan2(py - CY, px - CX) * 180) / Math.PI, d0 = Math.hypot(px - CX, py - CY), leg = 330, hx = CX + (px - CX) / 2, hy = CY + (py - CY) / 2, hh = Math.sqrt(leg * leg - (d0 / 2) ** 2), nx = Math.sin((ang * Math.PI) / 180), ny = -Math.cos((ang * Math.PI) / 180), sg = ny > 0 ? -1 : 1, jx = hx + nx * hh * sg, jy = hy + ny * hh * sg;
  void jx; void jy;
  return (
    <AbsoluteFill style={{background: '#12509a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.42" cy="0.45" r="0.85"><stop offset="0" stopColor="#2a74c4" /><stop offset="0.6" stopColor="#17549f" /><stop offset="1" stopColor="#0b3270" /></radialGradient>
          <pattern id="g1" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#bfe0ff" strokeOpacity="0.13" strokeWidth="1.2" fill="none" /></pattern><pattern id="g2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" stroke="#cfe8ff" strokeOpacity="0.27" strokeWidth="2" fill="none" /></pattern>
          <radialGradient id="gw"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#9fd6ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <g fill="none" stroke={LN}><rect x={30} y={30} width={W - 60} height={H - 60} strokeWidth={4} opacity={0.85} /><rect x={44} y={44} width={W - 88} height={H - 88} strokeWidth={1.6} opacity={0.6} />{[[30, 540, 1], [1890, 540, -1]].map(([x, y, d]) => <path key={x} d={`M${x} ${y}h${d * 34}`} strokeWidth={4} />)}{[[960, 30, 1], [960, 1050, -1]].map(([x, y, d]) => <path key={y} d={`M${x} ${y}v${d * 34}`} strokeWidth={4} />)}</g>
        {/* kotak emas */}
        <g fill="none" stroke={DIM} strokeWidth={2.4}>{SQ.map((s) => <g key={s.k}><path pathLength={1} d={`M${s.x} ${s.y}h${s.s}v${s.s}h${-s.s}Z`} {...dash(0.02 + s.k * 0.018, 0.12 + s.k * 0.018)} fill="#bfe0ff" fillOpacity={0.035 + 0.03 * Math.max(0, wave(t, 3, -s.k * 0.11))} /></g>)}</g>
        <g stroke={DIM} strokeWidth={2} strokeDasharray="22 8 4 8" opacity={0.75}><path d={`M${CX - 470} ${CY}H${CX + 560}`} strokeDashoffset={-t * 42 * 4} /><path d={`M${CX} 90V${CY + 420}`} strokeDashoffset={-t * 42 * 4} /></g>
        {[0.25, 0.5, 0.75, 1].map((k, i) => <circle key={k} cx={CX} cy={CY} r={R1 * k} fill="none" stroke={DIM} strokeOpacity={0.42} strokeWidth={1.8} strokeDasharray="7 9" transform={`rotate(${(i % 2 ? -1 : 1) * t * 360 / 4 * 0} ${CX} ${CY})`} />)}{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, l = i % 6 === 0 ? 26 : 13; return <path key={i} d={`M${CX + Math.cos(a) * (R1 + 24)} ${CY + Math.sin(a) * (R1 + 24)}L${CX + Math.cos(a) * (R1 + 24 + l)} ${CY + Math.sin(a) * (R1 + 24 + l)}`} stroke={LN} strokeWidth={i % 6 ? 2 : 4} opacity={0.75} />; })}
        {/* badan siput: garis nipis sentiasa ada, garis terang dilukis */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={DIM} strokeOpacity={0.4} strokeWidth={2.4}><path d={SPIRAL} /><path d={BODY} /></g>
          <path d={BODY + 'L930 700Z'} fill="#dff1ff" fillOpacity={0.07 * er * sm((t - 0.5) / 0.1)} stroke="none" />
          {RIBS.map((q, i) => <path key={i} d={q.d} pathLength={1} stroke={LN} strokeOpacity={0.7} strokeWidth={2.3} {...dash(0.2 + (1 - i / RIBS.length) * 0.3, 0.27 + (1 - i / RIBS.length) * 0.3)} />)}
          <path d={MIDSP} pathLength={1} stroke={DIM} strokeWidth={2.6} {...dash(0.4, 0.62)} />
          <path d={SPIRAL} pathLength={1} stroke="#9fd6ff" strokeOpacity={0.28} strokeWidth={17} {...dash(0.12, 0.48)} /><path d={SPIRAL} pathLength={1} stroke="#fff" strokeWidth={6.4} {...dash(0.12, 0.48)} />
          <path d={BODY} pathLength={1} stroke="#9fd6ff" strokeOpacity={0.25} strokeWidth={15} {...dash(0.42, 0.7)} /><path d={BODY} pathLength={1} stroke="#fff" strokeWidth={5.6} {...dash(0.42, 0.7)} />
          {[`M1130 516C1130 460 1110 410 ${1090 + 8 * wave(t, 3)} 372`, `M1176 516C1190 464 1210 420 ${1240 + 8 * wave(t, 3, 0.2)} 392`, 'M1214 600C1240 604 1256 616 1266 634', 'M1206 640C1226 652 1238 668 1242 688'].map((d, i) => <path key={i} d={d} pathLength={1} stroke="#fff" strokeWidth={5} {...dash(0.64 + i * 0.02, 0.72 + i * 0.02)} />)}
          {[[1090 + 8 * wave(t, 3), 360], [1240 + 8 * wave(t, 3, 0.2), 380]].map(([x, y], i) => <g key={i} opacity={sm((t - 0.72) / 0.04) * er}><circle cx={x} cy={y} r={14} stroke="#fff" strokeWidth={5} /><circle cx={x} cy={y} r={4} fill="#fff" stroke="none" /></g>)}
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${330 + i * 26} 796l${10 + (i % 3) * 4} -${22 + (i % 4) * 5}`} pathLength={1} stroke={LN} strokeOpacity={0.6} strokeWidth={2.2} {...dash(0.6 + i * 0.005, 0.65 + i * 0.005)} />)}
        </g>
        {/* garis dimensi tanpa nombor */}
        {[[`M${CX - R1} 876H${CX + R1}`, CX - R1, 876, CX + R1, 876, 0], [`M170 ${CY - R1}V${CY + R1}`, 170, CY - R1, 170, CY + R1, 90]].map(([d, x0, y0, x1, y1, a], i) => <g key={i} stroke={LN} strokeWidth={2.4} fill={LN}><path d={d as string} pathLength={1} fill="none" {...dash(0.5 + i * 0.05, 0.64 + i * 0.05)} />{[[x0, y0, 0], [x1, y1, 180]].map(([x, y, q], k) => <path key={k} transform={`translate(${x} ${y}) rotate(${(a as number) + (q as number)})`} d="M0 0L22 -7V7Z" opacity={sm((t - 0.62 - i * 0.05) / 0.04) * er} />)}</g>)}
        {/* jangka lukis + titik pena */}
        <g opacity={show} stroke={LN} fill="none"><path d={`M${CX} ${CY}L${px} ${py}`} strokeWidth={3} strokeDasharray="12 7" /><path d={`M${CX + Math.cos((ang * Math.PI) / 180) * 60} ${CY + Math.sin((ang * Math.PI) / 180) * 60}A60 60 0 0 0 ${CX + 60} ${CY}`} strokeWidth={2.4} opacity={0.6} /><circle cx={px} cy={py} r={32} fill="url(#gw)" stroke="none" /><g transform={`translate(${px} ${py}) rotate(24)`}><path d="M0 0L-11 -30V-150H11V-30Z" fill="#0f438c" strokeWidth={4} strokeLinejoin="round" /><path d="M-11 -30H11M-11 -128H11M0 -30V-128" strokeWidth={3} /><path d="M0 0L-4 -11H4Z" fill={LN} /></g></g>
        <circle cx={CX} cy={CY} r={9} fill="none" stroke="#fff" strokeWidth={4} /><circle cx={CX} cy={CY} r={2.6} fill="#fff" />
        {/* petak perincian kanan bawah: pilin kecil */}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1440 + i * 170} 930)`} fill="none" stroke={LN} opacity={0.8}><circle r={62} strokeWidth={2.4} strokeDasharray="6 7" /><g transform={`rotate(${(i % 2 ? -1 : 1) * t * 360}) scale(${0.155 - i * 0.012})`}><path d={path((u) => { const p = at(u * TURN); return [p[0] - CX, p[1] - CY]; }, 160)} strokeWidth={20} strokeLinecap="round" /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
