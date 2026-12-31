import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Vektor rata: helaian carta tanpa henti masuk mesin pericih, keluar sebagai jalur yang beralun ke dalam tong. */
const CX = 1210, PW = 560, PER = 760, MY = 560, NS = 14, SW = PW / NS, r = mulberry32(142);
const G = [[0, 60], [70, 100], [120, 60], [190, 180], [260, 140], [330, 300], [400, 260], [470, 420], [560, 500]];
const CUR = Array.from({length: 46}, () => ({x: CX - 270 + r() * 540, y: 985 + r() * 50, a: r() * 360, s: 20 + r() * 26, c: r() > 0.7 ? '#e5483f' : '#fffaf0'}));
const Sheet: React.FC<{id: string}> = ({id}) => (
  <g id={id}>
    <rect width={PW} height={PER} fill="#fffaf0" /><rect y={PER - 8} width={PW} height={8} fill="#d8cfbb" />
    <rect x={44} y={40} width={210} height={22} rx={11} fill="#33373f" /><rect x={44} y={78} width={320} height={12} rx={6} fill="#b8b0a0" />
    <g transform="translate(0 110)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M44 ${60 + i * 100}H${PW - 44}`} stroke="#e2d9c6" strokeWidth={4} />)}<path d={'M' + G.map((p) => `${44 + p[0] * 0.84} ${p[1]}`).join('L') + `V520H44Z`} fill="#f7b9a8" opacity={0.6} /><path d={'M' + G.map((p) => `${44 + p[0] * 0.84} ${p[1]}`).join('L')} fill="none" stroke="#e5483f" strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" />{G.map((p, i) => <circle key={i} cx={44 + p[0] * 0.84} cy={p[1]} r={12} fill="#fffaf0" stroke="#e5483f" strokeWidth={7} />)}</g>
    {[0, 1, 2].map((i) => <rect key={i} x={44 + i * 164} y={662} width={140} height={50} rx={8} fill={['#ffcf4d', '#4a505c', '#b8b0a0'][i]} />)}
  </g>
);
export const W042ChartShredder: React.FC = () => {
  const t = useT(), sc = t * PER * 2, off = sc % PER, vib = 2.4 * wave(t, 75);
  return (
    <AbsoluteFill style={{background: '#ffc93f'}}>
      <svg width={W} height={H}>
        <defs>
          <Sheet id="w42s" /><clipPath id="w42b"><rect x={CX - 296} y={700} width={592} height={332} rx={20} /></clipPath>
          <clipPath id="w42u"><rect x={CX - PW / 2} y={-10} width={PW} height={MY + 10} /></clipPath>
        </defs>
        <circle cx={CX} cy={520} r={640} fill="#ffd666" /><path d={`M0 940H1920V1080H0Z`} fill="#f0a92a" />
        <g opacity={0.5}><rect x={110} y={880} width={360} height={16} rx={8} fill="#e39a1d" /><rect x={170} y={912} width={250} height={12} rx={6} fill="#e39a1d" /></g>
        <path d={`M${CX - 330} 1062H${CX + 700}L${CX + 380} 760Z`} fill="#c98412" opacity={0.35} />
        <g clipPath="url(#w42u)">{[-1, 0, 1].map((k) => <use key={k} href="#w42s" x={CX - PW / 2} y={off + k * PER - 200} />)}<rect x={CX - PW / 2} y={MY - 90} width={PW} height={90} fill="#33373f" opacity={0.12} /></g>
        <rect x={CX - 330} y={700} width={660} height={370} rx={26} fill="#4a505c" /><rect x={CX - 300} y={716} width={600} height={340} rx={16} fill="#2b2f37" />
        <g clipPath="url(#w42b)">{Array.from({length: NS}, (_, i) => {
          const L = 330, x0 = CX - PW / 2 + (i + 0.5) * SW, Y0 = MY + 120; // jalur beralun, corak ikut kertas yang turun
          const P = (y: number) => { const u = (y - Y0) / L; return `${(x0 + 30 * u * wave(t, 6, i * 0.19 - u * 0.6) + (i - 6.5) * 4 * u).toFixed(1)} ${y.toFixed(1)}`; }, seg = (y: number, h: number) => 'M' + Array.from({length: 7}, (_, k) => P(Math.max(Y0, Math.min(Y0 + L, y + (h * k) / 6)))).join('L');
          const gx = (i + 0.5) * SW; let q = 0; while (q < G.length - 2 && 44 + G[q + 1][0] * 0.84 < gx) q++; const A = G[q], B = G[q + 1], gy = 110 + A[1] + (B[1] - A[1]) * Math.max(0, Math.min(1, (gx - 44 - A[0] * 0.84) / ((B[0] - A[0]) * 0.84)));
          const on = (src: number) => ((src + off - 200 - Y0) % PER + PER) % PER + Y0, ry = on(gy), ky = on(687);
          return <g key={i} fill="none" strokeWidth={SW - 9}><path d={'M' + Array.from({length: 15}, (_, k) => P(Y0 + (L * k) / 14)).join('L')} stroke={i % 2 ? '#fffaf0' : '#e9dfc9'} />{ry < Y0 + L && <path d={seg(ry - 22, 44)} stroke="#e5483f" />}{ky < Y0 + L && <path d={seg(ky - 25, 50)} stroke={['#ffcf4d', '#4a505c', '#b8b0a0'][Math.min(2, Math.floor(i / 4.7))]} />}</g>;
        })}</g>
        <g clipPath="url(#w42b)">{CUR.map((c, i) => <path key={i} transform={`translate(${c.x + 3 * wave(t, 3, i * 0.13)} ${c.y + 2 * wave(t, 5, i * 0.31)}) rotate(${c.a})`} d={`M${-c.s} 0q${c.s * 0.5} -16 ${c.s} 0t${c.s} 0`} stroke={c.c} strokeWidth={13} fill="none" />)}</g>
        <path d={`M${CX - 330} 700H${CX + 330}V1044a26 26 0 0 1 -26 26H${CX - 304}a26 26 0 0 1 -26 -26ZM${CX - 292} 716V1010a22 22 0 0 0 22 22H${CX + 270}a22 22 0 0 0 22 -22V716Z`} fill="#4a505c" fillRule="evenodd" />
        <g transform={`translate(${vib} 0)`}>
          <path d={`M${CX - 390} ${MY - 20}a34 34 0 0 1 34 -34H${CX + 356}a34 34 0 0 1 34 34V${MY + 100}a34 34 0 0 1 -34 34H${CX - 356}a34 34 0 0 1 -34 -34Z`} fill="#33373f" /><rect x={CX - PW / 2 - 18} y={MY - 40} width={PW + 36} height={24} rx={12} fill="#14161a" /><path d={`M${CX - 350} ${MY - 36}H${CX - 310}`} stroke="#6a717f" strokeWidth={9} strokeLinecap="round" />
          {Array.from({length: 12}, (_, i) => { const x = CX - 250 + i * 34; return <circle key={i} cx={x} cy={MY + 40} r={12} fill={((i - Math.floor(t * 60 + 1e-6)) % 12 + 12) % 12 < 4 ? '#ffcf4d' : '#565d6a'} />; })}
          <circle cx={CX + 280} cy={MY + 40} r={36} fill="#e5483f" /><circle cx={CX + 280} cy={MY + 40} r={24} fill="none" stroke="#fffaf0" strokeWidth={6} strokeDasharray="112 39" transform={`rotate(-60 ${CX + 280} ${MY + 40})`} /><path d={`M${CX + 280} ${MY + 10}v24`} stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" />
          <rect x={CX - 300} y={MY + 108} width={600} height={12} rx={6} fill="#14161a" />
        </g>
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${CX + s * (430 + i * 34)} ${MY + 8}q${s * 22} 36 0 ${72}`} stroke="#33373f" strokeWidth={10} strokeLinecap="round" fill="none" opacity={(0.5 + 0.5 * wave(t, 15, -i * 0.2)) * (0.8 - i * 0.22)} />))}
      </svg>
    </AbsoluteFill>
  );
};
