import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(891), SP = seq(700, () => [r() * W, r() * H, r()]);
/** Jalan tanah merah dataran tinggi; poster perjalanan vintaj. */
export const P0740RiftValleyRoad: React.FC = () => {
  const t = useT(), VX = 760, VY = 610, E = (u: number) => Math.pow(u, 2.5), N = 8;
  const aca = (x: number, y: number, s: number, p: number, d = false) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={30} cy={4} rx={150} ry={13} fill="#5e2417" opacity={0.28} /><path d="M-14 6C-4 -60 -12 -110 4 -150L-70 -222L-62 -230L12 -176L26 -236H36L30 -170L96 -224L102 -214L26 -130C14 -90 14 -40 20 6Z" fill="#4a2320" /><g transform={`rotate(${1.5 * wave(t, 2, p)} 0 -150)`}><path d="M-210 -214Q-190 -262 -110 -258Q-60 -306 20 -292Q100 -304 140 -256Q206 -256 220 -214Q120 -196 10 -206Q-110 -194 -210 -214Z" fill={d ? '#24523c' : '#2f6b48'} /><path d="M-190 -228Q-150 -258 -96 -250Q-40 -292 30 -280Q90 -288 124 -250Q60 -262 10 -248Q-70 -244 -190 -228Z" fill={d ? '#3a7350' : '#5b9a5a'} /></g></g>;
  const side = (k: number, sg: number) => { const a = fr((k + t * 2) / N), u = E(a); return {u, el: <g key={`${k}${sg}`} opacity={Math.min(1, a * 8) * Math.min(1, (1 - a) * 9)}>{aca(VX + sg * lerp(70, 1750, u) + (sg > 0 ? u * 240 : -u * 60), VY + 8 + u * 520, lerp(0.1, 2.3, u), (k % 2) * 0.3, k % 2 === 0)}</g>}; };
  const T = [...seq(4, (i) => side(i * 2, -1)), ...seq(4, (i) => side(i * 2 + 1, 1))].sort((a, b) => a.u - b.u);
  return (
    <Sv bg="#f7e3b8">
      {/* langit berjalur */}
      {['#3f9aa8', '#6fb8b4', '#a5d0b8', '#d9dfb0', '#f7e0a0', '#f9c878'].map((c, i) => <path key={i} d={sm(seq(9, (k) => [k * 250 - 40, i * 92 - 10 + 11 * Math.sin(k * 1.2 + i)])) + `V640H-40Z`} fill={c} />)}
      <circle cx={1330} cy={430} r={118} fill="#fdf3cf" /><circle cx={1330} cy={430} r={92} fill="#f2803a" />
      {seq(4, (i) => { const u = fr(t + i / 4), x = -380 + u * 2680, y = [120, 230, 70, 300][i], s = [1.3, 0.9, 1, 0.7][i]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-210 30Q-230 -12 -160 -14Q-140 -70 -70 -54Q-30 -104 40 -72Q90 -94 116 -42Q180 -50 190 -6Q226 6 210 30Z" fill="#fdf3cf" /><path d="M-210 30Q-120 6 -40 18Q60 -6 130 14Q180 6 210 30Z" fill="#f0c98a" /></g>; })}
      <path d="M-20 560L120 470L230 500L420 400L560 470L640 440L820 540L1020 470L1180 520L1420 430L1600 500L1760 460L1940 530V640H-20Z" fill="#7a86a0" /><path d="M420 400L560 470L640 440L700 480L600 500L520 490L470 520Z" fill="#5f6b8a" /><path d="M1420 430L1600 500L1540 540L1460 500Z" fill="#5f6b8a" />
      <path d={sm([[-40, 590], [240, 560], [560, 596], [900, 566], [1300, 598], [1640, 560], [1980, 592]]) + 'V700H-40Z'} fill="#4f8a58" />{seq(38, (i) => <path key={i} d={`M${i * 54 - 20} 602q18 ${-22 - (i % 3) * 8} 40 0Z`} fill="#37704a" />)}
      <path d="M-20 606H1940V1100H-20Z" fill="#8fae52" />{seq(9, (i) => { const a = fr((i + t * 4) / 9), u = E(a), e = E(Math.min(1, a + 0.055)); return <path key={i} d={`M-20 ${VY + u * 500}H1940V${VY + e * 500}H-20Z`} fill="#a9bf5c" opacity={0.75} />; })}
      {/* jalan */}
      <path d={`M${VX - 16} 606H${VX + 18}L1900 1100H-160Z`} fill="#c9492a" /><path d={`M${VX - 16} 606L-160 1100H-40L${VX - 12} 606ZM${VX + 18} 606L1900 1100H1770L${VX + 14} 606Z`} fill="#8f2f1c" />{[-0.42, 0.34].map((q, i) => <path key={i} d={`M${VX + q * 16} 606L${870 + q * 1000 - 70} 1100H${870 + q * 1000 + 90}Z`} fill="#e2693a" />)}
      {seq(12, (i) => { const a = fr((i + t * 4) / 12), u = E(a), q = fr((i % 4) * 0.618) * 1.5 - 0.75; return <ellipse key={i} cx={lerp(VX, 870 + q * 980, u)} cy={VY + u * 500} rx={2 + u * 44} ry={1 + u * 11} fill={i % 2 ? '#a83a20' : '#f08a55'} opacity={0.9} />; })}
      {/* bendera jarak */}
      {seq(6, (i) => { const a = fr((i + t * 2) / 6), u = E(a), s = lerp(0.06, 1.35, u); return <g key={i} transform={`translate(${lerp(VX + 20, 1680, u)} ${VY + 3 + u * 490}) scale(${s})`} opacity={Math.min(1, (1 - a) * 9)}><path d="M-7 0V-280H7V0Z" fill="#4a2320" /><path d={`M7 -278L150 ${-240 + 14 * wave(t, 4, (i % 2) * 0.3)}L7 -196Z`} fill="#f9c13a" /><path d={`M7 -258L96 ${-240 + 9 * wave(t, 4, (i % 2) * 0.3)}L7 -218Z`} fill="#2f7f8a" /></g>; })}
      {T.map((a) => a.el)}
      {/* debu bergulung */}
      {seq(16, (i) => { const u = fr(t * 2 + i / 16), b = E(0.45 + 0.4 * u), x = lerp(VX, 870 + (i % 2 ? 1 : -1) * 620 * (0.6 + fr(i * 0.37) * 0.5), b), y = VY + b * 470 - u * 60; return <g key={i} opacity={0.75 * Math.sin(Math.PI * u)}><circle cx={x} cy={y} r={14 + 62 * u} fill="#eea072" /><circle cx={x - 20 * u} cy={y - 16 * u} r={8 + 36 * u} fill="#f7c49a" /></g>; })}
      {/* burung */}{seq(5, (i) => { const x = lerp(-100, 2020, fr(t + i * 0.03)), y = 340 + (i % 3) * 34 - i * 11, f = 15 * Math.sin(TAU * (12 * t + i * 0.2)); return <path key={i} d={`M${x - 26} ${y - f}Q${x - 12} ${y - 7} ${x} ${y}Q${x + 12} ${y - 7} ${x + 26} ${y - f}`} stroke="#4a2320" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      {SP.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={1.5} fill={a > 0.5 ? '#fff6dc' : '#5e2417'} opacity={0.3} />)}
      <path d={`M0 0H${W}V${H}H0ZM34 34V${H - 34}H${W - 34}V34Z`} fillRule="evenodd" fill="#fdf3cf" />
    </Sv>
  );
};
