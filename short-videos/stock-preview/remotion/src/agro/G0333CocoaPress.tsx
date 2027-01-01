import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0333CocoaPress: React.FC = () => {
  const t = useT(), k = hold(t, 0.06, 0.42, 0.62, 0.86), pr = hold(t, 0.16, 0.26, 0.6, 0.66), D = '#0f3b40', T = '#1f6f72', L = '#8fd0c6', C = '#5f3018', G = '#ffcf5c', my = 300 + k * 130, lv = hold(t, 0.2, 0.62, 0.86, 1);
  return (
    <Svg bg="#cfeae2">
      <circle cx={1290} cy={500} r={430} fill="#e6f6f0" /><path d="M0 930H1920V1080H0Z" fill={T} /><path d="M0 930H1920V946H0Z" fill={D} />
      {R(6).map((i) => <g key={i} transform={`translate(${90 + i * 150} ${300 + (i % 2) * 110}) rotate(${(i % 2 ? -1 : 1) * t * 360 / 6 * 1})`} opacity={0.22}>{R(6).map((j) => <rect key={j} x={-13} y={-62} width={26} height={30} rx={5} transform={`rotate(${j * 60})`} fill={T} />)}<circle r={46} fill={T} /><circle r={20} fill="#cfeae2" /></g>)}
      <path d="M960 110H1620V190H960Z" fill={D} /><path d="M980 190H1040V900H980ZM1540 190H1600V900H1540Z" fill={T} /><path d="M980 190H1000V900H980ZM1540 190H1560V900H1540Z" fill={L} opacity={0.5} /><path d="M940 890H1640V932H940Z" fill={D} />
      <path d="M1210 190H1370V250H1210Z" fill={T} /><path d={`M1250 240H1330V${my}H1250Z`} fill="#e9f4f1" /><path d={`M1250 240H1274V${my}H1250Z`} fill="#fff" /><path d={`M1306 240H1330V${my}H1306Z`} fill={L} />
      <path d={`M1130 ${my}H1450V${my + 66}H1130Z`} fill={D} /><path d={`M1130 ${my}H1450V${my + 16}H1130Z`} fill={T} />
      <path d="M1100 430H1140V700H1100ZM1440 430H1480V700H1440Z" fill={T} /><path d={`M1140 ${Math.max(my + 66, 470)}H1440V690H1140Z`} fill={C} /><path d={`M1140 ${Math.max(my + 66, 470)}H1440V${Math.max(my + 66, 470) + 22}H1140Z`} fill="#8a4c28" />{R(36).map((i) => { const top = Math.max(my + 76, 480), y = top + 14 + ((i * 47) % 100) / 100 * (680 - top - 20); return <circle key={i} cx={1156 + (i * 83) % 270} cy={y} r={7 + (i % 3) * 3} fill={i % 2 ? '#7a4020' : '#3f1c0c'} />; })}
      <path d="M1090 690H1490V724H1090Z" fill={D} />{R(11).map((i) => <rect key={i} x={1136 + i * 29} y={690} width={10} height={34} fill={G} opacity={0.3 + pr * 0.7} />)}
      {R(11).map((i) => pr > 0.01 ? <g key={i}><path d={`M${1136 + i * 29} 724h10L${1144 + i * 29 + (5 - i) * 9} ${724 + 76 * pr}h-6Z`} fill={G} /></g> : null)}{R(14).map((i) => { const q = fr(t * 7 + i / 14); return <ellipse key={i} cx={lerp(1142 + (i * 5 % 11) * 29, 1290 + ((i * 5 % 11) - 5) * 19, q)} cy={728 + q * 76} rx={4.5} ry={9} fill="#fff1b8" opacity={pr * Math.sin(q * Math.PI)} />; })}
      <path d="M1120 796H1460L1400 858H1180Z" fill={T} /><path d="M1134 796H1446L1438 806H1142Z" fill={G} opacity={0.2 + pr * 0.8} /><path d="M1180 836H1100C1070 836 1060 850 1060 870V880H1092V870H1190Z" fill={T} />
      <path d={`M1068 878H1084V${918 - lv * 0}H1068Z`} fill={G} opacity={Math.max(pr, lv > 0.05 && lv < 0.9 && t < 0.7 ? 0.8 : 0)} transform="translate(0 0)" />
      <g transform="translate(0 86)"><path d="M1000 850H1150L1136 990H1014Z" fill="#fff" opacity={0.85} /><path d={`M${1014 - lv * 11} ${984 - lv * 108}H${1136 + lv * 11}L1136 984H1014Z`} fill={G} /><path d={`M${1014 - lv * 11} ${984 - lv * 108}H${1136 + lv * 11}v10H${1014 - lv * 10}Z`} fill="#fff1b8" /><path d="M1000 850L1014 990H1136L1150 850" fill="none" stroke={D} strokeWidth={9} strokeLinejoin="round" /></g>
      {(() => { const q = hold(t, 0.86, 0.94, 2, 3) * 1, sl = fr(t + 0.1) ; void q; return [0, 1, 2].map((i) => { const u = (i + ss(0.78, 0.98, t)) / 3, x = 1470 + u * 480; return <g key={i} transform={`translate(${x} ${870 + Math.min(1, u * 3) * 14})`} opacity={sl >= 0 ? Math.min(1, u * 4, (1 - u) * 5) : 1}><path d="M-82 -16C-82 -40 82 -40 82 -16V22C82 46 -82 46 -82 22Z" fill="#3f1c0c" /><ellipse cy={-16} rx={82} ry={24} fill="#8a4c28" /><ellipse cy={-16} rx={56} ry={15} fill="none" stroke={C} strokeWidth={6} /><path d="M-60 -22A62 17 0 0 1 -10 -33" stroke="#c98a5c" strokeWidth={5} strokeLinecap="round" fill="none" /></g>; }); })()}
      <path d="M1480 926H1920V950H1480Z" fill={D} />{R(5).map((i) => <circle key={i} cx={1520 + i * 92} cy={938} r={17} fill={L} stroke={D} strokeWidth={7} />)}
      <g transform="translate(1290 150)"><circle r={66} fill="#fff" stroke={D} strokeWidth={11} />{R(9).map((i) => <path key={i} d="M0 -50V-39" transform={`rotate(${-120 + i * 30})`} stroke={i > 6 ? '#e0573e' : T} strokeWidth={6} />)}<path d="M-6 8L0 -40L6 8Z" transform={`rotate(${-118 + k * 205 + wave(t, 20) * 2 * pr})`} fill="#e0573e" /><circle r={9} fill={D} /></g>
      {[[1040, 150], [1540, 150]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r={17} fill={i ? (pr > 0.5 ? '#ffcf5c' : L) : (pr > 0.5 ? L : '#58c98a')} /></g>)}
    </Svg>
  );
};
