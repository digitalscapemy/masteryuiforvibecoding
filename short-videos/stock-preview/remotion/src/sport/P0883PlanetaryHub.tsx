import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, G, gear, L, P2, rnd, S} from './kit1720';

/** Steampunk loyang: hab gear dalaman; matahari 24, planet 18, gelang 60, pembawa berputar tepat. */
const M = 11.5, ZS = 24, ZP = 18, ZR = 60, RS = (ZS * M) / 2, RP = (ZP * M) / 2, RR = (ZR * M) / 2, CX = 1130, CY = 540;
const ringIn = L(arr(ZR * 4, (i) => { const k = i % 4, a = ((Math.floor(i / 4) + [0.18, 0.34, 0.66, 0.82][k]) / ZR) * TAU, q = k === 1 || k === 2 ? RR + M * 0.95 : RR - M * 0.85; return [q * Math.cos(a), q * Math.sin(a)] as P2; }), true);
export const P0883PlanetaryHub: React.FC = () => {
  const t = useT(), car = t * 360, sun = car * (1 + ZR / ZS), pl = car * (1 - ZR / ZP);
  return <S bg="#17261f">
    <defs><G id="bg" r s={[[0, '#2f4a3c'], [1, '#0e1813']]} v={[0.58, 0.5, 0.75]} /><G id="br" s={[[0, '#ffe7a6'], [0.35, '#d6a13c'], [0.7, '#8d5f1b'], [1, '#e3b558']]} v={[0, 0, 1, 1]} /><G id="cu" s={[[0, '#ffc79b'], [0.5, '#b96a35'], [1, '#6a3413']]} v={[0, 0, 1, 1]} /><G id="st" s={[[0, '#eef1ee'], [0.5, '#94a19a'], [1, '#4d5a53']]} v={[0, 0, 1, 1]} /><G id="s2" r s={[[0.5, "#7c8982"], [0.8, "#dfe5e1"], [1, "#94a19a"]]} /><G id="b2" r s={[[0.3, "#8d5f1b"], [0.75, "#d6a13c"], [1, "#ffe7a6"]]} /><pattern id="e" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 4.5H9" stroke="#3b2708" strokeWidth={1.6} opacity={0.4} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#bg)" />{rnd(3, 9, (r, i) => <g key={i} transform={`translate(${r() * 620} ${r() * 1080}) rotate(${(i % 2 ? 1 : -1) * t * 360})`} opacity={0.13}><path d={gear(14 + (i % 4) * 4, 90 + i * 12, 72 + i * 12)} fill="none" stroke="#d6a13c" strokeWidth={5} /><circle r={34} fill="none" stroke="#d6a13c" strokeWidth={5} /></g>)}
    <g transform={`translate(${CX} ${CY})`}><circle r={480} fill="#000" opacity={0.4} cx={20} cy={26} />
      {arr(18, (i) => <path key={i} d={`M${440 * Math.cos(i * 0.349)} ${440 * Math.sin(i * 0.349)}L${1300 * Math.cos(i * 0.349 + (i % 2 ? 0.2 : -0.2))} ${1300 * Math.sin(i * 0.349 + (i % 2 ? 0.2 : -0.2))}`} stroke="url(#st)" strokeWidth={9} />)}
      <circle r={470} fill="url(#br)" /><circle r={470} fill="url(#e)" /><circle r={462} fill="none" stroke="#3b2708" strokeWidth={4} /><circle r={402} fill="none" stroke="#3b2708" strokeWidth={4} />{arr(18, (i) => <g key={i} transform={`rotate(${i * 20})`}><circle cy={-434} r={15} fill="#3b2708" /><circle cy={-436} r={9} fill="url(#st)" /></g>)}
      {/* gelang tetap */}
      <circle r={392} fill="url(#cu)" /><path d={ringIn} fill="#14100a" stroke="#ffd9b5" strokeWidth={2} /><circle r={392} fill="none" stroke="#3b1a06" strokeWidth={4} />{arr(12, (i) => <circle key={i} cx={374 * Math.cos(i * 0.5236)} cy={374 * Math.sin(i * 0.5236)} r={7} fill="#3b1a06" />)}
      {/* pembawa */}
      <g transform={`rotate(${car})`}><path d={L(arr(3, (i) => [(RS + RP) * Math.cos((i / 3) * TAU), (RS + RP) * Math.sin((i / 3) * TAU)] as P2), true)} fill="#55431d" stroke="url(#br)" strokeWidth={84} strokeLinejoin="round" /><path d={L(arr(3, (i) => [(RS + RP) * Math.cos((i / 3) * TAU), (RS + RP) * Math.sin((i / 3) * TAU)] as P2), true)} fill="none" stroke="#3b2708" strokeWidth={4} strokeLinejoin="round" /></g>
      <g transform={`rotate(${sun + 180 / ZS})`}><path d={gear(ZS, RS + M * 0.8, RS - M, 0.44)} fill="url(#s2)" stroke="#1d2420" strokeWidth={3} /><circle r={RS - 34} fill="#26332c" stroke="#eef1ee" strokeWidth={4} />{arr(6, (i) => <path key={i} d="M-9 -24H9L13 -96H-13Z" fill="#cfd6d1" transform={`rotate(${i * 60})`} />)}</g>
      {[0, 1, 2].map((i) => { const a = (i / 3) * 360 + car, b = (a * Math.PI) / 180; return <g key={i} transform={`translate(${(RS + RP) * Math.cos(b)} ${(RS + RP) * Math.sin(b)}) rotate(${pl + (i / 3) * 360 * (1 + ZS / ZP) + 180 * (1 + ZS / ZP)})`}><path d={gear(ZP, RP + M * 0.8, RP - M, 0.44)} fill="url(#b2)" stroke="#3b2708" strokeWidth={3} /><circle r={RP - 26} fill="url(#e)" /><circle r={RP - 30} fill="none" stroke="#3b2708" strokeWidth={3} />{arr(6, (k) => <circle key={k} cx={50 * Math.cos(k * 1.0472)} cy={50 * Math.sin(k * 1.0472)} r={13} fill="#3b2708" />)}<circle r={25} fill="#b96a35" stroke="#3b1a06" strokeWidth={3} /><path d="M0 0V-15M0 0L13 7.5M0 0L-13 7.5" stroke="#3b1a06" strokeWidth={6} /></g>; })}
      <circle r={42} fill="url(#br)" stroke="#3b2708" strokeWidth={4} /><path d="M-20 0L-10 -18H10L20 0L10 18H-10Z" fill="#26332c" />
      <path d="M-400 -180A438 438 0 0 1 -60 -434" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.28 + 0.14 * wave(t, 1)} />
    </g>
  </S>;
};
