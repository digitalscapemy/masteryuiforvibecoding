import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: manifold pengairan titisan pintar; empat injap solenoid membuka bergilir, aliran putus-putus ke barisan tanaman. */
const LN = '#dff1ff';
const X = [300, 560, 820, 1080];
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const open = (t: number, i: number) => { const u = (((t - i * 0.25) % 1) + 1) % 1; return ss(0, 0.06, u) - ss(0.27, 0.34, u); };
const Sprout: React.FC<{x: number; y: number; g: number; t: number; i: number}> = ({x, y, g, t, i}) => (
  <g transform={`translate(${x} ${y}) scale(${0.9 + g * 0.18}) rotate(${wave(t, 1, i * 0.17) * 3})`} stroke={LN} fill="none" strokeWidth={2.6} strokeLinejoin="round">
    <path d="M0 0V-46" />{[-62, 62, -28, 28].map((a, k) => <g key={a} transform={`translate(0 ${k < 2 ? -22 : -42}) rotate(${a})`}><path d="M0 0C-13 -10 -13 -30 0 -42C13 -30 13 -10 0 0ZM0 0V-34" fill={`rgba(160,240,220,${0.12 + g * 0.5})`} /></g>)}
    <path d="M0 0C-4 12 -14 16 -18 26M0 0C2 14 0 20 2 32M0 0C6 12 14 14 20 24" strokeWidth={1.8} />
  </g>
);
const Dim: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => <g stroke={LN} strokeWidth={1.6} opacity={0.65} fill="none"><path d={`M${x0} ${y - 22}V${y + 10}M${x1} ${y - 22}V${y + 10}M${x0} ${y}H${x1}M${x0} ${y}l14 -5v10zM${x1} ${y}l-14 -5v10z`} /></g>;

export const F367ValveManifold: React.FC = () => {
  const t = useT(), dash = (n: number) => -t * 40 * n;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.4" cy="0.4" r="0.95"><stop offset="0" stopColor="#1f62ad" /><stop offset="1" stopColor="#0c3470" /></radialGradient>
        <pattern id="g1" width={24} height={24} patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#9cc9ff" strokeWidth={0.8} opacity={0.24} /></pattern><pattern id="g2" width={120} height={120} patternUnits="userSpaceOnUse"><path d="M120 0H0V120" fill="none" stroke="#b9dbff" strokeWidth={1.6} opacity={0.3} /></pattern>
        <pattern id="hat" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" stroke={LN} strokeWidth={2} opacity={0.5} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
      <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={LN} strokeWidth={3} opacity={0.7} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={LN} strokeWidth={1.2} opacity={0.5} />
      {/* paip utama */}
      <g stroke={LN} strokeWidth={4} fill="none" strokeLinejoin="round">
        <path d="M48 250H1190V322H48" fill="rgba(140,205,255,0.16)" /><path d="M1190 238H1222V334H1190Z" fill="url(#hat)" />
        {[120, 178].map((x) => <path key={x} d={`M${x} 232H${x + 20}V340H${x}Z`} fill="url(#hat)" />)}
      </g>
      <path d="M48 286H1180" stroke="#8ff6ff" strokeWidth={12} strokeDasharray="26 14" strokeDashoffset={dash(24)} opacity={0.85} />
      {/* meter aliran */}
      <g transform="translate(430 160)"><path d="M0 60V90" stroke={LN} strokeWidth={4} /><circle r={62} fill="#0f3f84" stroke={LN} strokeWidth={4} />{Array.from({length: 13}, (_, i) => <path key={i} d="M0 -56V-44" transform={`rotate(${-120 + i * 20})`} stroke={LN} strokeWidth={i % 3 ? 2 : 4} />)}<path d="M-6 12L0 -46L6 12Z" fill="#ffd166" transform={`rotate(${28 + wave(t, 4) * 14 + wave(t, 7, 0.3) * 5})`} /><circle r={7} fill={LN} /></g>
      {X.map((x, i) => {
        const o = open(t, i), lift = o * 34;
        return (
          <g key={x}>
            {/* cabang */}
            <path d={`M${x - 24} 322V470M${x + 24} 322V470M${x - 24} 584V690M${x + 24} 584V690`} stroke={LN} strokeWidth={4} /><rect x={x - 24} y={322} width={48} height={368} fill="rgba(140,205,255,0.12)" />
            {/* badan injap keratan */}
            <path d={`M${x - 24} 470H${x - 74}V584H${x - 24}M${x + 24} 470H${x + 74}V584H${x + 24}`} fill="url(#hat)" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${x - 74} 527H${x - 24}M${x + 74} 527H${x + 24}`} stroke={LN} strokeWidth={2} opacity={0.6} />
            {/* aliran */}
            <path d={`M${x} 326V470`} stroke="#8ff6ff" strokeWidth={12} strokeDasharray="26 14" strokeDashoffset={dash(14)} opacity={0.25 + 0.65 * o} />
            <path d={`M${x} 470V690`} stroke="#8ff6ff" strokeWidth={12} strokeDasharray="26 14" strokeDashoffset={dash(14)} opacity={0.9 * o} />
            {/* plunger bergerak ke tepi: solenoid di kanan */}
            <g transform={`translate(${lift * 1.5} 0)`}><path d={`M${x - 24} 512H${x + 10}V542H${x - 24}Z`} fill={o > 0.5 ? '#7dffc8' : '#ffb35c'} stroke={LN} strokeWidth={3} /><path d={`M${x + 10} 520H${x + 78}V534H${x + 10}Z`} fill="#dff1ff" /></g>
            <rect x={x + 74} y={490} width={74} height={74} fill="#0f3f84" stroke={LN} strokeWidth={4} />{Array.from({length: 6}, (_, k) => <path key={k} d={`M${x + 82 + k * 11} 498l6 58`} stroke={o > 0.4 ? '#ffd166' : LN} strokeWidth={3} opacity={0.5 + 0.5 * o} />)}
            {[0, 1].map((k) => <path key={k} d={`M${x + 111 - (14 + k * 14)} ${474 - k * 12}Q${x + 111} ${462 - k * 20} ${x + 111 + 14 + k * 14} ${474 - k * 12}`} stroke="#ffd166" strokeWidth={4} fill="none" opacity={o * (0.5 + 0.5 * wave(t, 12, -k * 0.25))} strokeLinecap="round" />)}
            {/* lateral */}
            <path d={`M${x - 104} 690H${x + 104}V726H${x - 104}Z`} fill="rgba(140,205,255,0.16)" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${x} 708H${x + 96}`} stroke="#8ff6ff" strokeWidth={8} strokeDasharray="18 10" strokeDashoffset={-t * 28 * 12} opacity={o * 0.9} /><path d={`M${x} 708H${x - 96}`} stroke="#8ff6ff" strokeWidth={8} strokeDasharray="18 10" strokeDashoffset={-t * 28 * 12} opacity={o * 0.9} />
            {[-72, 0, 72].map((d, k) => <g key={d}><path d={`M${x + d - 9} 726L${x + d - 4} 744H${x + d + 4}L${x + d + 9} 726Z`} fill="#0f3f84" stroke={LN} strokeWidth={3} />{[0, 1].map((m) => { const u = (t * 12 + m / 2 + k * 0.27) % 1; return <path key={m} d="M0 -13C7 -2 9 3 9 8A9 9 0 0 1 -9 8C-9 3 -7 -2 0 -13Z" transform={`translate(${x + d} ${750 + u * u * 104}) scale(${Math.min(1, u * 5) * o})`} fill="#8ff6ff" />; })}<Sprout x={x + d} y={912} g={o} t={t} i={i * 3 + k} /></g>)}
          </g>
        );
      })}
      <path d="M150 912H1230" stroke={LN} strokeWidth={4} />{Array.from({length: 45}, (_, i) => <path key={i} d={`M${160 + i * 24} 916l-12 16`} stroke={LN} strokeWidth={2} opacity={0.55} />)}
      <Dim x0={300} x1={560} y={1000} /><Dim x0={560} x1={820} y={1000} /><Dim x0={820} x1={1080} y={1000} />
      {/* pengawal di kanan: denyut talian isyarat */}
      <g transform="translate(1290 440)"><path d={`M-60 172V230`} stroke="none" /><rect width={170} height={128} rx={10} fill="#0f3f84" stroke={LN} strokeWidth={4} /><rect x={18} y={18} width={134} height={56} fill="rgba(140,205,255,0.16)" stroke={LN} strokeWidth={2} /><path d={`M24 46${Array.from({length: 31}, (_, i) => `L${24 + i * 4} ${46 - Math.sin(i * 0.7 - t * TAU * 6) * 16 * Math.sin((i / 30) * Math.PI)}`).join('')}`} fill="none" stroke="#7dffc8" strokeWidth={3} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={34 + i * 34} cy={100} r={9} fill={open(t, i) > 0.4 ? '#7dffc8' : '#0c3470'} stroke={LN} strokeWidth={3} />)}</g>
      {X.map((x, i) => <path key={x} d={`M${x + 111} 564V${604 + i * 12}H${1330 + i * 26}V568`} stroke={open(t, i) > 0.4 ? '#ffd166' : LN} strokeWidth={2.4} fill="none" strokeDasharray="8 7" strokeDashoffset={t * 15 * 20} opacity={0.85} />)}
      {/* bulatan butiran */}
      <g stroke={LN} fill="none" opacity={0.55}><circle cx={1640} cy={220} r={92} strokeWidth={2.5} /><circle cx={1640} cy={220} r={60} strokeWidth={2} strokeDasharray="14 8" transform={`rotate(${t * 180} 1640 220)`} /><path d="M1530 220H1750M1640 110V330" strokeWidth={1.6} strokeDasharray="26 6 6 6" /></g>
    </svg>
  );
};
