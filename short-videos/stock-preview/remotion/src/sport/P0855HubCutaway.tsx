import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, G, L, mod, P2, rnd, S} from './kit1720';

/** Hab belakang dibelah: bebola bergolek dalam lumbung, pawl berdetik pada gelang gigi. */
const CX = 1180, CY = 540;
export const P0855HubCutaway: React.FC = () => {
  const t = useT(), NB = 12, ro = t * 360, NT = 36, rel = t * 360 * 2, saw = arr(NT * 2, (i) => { const a = (Math.floor(i / 2) / NT) * TAU, r = i % 2 ? 214 : 238; return [r * Math.cos(a), r * Math.sin(a)] as P2; });
  return <S bg="#0f3a3d">
    <defs><G id="bg" r s={[[0, '#1f6a6b'], [1, '#0a2a2e']]} v={[0.62, 0.5, 0.75]} /><G id="cu" s={[[0, '#f9c89a'], [0.4, '#c8743a'], [1, '#6d3313']]} v={[0, 0, 1, 1]} /><G id="cu2" s={[[0, '#e9a873'], [1, '#8a4620']]} /><G id="te" s={[[0, '#8fe3d4'], [0.5, '#2f9a8f'], [1, '#12514f']]} v={[0, 0, 1, 1]} /><G id="st" s={[[0, '#ffffff'], [0.5, '#a9b7bd'], [1, '#4c5b63']]} v={[0, 0, 1, 1]} /><G id="b" r s={[[0, '#ffffff'], [0.3, '#d4dde1'], [0.8, '#7b8a92'], [1, '#3b484f']]} v={[0.35, 0.32, 0.75]} /><pattern id="h" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 9H18" stroke="#6d3313" strokeWidth={4} opacity={0.6} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#bg)" />{rnd(4, 22, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={60 + r() * 140} fill="none" stroke="#8fe3d4" strokeWidth={2} opacity={0.07} />)}
    <g transform={`translate(${CX} ${CY})`}>
      <circle r={450} fill="#041b1d" opacity={0.5} cx={22} cy={28} />
      {/* bebibir hab + jejari */}
      <g transform={`rotate(${ro})`}>{arr(18, (i) => <g key={i} transform={`rotate(${i * 20})`}><path d={`M${(i % 2 ? 1 : -1) * 16} -400L${(i % 2 ? 1 : -1) * 240} -1100`} stroke="url(#st)" strokeWidth={11} /></g>)}<circle r={440} fill="url(#cu)" />{arr(18, (i) => <g key={i} transform={`rotate(${i * 20})`}><circle cy={-400} r={17} fill="#3c1a08" /><circle cy={-403} r={10} fill="url(#st)" /></g>)}<circle r={352} fill="url(#cu2)" /><circle r={352} fill="url(#h)" /><circle r={352} fill="none" stroke="#ffd9b5" strokeWidth={5} opacity={0.6} /><circle r={330} fill="none" stroke="#6d3313" strokeWidth={5} />
        {arr(7, (i) => <path key={i} d="M-26 -338H26L18 -306H-18Z" fill="#6d3313" transform={`rotate(${i * 51.43})`} opacity={0.7} />)}</g>
      {/* gelang gigi gergaji (berputar dengan hab) */}
      <circle r={284} fill="#0b2b2d" /><g transform={`rotate(${ro})`}><path d={`M276 0A276 276 0 1 1 -276 0A276 276 0 1 1 276 0Z${L(saw, true)}`} fillRule="evenodd" fill="url(#te)" stroke="#d3fff6" strokeWidth={2.5} /></g>
      {/* badan freehub dengan empat pawl */}
      <g transform={`rotate(${ro - rel})`}><circle r={196} fill="url(#te)" stroke="#0b2b2d" strokeWidth={5} /><circle r={196} fill="none" stroke="#d3fff6" strokeWidth={2} opacity={0.5} />{arr(4, (i) => { const ck = mod((rel / 360) * NT + i * 0.25), lift = ck < 0.85 ? 13 * (1 - ck / 0.85) : 13 * ((ck - 0.85) / 0.15); return <g key={i} transform={`rotate(${i * 90})`}><path d="M-44 -166L40 -166L30 -206L-44 -196Z" fill="#0b2b2d" /><g transform={`translate(-34 -178) rotate(${-lift + 3})`}><path d="M-9 -11H30L66 -36L70 -24L40 12H-9A11 11 0 0 1 -9 -11Z" fill="url(#cu)" stroke="#4a210a" strokeWidth={3} /><circle r={7} fill="#4a210a" /></g><path d={`M-10 -164q8 -10 16 0t16 0`} stroke="#fff" strokeWidth={4} fill="none" /></g>; })}</g>
      {/* galas bebola */}
      <circle r={156} fill="url(#st)" /><circle r={132} fill="#0b2b2d" /><g transform={`rotate(${t * 360})`}>{arr(NB, (i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M${103 * Math.cos(0.26)} ${103 * Math.sin(0.26)}A103 103 0 0 1 ${103 * Math.cos(0.3)} ${103 * Math.sin(0.3)}`} stroke="#c8743a" strokeWidth={26} /></g>)}</g>{arr(NB, (i) => { const a = (i / NB) * TAU + t * TAU, x = 103 * Math.cos(a), y = 103 * Math.sin(a); return <g key={i}><circle cx={x} cy={y} r={25} fill="url(#b)" /><g transform={`translate(${x} ${y}) rotate(${-t * 360 * 4})`}><path d="M-16 0A16 16 0 0 1 0 -16" stroke="#4c5b63" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g></g>; })}
      <circle r={76} fill="url(#st)" /><circle r={56} fill="#12514f" /><circle r={44} fill="url(#st)" /><path d="M-20 0L-10 -18H10L20 0L10 18H-10Z" fill="#12383a" />
    </g>
    {/* garis penunjuk tanpa teks */}
    {[[330, 250, 980, 400], [270, 540, 1068, 540], [330, 830, 975, 690]].map(([x, y, u, v], i) => <g key={i} opacity={0.9}><path d={`M${x + 74} ${y}H${x + 260}L${u} ${v}`} stroke="#f9c89a" strokeWidth={4} fill="none" strokeDasharray="14 10" strokeDashoffset={-t * 24 * 12} /><circle cx={u} cy={v} r={10} fill="#f9c89a" /><circle cx={x} cy={y} r={74} fill="#0a2a2e" stroke="#f9c89a" strokeWidth={5} />{i === 0 && <g transform={`translate(${x} ${y}) rotate(${6 * wave(t, 8)})`}><path d="M-40 -12H10L42 -36L46 -22L18 14H-40A13 13 0 0 1 -40 -12Z" fill="url(#cu)" /></g>}{i === 1 && <circle cx={x} cy={y} r={38} fill="url(#b)" />}{i === 2 && <g transform={`translate(${x} ${y}) rotate(${t * 360})`}><path d={L(arr(28, (k) => { const a = (Math.floor(k / 2) / 14) * TAU, r = k % 2 ? 34 : 50; return [r * Math.cos(a), r * Math.sin(a)] as P2; }), true)} fill="url(#te)" /><circle r={18} fill="#0a2a2e" /></g>}</g>)}
  </S>;
};
