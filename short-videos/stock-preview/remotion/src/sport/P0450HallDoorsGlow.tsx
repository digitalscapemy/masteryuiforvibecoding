import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, W, wave} from '../lib';
import {mod, lerp, hold, rnd, arr, pts, Shuttle, Svg, LG, RG, netFront} from './bm';

export const P0450HallDoorsGlow: React.FC = () => {
  const t = useT(), o = 0.12 + 0.88 * hold(mod(t + 0.5), 0.08, 0.42, 0.6, 0.94), A = o * 1.35, dw = 250, X0 = 700, X1 = 1220, c0 = Math.cos(A), sk = Math.sin(A);
  const door = (d: number) => { const hx = d < 0 ? X0 : X1, e = hx - d * dw * c0 * 1.04, top = 220 - sk * 46, bot = 830 + sk * 96; const P = (u: number, v: number) => [lerp(hx, e, u), lerp(lerp(220, top, u), lerp(830, bot, u), v)]; return <g><path d={pts([P(0, 0), P(1, 0), P(1, 1), P(0, 1)])} fill="#0a0806" /><path d={pts([P(0.2, 0.08), P(0.8, 0.08), P(0.8, 0.44), P(0.2, 0.44)])} fill="#f7b948" opacity={0.22 + 0.5 * (1 - c0)} /><path d={pts([P(0.2, 0.54), P(0.8, 0.54), P(0.8, 0.92), P(0.2, 0.92)])} fill="#1c1510" /><path d={pts([P(1, 0), P(1, 1)], false)} stroke="#ffcf70" strokeWidth={4 + 3 * o} /><circle cx={P(0.88, 0.5)[0]} cy={P(0.88, 0.5)[1]} r={9} fill="#ffcf70" /></g>; };
  return (
    <AbsoluteFill><Svg bg="#120d09">
      <defs><LG id="in" s={[[0, '#fff6d6'], [0.55, '#ffd673'], [1, '#f2a531']]} /><LG id="sp" s={[[0, '#ffd271', 0.95], [1, '#ffb53f', 0]]} /><RG id="h" s={[[0, '#ffd271', 0.6], [1, '#ffb53f', 0]]} /><LG id="fl" s={[[0, '#2a1d10'], [1, '#0b0705']]} /></defs>
      <rect width={W} height={830} fill="#1a130d" /><path d="M0 0H1920L1400 120H520ZM0 0L520 120V880L0 1080ZM1920 0L1400 120V880L1920 1080Z" fill="#140e0a" /><path d={arr(4, (i) => { const x = 90 + i * 110, k = x / 520; return `M${x} ${120 * k + 40}V${1080 - 200 * k - 20}`; }).join('') + arr(4, (i) => { const x = 1830 - i * 110, k = (1920 - x) / 520; return `M${x} ${120 * k + 40}V${1080 - 200 * k - 20}`; }).join('')} stroke="#2b1f13" strokeWidth={18} />
      <path d="M520 880H1400L1920 1080H0Z" fill="url(#fl)" /><path d={`M0 1080L520 880V830H1400V880L1920 1080Z`} fill="url(#fl)" />
      <circle cx={960} cy={520} r={900} fill="url(#h)" opacity={o * 0.85} />
      <rect x={672} y={190} width={576} height={644} fill="#080604" /><rect x={X0} y={220} width={X1 - X0} height={610} fill="url(#in)" />
      <g fill="#3a2208"><path d={netFront(X0, X1, 560, 96, t, 3, 36, 6, 5).tape} /><path d="M742 552V720M1178 552V720" stroke="#3a2208" strokeWidth={8} /></g><path d={netFront(742, 1178, 560, 96, t, 3, 32, 6, 5).mesh} stroke="#3a2208" strokeWidth={1.6} fill="none" opacity={0.7} /><path d="M700 720H1220V830H700Z" fill="#b5701c" /><path d="M790 740L720 830M1130 740L1200 830M960 740V830M770 740H1150" stroke="#fff0c0" strokeWidth={5} />{arr(5, (i) => <path key={i} d={`M${760 + i * 100} 220L${740 + i * 110} 560`} stroke="#fff" strokeWidth={22} opacity={0.3 + 0.15 * wave(t, 1, i / 5)} />)}
      <path d={`M${960 - 250 * o} 832H${960 + 250 * o}L${960 + 830 * o} 1080H${960 - 830 * o}Z`} fill="url(#sp)" opacity={0.35 + 0.6 * o} />
      {door(-1)}{door(1)}<path d="M672 834V190H1248V834H1220V220H700V834Z" fill="#2b1f13" />
      {arr(40, (i) => { const q = rnd(i + 12), u = mod(q() + t * (1 + (i % 2))), x = 960 + (q() - 0.5) * 1300 * (0.4 + u * 0.6), y = 860 - u * 640; return <circle key={i} cx={x} cy={y} r={1.6 + q() * 3} fill="#ffe2a0" opacity={Math.sin(Math.PI * u) * o * 0.9} />; })}
      <g><path d="M1040 1010L1330 1070H1180L1000 1022Z" fill="#000" opacity={0.4 * o} /><Shuttle x={1010} y={968} s={2.3} rot={148} tilt={0.3} spin={0.3} pal={{v: '#2a1b0c', v2: '#1a1008', ln: '#ffcf70', cork: '#2a1b0c', cork2: '#120a04', band: '#ffcf70', th: '#ffcf70'}} /></g>
    </Svg></AbsoluteFill>
  );
};
