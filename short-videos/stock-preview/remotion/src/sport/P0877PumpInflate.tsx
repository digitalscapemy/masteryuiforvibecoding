import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, C, G, lerp, mod, P2, S, sm} from './kit1720';

/** Kartun getah: pam lantai mengembangkan tayar; tolok naik, tayar membulat, kemudian kempis. */
export const P0877PumpInflate: React.FC = () => {
  const t = useT(), up = t < 0.78 ? t / 0.78 : 0, NS = 7, s = Math.floor(up * NS), f = up * NS - s, inf = t < 0.78 ? (s + sm(0.5, 0.95, f)) / NS : 1 - sm(0.82, 0.98, t), ht = t < 0.78 ? 0.5 + 0.5 * Math.cos(TAU * f) : 1, hy = 210 + 190 * (1 - ht), R = 210 + 50 * inf, TX = 1340, TY = 662, fl = (1 - inf), bounce = 9 * Math.sin(TAU * f * 2) * (t < 0.78 ? 1 : 0) * (f > 0.5 ? 1 - f : 0) * 2;
  const ty: P2[] = arr(36, (i) => { const a = (i / 36) * TAU, sag = fl * 62 * Math.max(0, Math.sin(a)) ** 3, w = fl * 9 * Math.sin(a * 9 + 1); return [TX + Math.cos(a) * (R + w) * (1 + 0.12 * fl * Math.max(0, Math.sin(a)) ** 2), TY + Math.sin(a) * (R + w) - sag + bounce] as P2; }), IK = '#2d1b4e', PU = '#7b3fe4', YE = '#ffd23f';
  const hp: P2[] = [[590, 800], [690, 850], [860, 800], [930, 560 + 10 * ht], [1040, 470], [1150, 560], [TX - 150, TY]];
  return <S bg={YE}>
    <defs><G id="p" s={[[0, '#a678ff'], [0.5, PU], [1, '#4b1fa6']]} v={[0, 0, 1, 0]} /><G id="b" r s={[[0, '#ffe98a'], [1, '#ffc21f']]} v={[0.6, 0.5, 0.7]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(18, (i) => <path key={i} d={`M${TX} ${TY}L${TX + 2000 * Math.cos(i * 0.349 + t * 0.349)} ${TY + 2000 * Math.sin(i * 0.349 + t * 0.349)}L${TX + 2000 * Math.cos(i * 0.349 + 0.17 + t * 0.349)} ${TY + 2000 * Math.sin(i * 0.349 + 0.17 + t * 0.349)}Z`} fill="#fff" opacity={0.2} />)}
    <rect y={920} width={1920} height={170} fill={PU} /><path d="M0 920H1920" stroke={IK} strokeWidth={10} />{arr(12, (i) => <circle key={i} cx={80 + i * 165} cy={1000 + (i % 2) * 34} r={20} fill="#9a66f5" />)}
    {/* hos */}
    <path d={C(hp)} stroke={IK} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={C(hp)} stroke="#ff6f91" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={C(hp)} stroke="#ffd0dc" strokeWidth={22} fill="none" strokeLinecap="round" strokeDasharray="26 300" strokeDashoffset={-326 * up * NS} opacity={0.9} />
    {/* roda */}
    <ellipse cx={TX} cy={924} rx={220 + 30 * fl} ry={16} fill={IK} opacity={0.5} /><path d={C(ty, true)} fill={IK} /><path d={C(ty.map(([x, y]) => [TX + (x - TX) * 0.95, TY + (y - TY - bounce) * 0.95 + bounce] as P2), true)} fill="#4a3d66" /><circle cx={TX} cy={TY + bounce - fl * 8} r={178} fill={IK} /><circle cx={TX} cy={TY + bounce - fl * 8} r={166} fill="#e8e3f5" /><circle cx={TX} cy={TY + bounce - fl * 8} r={144} fill="#ffcf33" stroke={IK} strokeWidth={9} />{arr(12, (i) => <path key={i} d="M0 -30V-140" stroke={IK} strokeWidth={7} transform={`translate(${TX} ${TY + bounce - fl * 8}) rotate(${i * 30})`} />)}<circle cx={TX} cy={TY + bounce - fl * 8} r={32} fill={PU} stroke={IK} strokeWidth={9} />
    <path d={`M${TX - R * 0.78} ${TY - R * 0.48 + bounce}A${R * 0.92} ${R * 0.92} 0 0 1 ${TX - R * 0.2} ${TY - R * 0.9 + bounce}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.3 + 0.6 * inf} /><circle cx={TX - 156} cy={TY + bounce} r={18} fill="#ff6f91" stroke={IK} strokeWidth={8} />
    {/* mata comel pada hab */}
    {[-54, 54].map((d) => <g key={d}><circle cx={TX + d} cy={TY + bounce - fl * 8 - 62} r={30} fill="#fff" stroke={IK} strokeWidth={8} /><circle cx={TX + d + 5} cy={TY + bounce - fl * 8 - 60 + 9 * fl} r={13 + 4 * inf} fill={IK} /></g>)}<path d={`M${TX - 54} ${TY + 62 + bounce}Q${TX} ${TY + lerp(40, 128, inf) + bounce} ${TX + 54} ${TY + 62 + bounce}`} stroke={IK} strokeWidth={11} strokeLinecap="round" fill="none" />
    {/* pam */}
    <path d="M360 920Q360 880 400 880H680Q720 880 720 920Z" fill={IK} /><rect x={486} y={430} width={108} height={456} rx={24} fill="url(#p)" stroke={IK} strokeWidth={10} /><rect x={512} y={460} width={18} height={390} rx={9} fill="#fff" opacity={0.4} /><rect x={474} y={416} width={132} height={42} rx={14} fill="#ff6f91" stroke={IK} strokeWidth={9} /><rect x={529} y={hy} width={22} height={430 - hy + 4} fill="#e8e3f5" stroke={IK} strokeWidth={7} /><rect x={390} y={hy - 34} width={300} height={52} rx={26} fill={YE} stroke={IK} strokeWidth={10} /><rect x={410} y={hy - 24} width={110} height={12} rx={6} fill="#fff" opacity={0.7} />
    <circle cx={540} cy={800} r={82} fill="#fff" stroke={IK} strokeWidth={11} />{arr(9, (i) => { const a = -2.2 + i * 0.55; return <path key={i} d={`M${540 + 62 * Math.sin(a)} ${800 - 62 * Math.cos(a)}L${540 + 48 * Math.sin(a)} ${800 - 48 * Math.cos(a)}`} stroke={i > 6 ? '#ff4d5e' : IK} strokeWidth={7} />; })}<path d="M534 814L540 746L546 814Z" fill="#ff4d5e" transform={`rotate(${lerp(-126, 100, inf) + 4 * wave(t, 20) * (t < 0.78 ? 1 : 0)} 540 800)`} /><circle cx={540} cy={800} r={12} fill={IK} />
    {t > 0.8 && t < 0.99 && arr(5, (i) => { const q = mod(t * 12 + i / 5); return <path key={i} d={`M${TX - 190 - q * 190} ${TY - 30 + i * 16 - q * 60 + q * i * 26}q-26 -16 -52 0`} stroke="#fff" strokeWidth={13 * (1 - q)} strokeLinecap="round" fill="none" />; })}
  </S>;
};
