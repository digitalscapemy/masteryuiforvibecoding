import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, lerp, mod, rnd, S, sh, sm} from './kit1720';

/** Kabin cat: dua muncung menyapu, rangka bertukar warna mengikut laluan semburan. */
const CO = ['#e5383b', '#f5a623', '#14a098', '#3a57c8'];
export const P0860PaintBooth: React.FC = () => {
  const t = useT(), q = mod(t + 0.11) * 4, k = Math.floor(q) % 4, f = q - Math.floor(q), A = CO[k], B = CO[(k + 1) % 4], p = sm(0.06, 0.82, f), L2R = k % 2 === 0, x = L2R ? lerp(540, 1390, p) : lerp(1390, 540, p), sp = f > 0.05 && f < 0.84 ? 1 : 0, rot = 6 * wave(t, 1);
  const bike = (c: string) => <Bike x={960} y={820} s={1.6} a={rot * 3} k={28} n={20} deep={13} c={{f: c, f2: c, tire: '#2a2e36', rim: '#e4e8ec', sp: '#aab3bd', seat: '#2a2e36', bar: '#2a2e36', metal: '#9aa3ad'}} />;
  const gun = (y: number, s: number, yo: number) => <g transform={`translate(${x} ${y + yo}) scale(1 ${s})`}><path d="M0 0L-120 250H120Z" fill={`url(#m${k})`} opacity={sp * (0.75 + 0.25 * wave(t, 30))} /><rect x={-19} y={-52} width={38} height={58} rx={8} fill="#4a515c" /><path d="M-12 4H12L7 20H-7Z" fill="#c8ced5" /><rect x={-42} y={-120} width={84} height={76} rx={16} fill="url(#g)" /><path d="M0 -120V-700" stroke="#4a515c" strokeWidth={26} /><circle cy={-82} r={15} fill={B} /></g>;
  return <S bg="#eef1f3">
    <defs><G id="w" s={[[0, '#dfe5e9'], [0.6, '#fbfcfd'], [1, '#c9d2d8']]} /><G id="fl" s={[[0, '#cfd8de'], [1, '#aeb9c2']]} /><G id="g" s={[[0, '#f6f8fa'], [1, '#9ba5b0']]} />{CO.map((_, i) => <G key={i} id={'m' + i} s={[[0, CO[(i + 1) % 4], 0.85], [1, CO[(i + 1) % 4], 0]]} />)}<clipPath id="c"><rect x={L2R ? 0 : x} y={0} width={L2R ? x : 1920 - x} height={1080} /></clipPath><G id="gl" r s={[[0, '#ffffff'], [1, '#ffffff', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#w)" />{arr(12, (i) => <path key={i} d={`M${i * 175} 0V800`} stroke="#c3ccd3" strokeWidth={4} />)}{arr(4, (i) => <rect key={i} x={170 + i * 430} y={40} width={300} height={26} rx={13} fill="#fff" stroke="#c3ccd3" strokeWidth={4} />)}
    <path d="M0 800H1920V1080H0Z" fill="url(#fl)" />{arr(22, (i) => <path key={i} d={`M${i * 90 + 15} 800L${(i * 90 + 15 - 960) * 1.5 + 960} 1080`} stroke="#97a4ae" strokeWidth={4} opacity={0.7} />)}{arr(5, (i) => <path key={i} d={`M0 ${820 + i * i * 14}H1920`} stroke="#97a4ae" strokeWidth={3} opacity={0.6} />)}
    <ellipse cx={960} cy={500} rx={820} ry={440} fill="url(#gl)" opacity={0.8} />
    <path d="M905 0V470" stroke="#8a95a0" strokeWidth={12} />
    <g opacity={0.16} transform="translate(0 1650) scale(1 -1)">{bike(A)}</g><ellipse cx={960} cy={826} rx={420} ry={15} fill="#5d6a75" opacity={0.45} />
    <g>{bike(A)}<g clipPath="url(#c)">{bike(B)}</g></g>
    {rnd(6, 130, (r, i) => { const z = mod(t * (16 + (i % 7)) + r()), a = (r() - 0.5) * 300 * z, up = i % 2; return <circle key={i} cx={x + a} cy={up ? 236 + z * 260 : 1000 - z * 240} r={2 + r() * 5} fill={i % 5 ? B : sh(B, 0.5)} opacity={sp * (1 - z) * 0.8} />; })}
    {gun(210, 1, 0)}{gun(1016, -1, 0)}
    <rect x={200} y={92} width={1520} height={22} rx={11} fill="url(#g)" /><rect x={x - 66} y={80} width={132} height={46} rx={12} fill="#4a515c" />
    {CO.map((c, i) => { const on = i === (k + 1) % 4; return <g key={c} transform={`translate(${1700} ${400 + i * 96})`}><circle r={33} fill="#fff" stroke={on ? c : '#c3ccd3'} strokeWidth={on ? 8 : 4} /><circle r={21} fill={c} /></g>; })}
  </S>;
};
