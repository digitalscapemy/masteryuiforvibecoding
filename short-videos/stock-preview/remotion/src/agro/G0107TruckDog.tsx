import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat retro: anjing menjulur kepala di tingkap trak ladang, telinga dan lidah berkibar. */
export const G0107TruckDog: React.FC = () => {
  const t = useT(), K = '#1f2a33', D = 4800, b = wave(t, 10) * 5 + wave(t, 7) * 3, f = (k: number, p: number) => wave(t, k, p);
  const ly = (sp: number, per: number, n: (Q: number) => React.ReactNode) => { const d = D * sp, Q = d / Math.max(1, Math.round(d / per)); return <g transform={`translate(${-((t * d) % Q)} 0)`}>{Array.from({length: Math.ceil(W / Q) + 2}, (_, m) => <g key={m} transform={`translate(${(m - 0.3) * Q} 0)`}>{n(Q)}</g>)}</g>; };
  return (
    <AbsoluteFill style={{background: '#f7e2b0'}}><Svg>
      <defs>{lg('s', [[0, '#6fc0c0'], [0.6, '#f9e7ba'], [1, '#f7c98a']])}{lg('tr', [[0, '#2f9a98'], [1, '#1f6f75']])}{lg('gl', [[0, '#eaf7f2', 0.9], [1, '#a9d9d6', 0.8]], 1, 1)}</defs><rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={360} r={130} fill="#f2a33a" />
      {ly(0.12, 620, (Q) => <path d={`M0 680Q${Q * 0.3} 500 ${Q * 0.55} 620T${Q} 680V720H0Z`} fill="#d9a65a" />)}<path d="M0 670H1920V900H0Z" fill="#c9963f" />
      {ly(0.25, 900, (Q) => <><path d="M60 690V590L140 540L220 590V690Z" fill="#c2452f" /><path d="M44 596L140 530L236 596" stroke={K} strokeWidth={13} fill="none" /><path d="M250 690V560a26 26 0 0 1 52 0V690Z" fill="#e6ddc4" />{[420, 500, 620].map((x, i) => <g key={x}><path d={`M${x} 690v-50`} stroke="#5a3a1f" strokeWidth={11} /><circle cx={x} cy={610} r={44} fill={i % 2 ? '#5f8f4a' : '#4a7a3f'} /></g>)}<path d={`M${Q - 20} 690h-60`} /></>)}
      <path d="M0 720H1920V860H0Z" fill="#8fae4a" />{ly(0.6, 300, (Q) => <><path d={`M0 820V690`} stroke="#5a3a1f" strokeWidth={17} /><path d={`M0 712H${Q}M0 766H${Q}`} stroke="#8a5f38" strokeWidth={11} /></>)}<path d="M0 840H1920V1080H0Z" fill="#5f6a6f" />{ly(1, 480, () => <path d="M0 1036h240" stroke="#f7e2b0" strokeWidth={17} />)}
      <g transform={`translate(0 ${b})`}><path d="M600 1100V700Q600 660 640 650H820L900 360Q916 300 980 296H1560Q1640 300 1660 380L1700 640H1960V1100Z" fill="url(#tr)" stroke={K} strokeWidth={9} /><path d="M640 700H1940" stroke="#f7e2b0" strokeWidth={22} /><path d="M640 700H1940" stroke={K} strokeWidth={4} transform="translate(0 15)" />
        <path d="M890 636L956 388Q964 360 992 358H1290V636Z" fill={K} /><path d="M910 624L972 392Q978 376 996 376H1274V624Z" fill="#3a4a52" /><path d="M1340 358H1540Q1586 360 1596 400L1636 636H1340Z" fill="url(#gl)" stroke={K} strokeWidth={9} /><path d="M1400 380L1360 620M1450 380L1420 560" stroke="#fff" strokeWidth={17} opacity={0.6} strokeLinecap="round" /><path d="M1150 560a90 90 0 1 0 1 0M1060 560h180" stroke="#16202a" strokeWidth={13} fill="none" opacity={0.6} /><path d="M1316 346V1100M870 650V1100" stroke={K} strokeWidth={7} /><path d="M1200 790h80" stroke="#dfe7e6" strokeWidth={22} strokeLinecap="round" /><path d="M1200 790h80" stroke={K} strokeWidth={4} transform="translate(0 14)" strokeLinecap="round" />
        <path d="M850 560H790V470Q790 450 812 450H850Z" fill="#dfe7e6" stroke={K} strokeWidth={8} />
        <g transform={`translate(${f(3, 0) * 4} ${f(5, 0.2) * 4}) rotate(${f(2, 0) * 2.5 - 4} 1080 560)`} stroke={K} strokeWidth={8} strokeLinejoin="round">
          <path d={sm([1250, 640, 1260, 500, 1180, 420, 1060, 470, 980, 560, 940, 640])} fill="#d9924a" /><path d={sm([1000, 640, 1010, 560, 1060, 500, 1090, 560, 1060, 640])} fill="#fff3dc" strokeWidth={6} />
          <path d={`M1130 380C1200 ${330 + f(6, 0) * 24} 1290 ${320 + f(6, -0.15) * 46} 1370 ${360 + f(6, -0.3) * 64}C1340 ${420 + f(6, -0.25) * 46} 1240 ${450 + f(6, -0.1) * 24} 1150 440Z`} fill="#8a5226" />
          <path d={sm([1170, 440, 1160, 340, 1080, 290, 980, 300, 920, 360, 830, 400, 780, 430, 782, 470, 840, 500, 940, 510, 1040, 530, 1130, 510])} fill="#d9924a" /><path d={sm([900, 370, 830, 402, 782, 430, 784, 470, 840, 500, 930, 506, 960, 450])} fill="#fff3dc" strokeWidth={6} /><path d={sm([770, 420, 800, 400, 836, 410, 826, 440, 790, 448])} fill={K} />
          <path d={`M880 500C920 ${520} 960 ${530 + f(7, 0) * 10} 1010 ${540 + f(7, -0.15) * 26}C1060 ${550 + f(7, -0.3) * 40} 1100 ${580 + f(7, -0.35) * 44} 1080 ${600 + f(7, -0.3) * 36}C1020 ${596 + f(7, -0.2) * 30} 920 570 860 504Z`} fill="#f0697a" strokeWidth={6} /><path d="M792 470Q850 506 950 500" fill="none" />
          <path d={`M1100 320C1160 ${250 + f(6, 0.1) * 26} 1250 ${230 + f(6, -0.05) * 50} 1330 ${260 + f(6, -0.2) * 70}C1300 ${330 + f(6, -0.15) * 50} 1210 ${380 + f(6, 0) * 26} 1120 390Z`} fill="#a5642f" />
          <path d="M960 380q26 -24 54 0" fill="none" strokeWidth={9} strokeLinecap="round" /><path d="M950 340q24 -20 50 -12" fill="none" strokeWidth={6} /><path d="M1010 600L1130 540" stroke="#c2452f" strokeWidth={24} /></g>
        <path d="M880 636H1300V660H870Z" fill="#dfe7e6" stroke={K} strokeWidth={7} /><path d="M980 628q40 -40 90 -2v30h-96zM1100 628q40 -40 90 -2v30h-96z" fill="#fff3dc" stroke={K} strokeWidth={7} /><path d="M1010 630v16M1036 626v18M1130 630v16M1156 626v18" stroke={K} strokeWidth={5} /></g>
      {R(8, 14, (r, i) => { const u = (t * 5 + r()) % 1, y = 180 + r() * 560; return <path key={i} d={`M${1900 - u * 2100} ${y}h${160 + r() * 220}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55 * Math.sin(u * Math.PI)} />; })}
    </Svg></AbsoluteFill>
  );
};
