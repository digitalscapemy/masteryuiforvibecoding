import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: beban jatuh dihentak ke atas spring peredam; daya diserap, plat bawah kekal tenang. */
const L = '#e8f4ff', M = '#9fd0f5', D = '#5fa2d6', RD = '#ff8f73';
const comp = (t: number) => { const u = (t + 0.02) % 1; if (u < 0.2) return 0; const v = u - 0.2; return Math.exp(-v * 5.2) * Math.sin(Math.min(v * 3.1, 0.25) * TAU + Math.max(0, v - 0.0806) * TAU * 3) * (v < 0.0806 ? 1 : 1) * (1 - Math.max(0, (u - 0.86) / 0.14)); };
export const W413ShockSpring: React.FC = () => {
  const t = useT(), c = comp(t), u = (t + 0.02) % 1, top = 420 + 150 * c, bot = 800, CX = 640;
  const fall = u < 0.2 ? (u / 0.2) ** 2 : 1, wy = u < 0.2 ? 90 + (top - 164 - 90) * fall : u > 0.86 ? top - 164 - (top - 254) * (1 - (1 - (u - 0.86) / 0.14) ** 2) : top - 164;
  const N = 7, sp = (front: boolean) => { let d = ''; const h = bot - top - 24; for (let i = 0; i < N * 2; i++) { const isF = i % 2 === 0; if (isF !== front) continue; const y0 = top + 12 + (i / (N * 2)) * h, y1 = top + 12 + ((i + 1) / (N * 2)) * h, s = isF ? -1 : 1; d += `M${CX + s * 128} ${y0}C${CX + s * 128} ${y0 + (y1 - y0) * 0.9} ${CX - s * 128} ${y1 - (y1 - y0) * 0.9} ${CX - s * 128} ${y1}`; } return d; };
  const dim = (x: number, a: number, b: number) => <g stroke={M} strokeWidth={2.4} fill="none"><path d={`M${x} ${a}V${b}`} /><path d={`M${x - 9} ${a + 18}L${x} ${a}L${x + 9} ${a + 18}M${x - 9} ${b - 18}L${x} ${b}L${x + 9} ${b - 18}`} /><path d={`M${x - 24} ${a}H${x + 24}M${x - 24} ${b}H${x + 24}`} /></g>;
  const gx = 1120, gw = 640, tr = Array.from({length: 161}, (_, i) => { const q = i / 160; return [gx + q * gw, 480 - comp(q) * 120]; });
  const act = Math.max(0, c);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b" cx="0.4" cy="0.45" r="0.85"><stop offset="0" stopColor="#1f6cb0" /><stop offset="1" stopColor="#0b3568" /></radialGradient>
        <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#bfe0ff" strokeWidth={1} opacity={0.16} /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#bfe0ff" strokeWidth={2} opacity={0.22} /></pattern>
        <pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 7H14" stroke={L} strokeWidth={2} opacity={0.55} /></pattern><pattern id="h2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 7H14" stroke={M} strokeWidth={2} opacity={0.5} /></pattern></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" /><rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={M} strokeWidth={3} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke={M} strokeWidth={1.5} />
      <path d={`M${CX} 70V1010`} stroke={M} strokeWidth={2} strokeDasharray="40 10 8 10" />
      {/* tapak */}
      <g stroke={L} strokeWidth={5} fill="none"><path d="M330 940H950M330 940V980H950V940" /><rect x={332} y={942} width={616} height={36} fill="url(#h2)" stroke="none" />{[400, 880].map((x) => <g key={x}><rect x={x - 26} y={906} width={52} height={34} /><path d={`M${x} 892V990`} strokeWidth={2} strokeDasharray="12 6" stroke={M} /></g>)}
        <path d={`M440 ${bot}H840V${bot + 34}H440Z`} fill="url(#h)" /><path d={`M500 ${bot + 34}V940M780 ${bot + 34}V940M500 940L570 ${bot + 34}M780 940L710 ${bot + 34}`} /></g>
      {/* spring belakang, silinder, spring depan */}
      <path d={sp(false)} stroke={D} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={sp(false)} stroke="#17558f" strokeWidth={13} fill="none" strokeLinecap="round" />
      <g stroke={L} strokeWidth={4}><path d={`M${CX - 50} 600V${bot}H${CX + 50}V600Z`} fill="#124a86" /><rect x={CX - 48} y={Math.min(bot - 6, 640 + act * 60)} width={96} height={Math.max(4, bot - 640 - act * 60)} fill={RD} opacity={0.35} stroke="none" /><path d={`M${CX - 50} 600h22M${CX + 28} 600h22`} strokeWidth={9} /><rect x={CX - 15} y={top} width={30} height={250} fill="#1c62a4" /><rect x={CX - 44} y={top + 240} width={88} height={26} fill="url(#h)" />{[-28, 28].map((x) => <path key={x} d={`M${CX + x} ${top + 238 - act * 4}v${-26 * act - 4}m-7 12l7 -12l7 12`} stroke={RD} strokeWidth={4} fill="none" opacity={act} />)}</g>
      <path d={sp(true)} stroke={L} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={sp(true)} stroke="#2374b8" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={sp(true)} transform="translate(0 -4)" stroke="#8cc8f2" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* plat atas + beban */}
      <g stroke={L} strokeWidth={5}><rect x={450} y={top - 34} width={380} height={40} fill="url(#h)" /><g transform={`translate(${CX} ${wy})`}><path d="M-120 130L-92 0H92L120 130Z" fill="#17558f" /><path d="M-120 130L-92 0H92L120 130Z" fill="url(#h2)" /><path d="M-36 0C-36 -56 36 -56 36 0" fill="none" strokeWidth={12} /><circle cy={66} r={27} fill="#0f3f73" /><path d="M-13 66H13M0 53V79" strokeWidth={4} /></g></g>
      {u < 0.2 && [-70, 0, 70].map((x) => <path key={x} d={`M${CX + x} ${wy - 60}v${-60 - Math.abs(x) * 0.4}`} stroke={RD} strokeWidth={5} strokeLinecap="round" opacity={fall} />)}
      {[1, -1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${CX + s * (230 + i * 42)} ${top - 60}q${s * 34} 46 0 92`} stroke={RD} strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.max(0, act * 1.3 - i * 0.3)} />))}
      {dim(300, top - 34, bot)}{dim(980, 600, 940)}
      <g stroke={M} strokeWidth={2} fill="none"><path d={`M${CX + 140} 700H1010l40 -80H1100`} /><circle cx={1108} cy={620} r={8} /></g>
      {/* graf redaman */}
      <g><path d={`M${gx} 300V${600}H${gx + gw + 20}`} stroke={M} strokeWidth={4} fill="none" /><path d={`M${gx - 9} 314L${gx} 296L${gx + 9} 314M${gx + gw + 6} 591L${gx + gw + 24} 600L${gx + gw + 6} 609`} stroke={M} strokeWidth={4} fill="none" /><path d={`M${gx} 480H${gx + gw}`} stroke={M} strokeWidth={2} strokeDasharray="14 9" /><path d={'M' + tr.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={L} strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.85} /><g opacity={Math.min(1, Math.sin(Math.PI * t) * 8)}><path d={`M${gx + t * gw} 310V600`} stroke={RD} strokeWidth={2.5} strokeDasharray="10 7" /><circle cx={gx + t * gw} cy={480 - c * 120} r={13} fill={RD} stroke={L} strokeWidth={4} /></g></g>
      <g opacity={0.9 + 0.1 * wave(t, 1)} stroke={D} fill="none" strokeWidth={2.5}>{[0, 1, 2].map((i) => <circle key={i} cx={1440} cy={820} r={64 + i * 26} strokeDasharray={i === 1 ? '16 8' : undefined} />)}<path d="M1300 820H1580M1440 680V960" /><g transform={`translate(1440 820) rotate(${t * 120})`} stroke={L}>{[0, 1, 2].map((i) => <circle key={i} cx={Math.cos(i * TAU / 3) * 90} cy={Math.sin(i * TAU / 3) * 90} r={13} />)}</g></g>
    </svg></AbsoluteFill>
  );
};
