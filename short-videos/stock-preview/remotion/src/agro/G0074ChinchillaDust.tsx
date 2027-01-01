import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Partikel lembut: chinchilla berguling dalam mangkuk debu, debu halus berpusar naik. */
const DS = R(5, 420, (r) => [r(), r(), r(), r()]);
const FU = R(6, 620, (r) => { const a = r() * TAU, q = Math.sqrt(r()); return [Math.cos(a) * q, Math.sin(a) * q, r(), r()]; });
export const G0074ChinchillaDust: React.FC = () => {
  const t = useT(), u = (t * 2) % 1, ro = ease((u - 0.1) / 0.55) * 360, mv = Math.sin(ro * Math.PI / 180) * 70, sh = u > 0.68 && u < 0.92 ? Math.sin(u * 200) * 6 * Math.sin(((u - 0.68) / 0.24) * Math.PI) : 0, act = Math.exp(-(((u - 0.42) / 0.24) ** 2)) + 0.25;
  return (
    <AbsoluteFill style={{background: '#8fa3b5'}}>
      <Svg><defs>{rg('b', [[0, '#c9d6df'], [0.6, '#8fa5b8'], [1, '#56697f']], 0.5, 0.35, 0.8)}{rg('f', [[0, '#b9c1cc'], [0.6, '#8b95a5'], [1, '#5f6a7c']], 0.45, 0.32, 0.75)}{lg('bw', [[0, '#f3ddb9'], [0.5, '#d9a56b'], [1, '#8f5f35']])}{rg('sa', [[0, '#fff3dc'], [1, '#d9c3a0']])}</defs><rect width={W} height={H} fill="url(#b)" />
        {Array.from({length: 11}, (_, i) => <g key={i}><path d={`M${i * 180} 0V800`} stroke="#4f6075" strokeWidth={4} opacity={0.4} /><path d={`M${i * 180 + 90} 100q${8} 300 0 600`} stroke="#4f6075" strokeWidth={3} opacity={0.2} fill="none" /></g>)}<path d="M0 800H1920V1080H0Z" fill="#c9a073" /><path d="M0 800H1920V818H0Z" fill="#8f6a45" />{R(3, 70, (r, i) => <path key={i} d={`M${r() * W} ${830 + r() * 240}l${30 + r() * 60} ${r() * 20 - 10}`} stroke={i % 2 ? '#e9c794' : '#a57a4f'} strokeWidth={7} strokeLinecap="round" />)}
        <ellipse cx={960} cy={1000} rx={470} ry={48} fill="#5f452a" opacity={0.45} /><ellipse cx={960} cy={690} rx={470} ry={110} fill="#a5713f" /><ellipse cx={960} cy={700} rx={440} ry={92} fill="url(#sa)" />
        <g transform={`translate(${960 + mv + sh} ${600 - Math.sin(ro * Math.PI / 360) * 50}) rotate(${ro})`}>
          <path d={tube([-150, 40, -250, 20, -310, -50, -290, -120], [40, 40, 34, 14])} fill="url(#f)" /><path d={hairs([-170, 76, -250, 60, -346, -50, -310, -130, -270, -110, -230, -20], 90, 34, 4, 0, false)} stroke="#aab3c0" strokeWidth={4} fill="none" />
          <ellipse rx={200} ry={164} fill="url(#f)" /><path d={FU.map(([a, b, q, z]) => { const an = Math.atan2(b, a); return `M${(a * 190).toFixed(0)} ${(b * 155).toFixed(0)}q${(Math.cos(an) * 12 - 6).toFixed(0)} ${(Math.sin(an) * 12).toFixed(0)} ${(Math.cos(an + q - 0.5) * (18 + z * 24)).toFixed(0)} ${(Math.sin(an + q - 0.5) * (18 + z * 24)).toFixed(0)}`; }).join('')} stroke="#c3cbd6" strokeWidth={2.6} opacity={0.7} fill="none" /><path d={sm([-60, 90, 60, 60, 150, 80, 110, 150, 0, 170, -80, 150])} fill="#eef1f4" opacity={0.85} />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${120 + s * 52} -130) rotate(${s * 18 + 8})`}><ellipse rx={48} ry={62} fill="#7f8999" /><ellipse cy={6} rx={34} ry={46} fill="#e9b5b0" /></g>)}
          <ellipse cx={130} cy={-44} rx={106} ry={92} fill="url(#f)" /><path d={hairs([30, -60, 70, -120, 130, -138, 200, -110, 236, -40, 200, 30, 130, 50], 90, 22, 5, 0, false)} stroke="#c3cbd6" strokeWidth={3} fill="none" /><ellipse cx={170} cy={-6} rx={56} ry={38} fill="#e6eaee" />{[-1, 1].map((s) => <g key={s}><circle cx={132 + s * 50} cy={-60} r={20} fill="#14161c" /><circle cx={126 + s * 50} cy={-67} r={7} fill="#fff" /></g>)}<path d="M166 -24l18 0l-9 12z" fill="#d98a8a" />{[0, 1, 2].map((i) => <path key={i} d={`M196 ${-12 + i * 10}l96 ${-24 + i * 22}M148 ${-10 + i * 10}l-90 ${-10 + i * 20}`} stroke="#fff" strokeWidth={2.4} opacity={0.8} />)}{[90, 160].map((x) => <ellipse key={x} cx={x} cy={110} rx={24} ry={17} fill="#e9b5b0" />)}
        </g></Svg>
      <Cv draw={(c) => { c.scale(2, 2); for (const [a, b, q, z] of DS) { const v = (t * 2 + a) % 1, an = b * TAU + v * 3.4, rr = (70 + q * 330) * (0.35 + v), x = 960 + Math.cos(an) * rr + mv * 0.5, y = 690 - v * (260 + z * 420) + Math.sin(an) * rr * 0.22, o = Math.sin(v * Math.PI) * 0.5 * (z > 0.8 ? 0.5 : 1) * (0.5 + act * 0.5), r = z > 0.8 ? 34 + q * 60 : 2 + q * 6; if (z > 0.8) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,243,220,${o * 0.8})`); g.addColorStop(1, 'rgba(255,243,220,0)'); c.fillStyle = g; } else c.fillStyle = `rgba(255,246,228,${o * 1.7})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }} />
      <Svg><path d="M490 690C500 760 540 940 680 990Q960 1030 1240 990C1380 940 1420 760 1430 690C1400 780 1180 812 960 812S520 780 490 690Z" fill="url(#bw)" /><path d="M500 730C560 812 800 838 960 838S1360 812 1420 730M560 880C700 930 1220 930 1360 880" stroke="#7a4f2a" strokeWidth={5} fill="none" opacity={0.5} /><path d="M540 800C580 900 620 950 700 976" stroke="#fff" strokeWidth={17} opacity={0.3} fill="none" strokeLinecap="round" /></Svg>
    </AbsoluteFill>
  );
};
