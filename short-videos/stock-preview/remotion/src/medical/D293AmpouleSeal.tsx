import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Blueprint: talian ampul kaca; jarum mengisi, dua api biru jingga menutup hujung, pemeriksa berputar. Semua garis putih atas kertas biru. */
const C = '#e3f2ff', O = '#ffb066', sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const GAP = 210;
export const D293AmpouleSeal: React.FC = () => {
  const t = useT(), cyc = t * 6, k = Math.floor(cyc + 1e-9), f = cyc - k, adv = sm(0.62, 0.96, f), Y = 850;
  const FX = 585, SX = 1005, IX = 1425; // stesen isi, tutup, periksa (gandaan GAP)
  const amp = (x: number, i: number) => {
    const s = Math.round((x - adv * GAP - FX) / GAP), at = (st: number) => s === Math.round((st - FX) / GAP); // stesen semasa
    const fl = s > 0 ? 1 : s < 0 ? 0 : sm(0.14, 0.5, f), sealed = s > 2 ? 1 : s < 2 ? 0 : sm(0.16, 0.46, f), hot = at(SX) ? Math.sin(sm(0.06, 0.56, f) * Math.PI) : 0, tip = 128 - sealed * 58, sp = at(IX) ? f * 360 : 0;
    return (
      <g key={i} transform={`translate(${x} ${Y})`}>
        <path d={(sealed > 0.5 ? `M0 ${-318 - tip}C-18 ${-318 - tip} -23 ${-312 - tip} -23 ${-300 - tip}` : `M-28 ${-312 - tip}L-23 ${-298 - tip}`) + 'V-290C-23 -280 -17 -274 -17 -258C-17 -232 -46 -226 -46 -190V0Q-46 12 -34 12H34Q46 12 46 0V-190C46 -226 17 -232 17 -258C17 -274 23 -280 23 -290' + (sealed > 0.5 ? `V${-300 - tip}C23 ${-312 - tip} 18 ${-318 - tip} 0 ${-318 - tip}Z` : `V${-298 - tip}L28 ${-312 - tip}`)} fill={C} fillOpacity={0.1} stroke={C} strokeWidth={4.5} strokeLinejoin="round" />
        {fl > 0.01 && <><path d={`M-39 ${4 - fl * 174}Q0 ${(4 - fl * 174) + (at(FX) ? wave(t, 24) * 5 : 0)} 39 ${4 - fl * 174}V0Q39 6 32 6H-32Q-39 6 -39 0Z`} fill="#7cc7ff" opacity={0.4} /><path d={`M-39 ${4 - fl * 174}H39`} stroke={C} strokeWidth={3} /></>}
        <path d="M-32 -184V-26" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" strokeDasharray="90 14 30 200" /><path d="M-22 -262H22M-20 -256H20" stroke={O} strokeWidth={4} />
        {hot > 0.02 && <circle cy={-316 - tip} r={16 + hot * 20} fill={O} opacity={hot * 0.75} />}
        {at(IX) && <g opacity={sm(0.04, 0.12, f) * (1 - sm(0.52, 0.6, f))}><ellipse cy={-96} rx={74} ry={18} fill="none" stroke={O} strokeWidth={4} strokeDasharray="14 9" strokeDashoffset={-sp} /><path d={`M-64 ${-20 - sm(0.1, 0.5, f) * 270}H64`} stroke={O} strokeWidth={5} /></g>}
      </g>
    );
  };
  const items = Array.from({length: 12}, (_, i) => FX + (i - 4) * GAP + adv * GAP);
  const nz = sm(0.02, 0.12, f) * (1 - sm(0.52, 0.6, f)), fire = 0.35 + 0.65 * sm(0.04, 0.14, f) * (1 - sm(0.5, 0.6, f));
  return (
    <AbsoluteFill style={{background: '#114a8f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f66b5" /><stop offset="1" stopColor="#0b3468" /></linearGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" stroke="#9fd0ff" strokeWidth={0.9} fill="none" opacity={0.26} /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" stroke="#b9dcff" strokeWidth={2} fill="none" opacity={0.34} /></pattern><pattern id="h" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 6H13" stroke={C} strokeWidth={1.6} opacity={0.5} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        {/* stesen isi */}
        <g stroke={C} strokeWidth={4.5} fill="#0f3f7d" strokeLinejoin="round"><path d={`M${FX - 74} 40H${FX + 74}V210H${FX - 74}Z`} /><path d={`M${FX - 62} ${100 + 6 * wave(t, 6)}Q${FX} ${88 - 6 * wave(t, 6)} ${FX + 62} ${100 + 6 * wave(t, 6)}V198H${FX - 62}Z`} fill="#7cc7ff" fillOpacity={0.4} /><g transform={`translate(${FX} ${nz * 118})`}><path d="M-26 210H26V272H-26Z" fill="url(#h)" /><path d="M-7 272H7V436H-7Z" /></g></g>
        {nz > 0.5 && f > 0.12 && f < 0.52 && [0, 1, 2].map((i) => {const u = (t * 60 + i / 3) % 1; return <circle key={i} cx={FX} cy={560 + u * 130} r={6} fill="#bfe6ff" />;})}
        {/* stesen api */}
        {[-1, 1].map((s) => <g key={s}><g stroke={C} strokeWidth={4.5} fill="#0f3f7d" strokeLinejoin="round"><path d={`M${SX + s * 178} 380H${SX + s * 118}V${436}H${SX + s * 178}Z`} fill="url(#h)" /><path d={`M${SX + s * 118} 392L${SX + s * 88} 400V416L${SX + s * 118} 424Z`} /><path d={`M${SX + s * 178} 408H${SX + s * 206}V120H${SX + s * 60}V40`} fill="none" /><path d={`M${SX + s * 178} 420H${SX + s * 218}V108H${SX + s * 72}V40`} fill="none" /></g>{[[1, '#7cc7ff', 0.55], [0.66, O, 0.9], [0.36, '#fff3d6', 1]].map(([q, c, o], i) => {const L = 84 * (q as number) * fire * (1 + 0.1 * wave(t, 26, i * 0.2)), w = 17 * (q as number); return <path key={i} d={`M${SX + s * 88} ${408 - w}C${SX + s * (88 - L * 0.5)} ${408 - w * 1.3} ${SX + s * (88 - L * 0.8)} 404 ${SX + s * (88 - L)} ${406 + wave(t, 22, i * 0.3) * 4}C${SX + s * (88 - L * 0.8)} 412 ${SX + s * (88 - L * 0.5)} ${408 + w * 1.3} ${SX + s * 88} ${408 + w}Z`} fill={c as string} opacity={o as number} />;})}</g>)}
        {/* stesen periksa */}
        <g stroke={C} strokeWidth={4.5} fill="none" strokeLinejoin="round"><circle cx={IX} cy={300} r={96} /><circle cx={IX} cy={300} r={74} strokeDasharray="9 8" transform={`rotate(${t * 360} ${IX} 300)`} /><path d={`M${IX} 204V40M${IX - 40} 40H${IX + 40}`} /><path d={`M${IX - 34} 300L${IX - 8} 326L${IX + 38} 274`} stroke={O} strokeWidth={13} strokeLinecap="round" opacity={0.25 + 0.75 * sm(0.4, 0.48, f) * (1 - sm(0.9, 1, f))} /></g>
        {items.map(amp)}
        {/* dulang & rel */}
        <g stroke={C} strokeWidth={4.5} fill="#0f3f7d"><path d={`M-20 ${Y + 12}H1940V${Y + 48}H-20Z`} /><path d={`M-20 ${Y + 48}H1940V${Y + 84}H-20Z`} fill="url(#h)" />{items.map((x, i) => <path key={i} d={`M${x - 62} ${Y + 12}V${Y - 34}H${x - 50}V${Y + 12}M${x + 50} ${Y + 12}V${Y - 34}H${x + 62}V${Y + 12}`} />)}{Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${60 + i * 200} ${Y + 122}) rotate(${(k + adv) * 60})`}><circle r={34} />{[0, 60, 120].map((a) => <path key={a} d="M-34 0H34" transform={`rotate(${a})`} strokeWidth={3} />)}<circle r={9} fill={O} stroke="none" /></g>)}</g>
        {/* garisan ukuran */}
        <g stroke={C} strokeWidth={2.6} fill="none">{[[FX, SX], [SX, IX]].map(([a, b], i) => <g key={i}><path d={`M${a} 1032H${b}M${a} 1018V1046M${b} 1018V1046M${a + 16} 1025L${a} 1032L${a + 16} 1039M${b - 16} 1025L${b} 1032L${b - 16} 1039`} /></g>)}<path d={`M1760 ${Y}V${Y - 428}M1746 ${Y}H1774M1746 ${Y - 428}H1774`} /></g>
        <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={C} strokeWidth={4} opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
