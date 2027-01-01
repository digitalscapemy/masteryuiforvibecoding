import React from 'react';
import {mulberry32, useT, wave} from '../lib';
import {ez, fr, LG, RG, row, Svg} from './N0401Kit';

/** Hadapan bas dua tingkat (rekaan sendiri); kain destinasi bergulung satu arah 2027 → corak → 2028 → corak → 2027. */
const RN = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => [r() * 2000 - 40, r(), 2 + Math.floor(r() * 3), 26 + r() * 40]); })();
export const N0418BusRollBlind: React.FC = () => {
  const t = fr(useT() + 0.5), H0 = 260, pos = (ez(t, 0.06, 0.3) + ez(t, 0.8, 0.98)) * 2 * H0, sh = 1.6 * wave(t, 30), wip = 34 * wave(t, 5);
  const strip = (y: number, c: string, k: string) => <g key={k} transform={`translate(0 ${y})`}><rect x={540} width={840} height={H0} fill="#15120f" />{c ? row('O', c, 960, 42, 120, 176, 64).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#fff4d2" strokeWidth={38} strokeLinejoin="round" strokeLinecap="butt" />) : Array.from({length: 9}, (_, i) => <path key={i} d={`M${590 + i * 92} 60L${636 + i * 92} 130L${590 + i * 92} 200`} stroke={i % 2 ? '#e0a63c' : '#fff4d2'} strokeWidth={20} fill="none" />)}<path d={`M540 ${H0 - 2}H1380`} stroke="#3a322a" strokeWidth={4} /></g>;
  return (
    <Svg bg="#8fa7a5">
      <defs><LG i="sk" s={['#7c9492', '#c9d3c6']} /><LG i="bd" s={['#8f1f18', '#c53a2a@0.3', '#b02a1e@0.8', '#7a1712']} v={[0, 0, 1, 0]} /><LG i="gl" s={['#cfe5e6', '#7fa5ab@0.5', '#4f757d']} v={[0, 0, 1, 1]} /><LG i="cy" s={['#000/0.75', '#000000/0@0.25', '#ffffff/0.1@0.45', '#000000/0@0.75', '#000000/0.75'].map((x) => x.replace('#000/', '#000000/'))} /><RG i="hl" s={['#fffbe6', '#ffeaa0/0.8@0.3', '#ffdf80/0']} /><LG i="rd" s={['#46504e', '#2a3130']} /><clipPath id="wb"><rect x={552} y={430} width={816} height={244} rx={14} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#sk)" />
      {[[0, 260, 420], [200, 180, 300], [1540, 200, 380], [1720, 240, 300]].map(([x, w, y], i) => <g key={i}><rect x={x} y={y} width={w} height={800} fill={i % 2 ? '#6b8280' : '#5d7371'} />{Array.from({length: 12}, (_, k) => <rect key={k} x={x + 24 + (k % 3) * (w / 3.4)} y={y + 40 + Math.floor(k / 3) * 120} width={34} height={64} fill={(k * 7 + i) % 3 ? '#8ba19c' : '#ffdf9a'} opacity={0.8} />)}</g>)}
      <rect y={980} width={1920} height={100} fill="url(#rd)" />
      <g transform={`translate(0 ${sh})`}>
        <ellipse cx={960} cy={1046} rx={640} ry={34} fill="#10100f" opacity={0.55} />
        <path d="M390 1000V150Q390 40 520 30H1400Q1530 40 1530 150V1000Z" fill="url(#bd)" /><path d="M420 60Q960 20 1500 60" stroke="#f09a80" strokeWidth={6} fill="none" opacity={0.6} />
        <path d="M440 120Q440 90 480 86H940V386H440ZM1480 120Q1480 90 1440 86H980V386H1480Z" fill="url(#gl)" stroke="#3c0d0a" strokeWidth={10} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${500 + i * 250 + (i > 1 ? 40 : 0)} 386v-76q0 -36 40 -36h70q40 0 40 36v76Z`} fill="#28484d" opacity={0.55} />)}<path d="M470 110L640 100L520 380H450ZM1010 92H1130L1010 380H990Z" fill="#fff" opacity={0.25} />
        <rect x={400} y={398} width={1120} height={14} fill="#f6e3b6" /><rect x={520} y={414} width={880} height={276} rx={24} fill="#2a0b08" /><g clipPath="url(#wb)"><g transform="translate(0 422)">{[strip(-pos, '2027', 'a'), strip(H0 - pos, '', 'b'), strip(2 * H0 - pos, '2028', 'c'), strip(3 * H0 - pos, '', 'd'), strip(4 * H0 - pos, '2027', 'e')]}</g><rect x={540} y={420} width={840} height={270} fill="url(#cy)" /><path d="M552 430H900L700 674H552Z" fill="#fff" opacity={0.07} /></g>
        <rect x={400} y={700} width={1120} height={14} fill="#f6e3b6" />
        <path d="M430 730H1490V880Q1490 900 1460 900H460Q430 900 430 880Z" fill="url(#gl)" stroke="#3c0d0a" strokeWidth={10} /><path d="M955 734h10v164h-10Z" fill="#3c0d0a" />{[700, 1220].map((x) => <g key={x} transform={`rotate(${wip - 20} ${x} 896)`}><path d={`M${x} 896V772`} stroke="#15120f" strokeWidth={8} /><path d={`M${x} 800V738`} stroke="#15120f" strokeWidth={14} /></g>)}
        <rect x={400} y={914} width={1120} height={90} fill="#7a1712" />{[560, 1360].map((x) => <g key={x}><circle cx={x} cy={958} r={46} fill="#d9d9d2" /><circle cx={x} cy={958} r={36} fill="#fff8dc" /><circle cx={x} cy={958} r={190} fill="url(#hl)" opacity={0.7 + 0.1 * wave(t, 3)} /></g>)}{[920, 940, 960, 980].map((y) => <path key={y} d={`M720 ${y}H1200`} stroke="#e0a63c" strokeWidth={6} />)}<rect x={380} y={1000} width={1160} height={26} rx={8} fill="#d9d9d2" />
        {[350, 1570].map((x, i) => <g key={x}><path d={`M${i ? 1530 : 390} 760Q${x} 740 ${x} 790`} stroke="#15120f" strokeWidth={12} fill="none" /><rect x={x - 34} y={780} width={68} height={110} rx={18} fill="#15120f" /></g>)}
      </g>
      {RN.map(([x, p, k, l], i) => { const u = fr(p + t * k); return <path key={i} d={`M${x - 60 * u} ${-60 + 1180 * u}l${-l * 0.08} ${l}`} stroke="#eaf4f2" strokeWidth={2.6} opacity={0.5} strokeLinecap="round" />; })}
    </Svg>
  );
};
