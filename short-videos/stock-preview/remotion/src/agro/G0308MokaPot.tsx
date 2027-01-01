import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0308MokaPot: React.FC = () => {
  const t = useT(), f = hold(t, 0.04, 0.72, 0.84, 0.98), K = '#171313', wy = 780 + f * 110, cy0 = 470 - f * 150;
  return (
    <Svg bg="#e9402c">
      {R(14).map((i) => <path key={i} d={`M660 620L${660 + Math.cos(i * 0.4488 + t * 0.8976) * 1900} ${620 + Math.sin(i * 0.4488 + t * 0.8976) * 1900}L${660 + Math.cos(i * 0.4488 + t * 0.8976 + 0.2244) * 1900} ${620 + Math.sin(i * 0.4488 + t * 0.8976 + 0.2244) * 1900}Z`} fill={i % 2 ? '#f6c23a' : '#f3ead6'} opacity={i % 2 ? 0.75 : 0.9} />)}
      <path d="M1300 0H1920V1080H1100Z" fill="#e9402c" /><path d="M1300 0H1340L1140 1080H1100Z" fill={K} /><path d="M0 980H1920V1080H0Z" fill={K} />
      <path d="M380 940H960V990H380Z" fill={K} />{R(7).map((i) => { const h = 62 + 24 * wave(t, 7, i * 0.21), x = 480 + i * 60; return <g key={i}><path d={`M${x - 30} 946L${x - 12} ${946 - h * 0.7}L${x + wave(t, 5, i * 0.3) * 6} ${946 - h * 1.3}L${x + 14} ${946 - h * 0.6}L${x + 30} 946Z`} fill="#f6c23a" /><path d={`M${x - 16} 946L${x} ${946 - h * 0.7}L${x + 16} 946Z`} fill="#fff6dc" /></g>; })}
      <path d="M440 890L500 640H820L880 890Z" fill="#c9d0d0" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M440 890L500 640H560L530 890Z" fill="#f4f6f4" /><path d="M800 640H820L880 890H790Z" fill="#7d8888" />
      <path d="M560 870L586 664H734L760 870Z" fill="#f3ead6" stroke={K} strokeWidth={7} /><path d={`M${560 + (870 - Math.max(wy, 700)) * 0.126} ${Math.max(wy, 700)}L${660} ${Math.max(wy, 700) + 10 * wave(t, 6)}L${760 - (870 - Math.max(wy, 700)) * 0.126} ${Math.max(wy, 700)}L760 870H560Z`} fill="#3fa9c9" stroke={K} strokeWidth={5} strokeLinejoin="round" />{R(11).map((i) => { const q = fr(t * 5 + i * 0.27), y = 866 - q * (866 - wy); return y > wy + 6 ? <circle key={i} cx={590 + (i * 31) % 140} cy={y} r={5 + (i % 3) * 3} fill="#eaf8fb" /> : null; })}
      <path d="M592 664L606 720H714L728 664Z" fill="#5f2c14" stroke={K} strokeWidth={6} />{R(20).map((i) => <circle key={i} cx={612 + (i * 29) % 98} cy={676 + (i * 13) % 36} r={5} fill="#a8622c" />)}<path d="M642 720H678V862H642Z" fill="#f3ead6" stroke={K} strokeWidth={6} /><path d="M660 862V724" stroke="#3fa9c9" strokeWidth={17} strokeDasharray="22 12" strokeDashoffset={t * 34 * 26} />
      <path d="M484 610H836V650H484Z" fill={K} />
      <path d="M510 610L430 250H890L810 610Z" fill="#c9d0d0" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M430 250L360 224L450 330Z" fill="#c9d0d0" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M510 610L430 250H500L560 610Z" fill="#f4f6f4" /><path d="M560 600L508 276H812L760 600Z" fill="#f3ead6" stroke={K} strokeWidth={7} />
      <path d={`M${560 - (600 - cy0) * 0.16} ${cy0}L${660} ${cy0 + 12 * wave(t, 5)}L${760 + (600 - cy0) * 0.16} ${cy0}L760 600H560Z`} fill="#4a1d0c" stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d={`M${560 - (600 - cy0) * 0.16} ${cy0}L${660} ${cy0 + 12 * wave(t, 5)}L${760 + (600 - cy0) * 0.16} ${cy0}L${752 + (600 - cy0) * 0.16} ${cy0 + 24}L660 ${cy0 + 34}L${568 - (600 - cy0) * 0.16} ${cy0 + 24}Z`} fill="#d98f3c" />
      <path d="M640 606L648 320H672L680 606Z" fill="#9aa5a5" stroke={K} strokeWidth={6} /><path d="M632 320H688L676 296H644Z" fill={K} />{[-1, 1].map((m) => <path key={m} d={`M${660 + m * 20} 318C${660 + m * 62} 318 ${660 + m * 62} 360 ${660 + m * 60} ${cy0}`} stroke="#a85a20" strokeWidth={15} fill="none" strokeDasharray="26 7" strokeDashoffset={-t * 33 * 24} opacity={f > 0.01 && f < 0.995 && t < 0.84 ? 1 : 0} />)}
      <g transform={`rotate(${-7 * hold(t, 0.1, 0.16, 0.7, 0.8) - Math.abs(wave(t, 14)) * 2.5 * hold(t, 0.1, 0.16, 0.7, 0.8)} 890 240)`}><path d="M420 244L560 190H760L900 244Z" fill="#f4f6f4" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M640 190L630 130H690L680 190Z" fill={K} /></g>
      <path d="M880 290L1040 270L1010 560L960 560L972 330L890 350Z" fill={K} /><path d="M1000 300L984 530" stroke="#5f5555" strokeWidth={9} strokeLinecap="round" />
      {R(5).map((i) => { const q = fr(t * 2 + i / 5); return <path key={i} d="M0 0L30 -40L6 -70L40 -120" transform={`translate(${390 - q * 150 - i * 10} ${200 - q * 160}) scale(${0.6 + q})`} stroke={i % 2 ? K : '#fff'} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * hold(t, 0.06, 0.2, 0.76, 0.96)} />; })}
    </Svg>
  );
};
