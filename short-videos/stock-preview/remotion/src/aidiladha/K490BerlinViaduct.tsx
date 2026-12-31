import React from 'react';
import {f1, H, mod, pol, poly, Svg, times, useT, W, wave} from './K401CounterchangeCamels';

/** Poster Bauhaus: viaduk besi, kereta kuning melintas, bangunan geometri; bulatan matahari dan bayang tiang bergerak di jalan. */
const Y = '#f6b81c', K = '#1b1a1d', R = '#d8362a', B = '#1f4f9a', P = '#efe6d2', G = '#8f8f8a';
export const K490BerlinViaduct: React.FC = () => {
  const t = useT(), TY = 560, tr = (off: number, v: number) => mod(t * v + off) * 4200 - 1900, a = 34 * wave(t, 1);
  return (
    <Svg bg={P}>
      <rect width={W} height={H} fill={P} />
      {/* bentuk besar latar */}
      <circle cx={1370} cy={300} r={236} fill={R} /><path d={`M1370 64A236 236 0 0 1 1370 536Z`} fill="#a8241c" transform={`rotate(${f1(t * 360)} 1370 300)`} />
      <path d="M0 0H470L0 470Z" fill={B} /><path d={times(9, (i) => `M${60 + i * 46} -10L-10 ${60 + i * 46}`).join('')} stroke={P} strokeWidth={6} opacity={0.4} />
      {/* bangunan */}
      {[[60, 300, 210, P, K], [280, 210, 170, G, P], [460, 330, 240, Y, K], [710, 250, 190, K, Y], [910, 350, 210, P, B], [1660, 290, 200, B, P], [1560, 390, 110, P, R]].map(([x, y, w, c, d], i) => { const n = Math.floor((w as number) / 46), m = 12; return (
        <g key={i} transform={`translate(${x} ${y})`}><rect width={w as number} height={880 - (y as number)} fill={c as string} stroke={K} strokeWidth={i === 0 || i === 4 || i === 6 ? 6 : 0} />{i % 3 === 0 ? <path d={`M0 0H${w}V-60Z`} fill={d as string} /> : i % 3 === 1 ? <path d={`M0 0A${(w as number) / 2} ${(w as number) / 2} 0 0 1 ${w} 0Z`} fill={d as string} /> : <rect x={(w as number) * 0.6} y={-50} width={34} height={50} fill={d as string} />}
          {times(n * m, (k) => { const on = wave(t, 1, k * 0.137 + i * 0.21) > 0.2; return <rect key={k} x={16 + (k % n) * (((w as number) - 24) / n)} y={24 + Math.floor(k / n) * 40} width={24} height={26} fill={on && k % 2 ? R : (d as string)} />; })}</g>); })}
      {/* kereta */}
      {[[tr(0.28, 1), 0], [tr(0.78, 1), 1]].map(([x], q) => (
        <g key={q} transform={`translate(${f1(x)} ${f1(TY - 176 + 1.4 * wave(t, 14, q * 0.2))})`}>
          {times(3, (c) => <g key={c} transform={`translate(${c * 412} 0)`}><path d={c === 2 ? 'M0 0H330Q396 6 400 80V150H0Z' : c === 0 ? 'M400 0H70Q4 6 0 80V150H400Z' : 'M0 0H400V150H0Z'} fill={Y} stroke={K} strokeWidth={7} strokeLinejoin="round" /><rect x={4} y={112} width={392} height={16} fill={K} /><rect x={30} y={-14} width={340} height={14} fill={K} />
            {[36, 220].map((u) => <g key={u}><rect x={u} y={24} width={70} height={62} fill={K} /><rect x={u + 6} y={30} width={58} height={50} fill="#cfe0e6" /><path d={`M${u + 6} 30h30l-30 34z`} fill="#ffffff" opacity={0.7} /></g>)}{[126, 310].map((u) => <g key={u}><rect x={u} y={18} width={74} height={128} fill={P} stroke={K} strokeWidth={5} /><path d={`M${u + 37} 18v128`} stroke={K} strokeWidth={5} /><rect x={u + 8} y={28} width={22} height={52} fill={K} /><rect x={u + 44} y={28} width={22} height={52} fill={K} /></g>)}
            {[60, 120, 280, 340].map((u) => <g key={u} transform={`translate(${u} 158) rotate(${f1(t * 360 * 14)})`}><circle r={19} fill={K} /><path d="M-13 0H13M0 -13V13" stroke={G} strokeWidth={4} /></g>)}{c < 2 && <rect x={398} y={40} width={16} height={92} fill={K} />}{c === 2 && <circle cx={384} cy={98} r={9} fill={P} stroke={K} strokeWidth={4} />}</g>)}
        </g>))}
      {/* viaduk */}
      <rect y={TY} width={W} height={16} fill={K} /><rect y={TY + 16} width={W} height={52} fill={B} /><path d={times(33, (i) => `M${i * 60} ${TY + 22}L${i * 60 + 30} ${TY + 62}L${i * 60 + 60} ${TY + 22}`).join('')} stroke={P} strokeWidth={6} fill="none" /><rect y={TY + 68} width={W} height={14} fill={K} />
      {/* jalan */}
      <rect y={880} width={W} height={200} fill="#c9c0ac" /><path d={`M0 880H${W}`} stroke={K} strokeWidth={9} />
      {times(5, (i) => { const x = 120 + i * 430; return <path key={i} d={poly([[x - 32, 884], [x + 32, 884], [x + 90 + a * 7, 1080], [x - 20 + a * 7, 1080]])} fill={K} opacity={0.2} />; })}
      {times(5, (i) => { const x = 120 + i * 430; return (
        <g key={i}><path d={`M${x - 24} ${TY + 82}L${x - 16} 884H${x + 16}L${x + 24} ${TY + 82}Z`} fill={K} /><path d={times(6, (k) => `M${x - 14} ${TY + 112 + k * 40}L${x + 14} ${TY + 142 + k * 40}M${x + 14} ${TY + 112 + k * 40}L${x - 14} ${TY + 142 + k * 40}`).join('')} stroke={Y} strokeWidth={5} /><path d={`M${x - 150} ${TY + 82}Q${x - 24} ${TY + 90} ${x - 20} ${TY + 200}L${x - 20} ${TY + 82}ZM${x + 150} ${TY + 82}Q${x + 24} ${TY + 90} ${x + 20} ${TY + 200}L${x + 20} ${TY + 82}Z`} fill={K} /><circle cx={x - 62} cy={TY + 106} r={12} fill={P} /><circle cx={x + 62} cy={TY + 106} r={12} fill={P} /><rect x={x - 34} y={866} width={68} height={22} fill={R} /></g>); })}
      {/* basikal di tiang + gerai bulat */}
      <g transform="translate(700 852)" fill="none" stroke={K} strokeWidth={7} strokeLinecap="round">{[-56, 56].map((u) => <g key={u}><circle cx={u} r={38} />{times(6, (k) => { const [px, py] = pol(38, k * 1.047); return <path key={k} d={`M${u} 0L${f1(u + px)} ${f1(py)}`} strokeWidth={2.4} />; })}</g>)}<path d="M-56 0L-22 -58H34L56 0M-22 -58L0 0H-56M0 0L34 -58M34 -58L28 -80H48M-22 -58V-72M-36 -74H-8" stroke={R} /></g>
      <g transform="translate(1530 880)"><rect x={-120} y={-150} width={240} height={150} fill={Y} stroke={K} strokeWidth={7} /><rect x={-96} y={-112} width={192} height={58} fill={K} />{times(5, (i) => <circle key={i} cx={-72 + i * 36} cy={-76} r={14} fill={[R, P, Y, B, P][i]} />)}{times(8, (i) => <path key={i} d={`M${-144 + i * 36} -150h36v${f1(22 + 5 * wave(t, 1, i * 0.1))}a18 14 0 0 1 -36 0z`} fill={i % 2 ? P : R} stroke={K} strokeWidth={4} />)}<path d="M-150 -150L-112 -196H112L150 -150Z" fill={B} stroke={K} strokeWidth={6} /></g>
      {times(6, (i) => { const x = mod(i * 0.09 + t) * 2300 - 180, y = 130 + i * 22 + 12 * wave(t, 2, i * 0.2), w = 18 * wave(t, 8, i * 0.17); return <path key={i} d={poly([[x - 30, y - w], [x, y + 6], [x + 30, y - w], [x, y - 7]])} fill={K} />; })}
      <path d={`M0 984H${W}`} stroke={P} strokeWidth={12} strokeDasharray="110 70" strokeDashoffset={0} />
    </Svg>
  );
};
