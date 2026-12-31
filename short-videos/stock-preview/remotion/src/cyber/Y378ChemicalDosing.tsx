import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Keratan tangki dos kimia: pengacau berputar, pam dos dipaksa, warna dan paras cecair naik melepasi garis selamat. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const TX = 860, TW = 620, TY = 190, TB = 860;
export const Y378ChemicalDosing: React.FC = () => {
  const t = useT(), f = ss(0.12, 0.5, t) - ss(0.66, 0.94, t), lv = 640 - 330 * f, bad = f > 0.72, mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',')})`, L1 = mix([142, 226, 190], [186, 120, 240]), L2 = mix([54, 168, 136], [104, 48, 178]);
  const S = (y: number, a: number) => Array.from({length: 27}, (_, i) => { const x = TX + (TW * i) / 26; return `${x.toFixed(0)} ${(y + a * Math.sin(i * 0.7 + 6.283 * 3 * t) + a * 0.6 * Math.sin(i * 1.3 - 6.283 * 4 * t)).toFixed(1)}`; }).join('L');
  const rot = t * 6.283 * 6, dose = Math.min(1, Math.max(0, ss(0.1, 0.13, t) - ss(0.5, 0.54, t)));
  const TANK = `M${TX} ${TY}V${TB - 90}Q${TX} ${TB} ${TX + 130} ${TB + 20}L${TX + TW / 2 - 30} ${TB + 60}H${TX + TW / 2 + 30}L${TX + TW - 130} ${TB + 20}Q${TX + TW} ${TB} ${TX + TW} ${TB - 90}V${TY}Z`;
  return (
    <AbsoluteFill style={{background: '#f3f1f8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfaff" /><stop offset="1" stopColor="#dcd6ea" /></linearGradient><linearGradient id="lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={L1} /><stop offset="1" stopColor={L2} /></linearGradient><linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a93a8" /><stop offset="0.3" stopColor="#f3f6fa" /><stop offset="1" stopColor="#7a8398" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.85" stopColor="#5a5480" stopOpacity="0.03" /><stop offset="1" stopColor="#5a5480" stopOpacity="0.25" /></linearGradient><clipPath id="tc"><path d={TANK} /></clipPath><radialGradient id="rd"><stop offset="0" stopColor="#ff3f5a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff3f5a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V940`} stroke="#cfc8e2" strokeWidth={3} opacity={0.5} />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M0 ${i * 160 + 60}H1920`} stroke="#cfc8e2" strokeWidth={3} opacity={0.5} />)}
        <rect y={960} width={W} height={120} fill="#b4abd0" /><path d="M0 962H1920" stroke="#fff" strokeWidth={6} />
        {/* tangki stok kiri di belakang */}
        {[[1610, 420, '#8ee2be', '#36a888'], [1760, 520, '#ffd27a', '#e8a23a']].map(([x, y, a, b], i) => <g key={i}><path d={`M${x} ${y}h120v${940 - +y}h-120Z`} fill="#fff" stroke="#8a93a8" strokeWidth={9} strokeLinejoin="round" /><path d={`M${+x + 10} ${+y + 120 + 5 * wave(t, 2, i * 0.4)}h100v${810 - +y}h-100Z`} fill={a as string} /><path d={`M${+x + 74} ${+y + 124}h36v${806 - +y}h-36Z`} fill={b as string} opacity={0.5} /><rect x={+x - 8} y={+y - 22} width={136} height={30} rx={9} fill="#5a5480" /></g>)}
        {/* botol dos + pam di kiri */}
        <g><path d="M560 520V470H640V520L690 580V920Q690 940 670 940H530Q510 940 510 920V580Z" fill="#fff" stroke="#5a5480" strokeWidth={10} strokeLinejoin="round" /><path d={`M520 ${650 + 130 * f + 4 * wave(t, 3)}H680V918Q680 930 668 930H532Q520 930 520 918Z`} fill="#a86ae8" /><path d={`M520 ${650 + 130 * f + 4 * wave(t, 3)}H680`} stroke="#d9b3ff" strokeWidth={8} /><rect x={550} y={446} width={100} height={32} rx={9} fill="#5a5480" /><g transform="translate(600 800)"><circle r={50} fill="#fff" stroke="#5a5480" strokeWidth={8} /><path d="M-8 -28H8V-8L28 22Q32 30 22 30H-22Q-32 30 -28 22L-8 -8Z" fill="#a86ae8" stroke="#5a5480" strokeWidth={5} strokeLinejoin="round" /></g></g>
        {(() => { const d = `M600 450V130H1010V${TY + 40}`; return <g fill="none" strokeLinejoin="round"><path d={d} stroke="#5a5480" strokeWidth={42} /><path d={d} stroke="#efeaf8" strokeWidth={29} /><path d={d} stroke="#a86ae8" strokeWidth={17} strokeDasharray="44 26" strokeDashoffset={-t * 70 * 16} opacity={0.12 + 0.88 * dose} strokeLinecap="round" /></g>; })()}
        <g transform="translate(790 130)"><circle r={250} fill="url(#rd)" opacity={dose * (0.5 + 0.4 * wave(t, 8))} /><circle r={72} fill="#5a5480" /><circle r={58} fill="#efeaf8" /><g transform={`rotate(${2880 * ss(0.1, 0.54, t)})`}>{[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-9} y={-44} width={18} height={44} rx={8} fill="#8a7bc0" /><circle cy={-40} r={14} fill={dose > 0.4 ? '#ff3f5a' : '#36a888'} /></g>)}<circle r={17} fill="#5a5480" /></g></g>
        {/* tangki utama */}
        <path d={`M${TX + 60} 960L${TX + 90} ${TB}H${TX + 130}L${TX + 120} 960ZM${TX + TW - 60} 960L${TX + TW - 90} ${TB}H${TX + TW - 130}L${TX + TW - 120} 960Z`} fill="#8a93a8" /><path d={TANK} fill="#fff" opacity={0.75} />
        <g clipPath="url(#tc)">
          <path d={`M${S(lv - 9, 7)}L${TX + TW} 940H${TX}Z`} fill={L1} opacity={0.55} /><path d={`M${S(lv, 7)}L${TX + TW} 940H${TX}Z`} fill="url(#lq)" />
          {/* pusaran */}
          {Array.from({length: 7}, (_, i) => { const y = lv + 46 + i * ((TB - lv - 40) / 7), r = 250 - i * 22; return <ellipse key={i} cx={TX + TW / 2} cy={y} rx={r} ry={r * 0.14} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray={`${r * 0.9} ${r * 0.75} ${r * 0.3} ${r * 0.9}`} strokeDashoffset={-t * r * 2.85 * (3 + (i % 2))} opacity={0.4} strokeLinecap="round" />; })}
          {Array.from({length: 34}, (_, i) => { const k = (t * (2 + (i % 3)) + i * 0.618) % 1, y = TB + 20 - k * (TB + 20 - lv), a = rot * 0.5 + i * 2.1; return <circle key={i} cx={TX + TW / 2 + Math.cos(a) * (60 + ((i * 37) % 210))} cy={y} r={(4 + (i % 4) * 4) * Math.min(1, k * 6) * Math.min(1, (1 - k) * 8)} fill="#fff" opacity={0.55} />; })}
          {/* curahan dos */}
          <path d={`M998 ${TY + 30}V${lv + 10}H1022V${TY + 30}Z`} fill="#a86ae8" opacity={dose} />{dose > 0.05 && <ellipse cx={1010} cy={lv + 4} rx={40 + 14 * wave(t, 9)} ry={9} fill="#d9b3ff" opacity={dose} />}
        </g>
        {/* aci + bilah */}
        <rect x={TX + TW / 2 - 11} y={TY - 60} width={22} height={620} fill="url(#st)" />{[690, 520].map((y, j) => <g key={y} transform={`translate(${TX + TW / 2} ${y})`}>{[0, 1, 2].map((k) => { const a = rot + (k * 6.283) / 3 + j, c = Math.cos(a), s = Math.sin(a); return <path key={k} d={`M0 -10L${c * 170} ${s * 20 - 24}L${c * 176} ${s * 20 + 24}L0 12Z`} fill={s > 0 ? '#eef2f7' : '#9aa3b6'} stroke="#5a5480" strokeWidth={5} strokeLinejoin="round" />; })}<ellipse rx={24} ry={17} fill="#5a5480" /></g>)}
        <path d={TANK} fill="url(#gl)" /><path d={TANK} fill="none" stroke="#5a5480" strokeWidth={13} strokeLinejoin="round" /><rect x={TX - 26} y={TY - 24} width={TW + 52} height={40} rx={12} fill="#5a5480" /><rect x={TX + TW / 2 - 64} y={TY - 132} width={128} height={110} rx={16} fill="#8a7bc0" />{[0, 1, 2, 3].map((i) => <rect key={i} x={TX + TW / 2 - 46} y={TY - 112 + i * 21} width={92} height={9} rx={4} fill="#5a5480" />)}
        {/* garis selamat */}
        <path d={`M${TX + 16} 420H${TX + TW - 16}`} stroke={bad ? '#ff3f5a' : '#36a888'} strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-t * 44 * 4} /><path d={`M${TX + TW + 14} 420l34 -22v44Z`} fill={bad ? '#ff3f5a' : '#36a888'} />
        {bad && <g transform={`translate(${TX + TW + 104} 420) scale(${1 + 0.1 * wave(t, 8)})`}><path d="M0 -52L50 36H-50Z" fill="#ff3f5a" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><path d="M0 -20V9M0 21v1" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></g>}
        <path d={`M${TX + TW / 2} ${TB + 60}V${1000}H1960`} fill="none" stroke="#5a5480" strokeWidth={38} strokeLinejoin="round" /><path d={`M${TX + TW / 2} ${TB + 60}V${1000}H1960`} fill="none" stroke={L2} strokeWidth={20} strokeDasharray="40 22" strokeDashoffset={-t * 62 * 10} strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};
