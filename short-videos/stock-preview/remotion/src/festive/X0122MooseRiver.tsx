import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;

const B = '#1f4f9c', O = '#ff7a45';
const GR = rg(6, 3000, (r) => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 2.2).toFixed(1)}`).join('');
const MO = 'M-250 -190C-230 -240 -150 -250 -60 -246C20 -246 70 -300 130 -306C190 -310 230 -280 250 -240C300 -236 350 -210 384 -180C400 -164 396 -140 376 -136C340 -130 300 -140 270 -150C262 -120 250 -100 236 -96C226 -110 222 -130 222 -150C196 -130 176 -90 150 -60C120 -30 60 -24 0 -30C-80 -34 -150 -20 -200 -50C-250 -80 -266 -140 -250 -190Z';
const AN = 'M0 0C-20 -30 -60 -44 -110 -40C-150 -36 -176 -60 -180 -96C-164 -84 -152 -80 -142 -82C-150 -104 -150 -126 -140 -146C-130 -126 -118 -112 -104 -106C-106 -130 -100 -152 -84 -166C-80 -144 -70 -126 -56 -116C-54 -138 -42 -156 -26 -164C-28 -130 -16 -100 2 -80C20 -56 24 -24 14 4Z';
export const X0122MooseRiver: React.FC = () => {
  const t = useT();

  const q = TAU * 2 * t, bob = 5 * Math.sin(q * 2), hd = 5 * wave(t, 1), leg = (x: number, o: number, dx: number) => { const a = Math.sin(q + o), l = Math.max(0, Math.cos(q + o)) * 34; return `M${x - 20} -70L${x - 16 + a * 24} ${70 - l * 0.4}L${x - 12 + a * 40 + dx} ${196 - l}H${x + 12 + a * 40 + dx}L${x + 12 + a * 24} ${70 - l * 0.4}L${x + 24} -70Z`; };
  const moose = (c: string, k: string) => <g fill={c}><path d={leg(-190, 0.5, 6) + leg(112, 2.6, 0)} opacity={0.75} /><path d={MO} /><path d={leg(-214, 0, 0) + leg(80, 3.1, 0)} /><path d="M-252 -180l-26 40l26 -8Z" /><g transform={`rotate(${hd} 200 -240)`}><path d={AN} transform="translate(206 -286)" /><path d={AN} transform="translate(232 -288) scale(-.86 .94)" /><path d="M206 -268l-52 -14q14 30 44 34Z" /></g>{k}</g>;
  return (
    <Svg bg="#fbe3cf">
      <defs><pattern id="d" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="8" cy="8" r="5" fill={O} /></pattern><pattern id="l" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="13" height="5" fill={B} /></pattern><clipPath id="w"><rect width={W} height={866} /></clipPath><clipPath id="r"><rect y={866} width={W} height={240} /></clipPath></defs>
      <rect width={W} height={620} fill={O} opacity={0.55} /><rect width={W} height={300} fill="url(#d)" opacity={0.35} /><circle cx={560} cy={330} r={130} fill="#fbe3cf" /><circle cx={572} cy={338} r={130} fill="none" stroke={O} strokeWidth={7} />
      <path d="M0 560L220 390L400 500L640 330L900 540L1150 400L1400 520L1700 360L1920 500V700H0Z" fill="url(#l)" opacity={0.65} /><path d="M640 330L560 394L620 388L660 424L704 380L740 410Z" fill="#fbe3cf" />
      {rg(4, 34, (r, i) => { const x = i * 58 + r() * 24, h = 170 + r() * 230, w = h * 0.19; return <g key={i}><path d={`M${x + 8} ${706 - h}L${x + 8 + w} ${706 - h * 0.5}H${x + 8 + w * 0.5}L${x + 8 + w * 1.4} 706H${x + 8 - w * 1.4}L${x + 8 - w * 0.5} ${706 - h * 0.5}H${x + 8 - w}Z`} fill={O} opacity={0.75} /><path d={`M${x} ${700 - h}L${x + w} ${700 - h * 0.5}H${x + w * 0.5}L${x + w * 1.4} 700H${x - w * 1.4}L${x - w * 0.5} ${700 - h * 0.5}H${x - w}Z`} fill={B} opacity={0.86} />{i % 2 === 0 && <path d={`M${x} ${700 - h}L${x + w * 0.5} ${700 - h * 0.74}L${x} ${700 - h * 0.7}L${x - w * 0.5} ${700 - h * 0.74}Z`} fill="#fbe3cf" />}</g>; })}
      <path d="M0 690C400 664 900 700 1300 680C1600 668 1800 690 1920 684V1080H0Z" fill="#fff4e8" /><path d="M0 760C400 740 900 764 1400 744C1700 736 1850 750 1920 748V1080H0Z" fill={B} opacity={0.42} /><path d="M0 760C400 740 900 764 1400 744C1700 736 1850 750 1920 748V1080H0Z" fill="url(#d)" opacity={0.22} />
      <g clipPath="url(#r)" opacity={0.4}><g transform={`translate(${1230 + 5 * wave(t, 3)} ${1046}) scale(1 -.9)`}>{moose(B, '')}</g></g>
      <g clipPath="url(#w)"><g transform={`translate(1242 ${714 + bob})`} opacity={0.95}>{moose(O, '')}</g><g transform={`translate(1228 ${704 + bob})`} opacity={0.94}>{moose(B, '')}</g><g transform={`translate(1228 ${704 + bob}) rotate(${hd * 0} 0 0)`}><path d="M-230 -196C-180 -230 -60 -234 20 -226C80 -240 130 -280 180 -280C140 -230 80 -190 0 -186C-90 -184 -180 -180 -230 -196Z" fill="#fff4e8" opacity={0.5} /><circle cx={300} cy={-198} r={7} fill="#fbe3cf" /><path d="M372 -160q8 4 12 0" stroke="#fbe3cf" strokeWidth={5} /></g></g>
      {[[-214, 0], [80, 3.1], [-190, 0.5], [112, 2.6]].map(([x, o], i) => { const a = Math.sin(q + o); return [0, 0.5].map((p) => { const k = mod(t * 2 + p + i * 0.17); return <ellipse key={`${i}${p}`} cx={1228 + x + a * 30} cy={868} rx={30 + k * 130} ry={7 + k * 26} fill="none" stroke="#fff4e8" strokeWidth={6 * (1 - k) + 1} opacity={1 - k} />; }); })}
      {rg(9, 64, (r, i) => { const y = 778 + r() * 290, k = 1 + (i % 2), L = 40 + r() * 190, x = mod(r() + t * k) * (W + 400) - 300; return <path key={i} d={`M${x} ${y}q${L / 2} -8 ${L} 0`} stroke={i % 3 ? '#fff4e8' : O} strokeWidth={3 + r() * 4} fill="none" strokeLinecap="round" opacity={0.75} />; })}
      {[[120, 800, 1], [1740, 860, 1.2], [420, 990, 1.3], [1560, 1030, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-80 20Q-76 -34 0 -36Q80 -34 84 20Z" fill={B} /><path d="M-70 -6Q-50 -46 4 -46Q66 -42 76 -4Q30 -20 -70 -6Z" fill="#fff4e8" /></g>)}
      <path d={GR} stroke="#fbe3cf" strokeWidth={1.8} opacity={0.6} />{rg(3, 50, (r, i) => <circle key={i} cx={r() * W + 20 * wave(t, 1, r())} cy={mod(r() + t) * 1120 - 20} r={4 + r() * 6} fill="#fff4e8" />)}
    </Svg>
  );
};
