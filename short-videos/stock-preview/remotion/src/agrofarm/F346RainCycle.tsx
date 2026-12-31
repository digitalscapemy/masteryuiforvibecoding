import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Mobile kertas 3D: gelang kayu berputar perlahan dengan awan, hujan, gunung, sungai, pokok dan matahari tergantung. */
const CX = 1190, CY = 250, RX = 520, RY = 74;
const side = (h: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.round(Math.min(255, parseInt(h.slice(i, i + 2), 16) * k))).join(',')})`;
/** Kepingan kertas tebal: salinan sisi digeser mengikut arah putaran, muka di depan. */
const Card: React.FC<{d: string; f: string; dx: number; sh?: number; children?: React.ReactNode}> = ({d, f, dx, sh = 1, children}) => (
  <g>{[1, 0.75, 0.5, 0.25].map((k) => <path key={k} d={d} fill={side(f, 0.66 * sh)} transform={`translate(${dx * k} ${3 * k})`} />)}<path d={d} fill={side(f, sh)} />{children}</g>
);
type It = {k: string; a: number; L: number};
const IT: It[] = [{k: 'sun', a: 0, L: 210}, {k: 'cloud', a: 1 / 6, L: 290}, {k: 'mount', a: 2 / 6, L: 440}, {k: 'cloud', a: 3 / 6, L: 180}, {k: 'river', a: 4 / 6, L: 480}, {k: 'tree', a: 5 / 6, L: 390}];
export const F346RainCycle: React.FC = () => {
  const t = useT();
  const items = IT.map((it, i) => { const q = TAU * (it.a + t); return {...it, i, x: CX + Math.cos(q) * RX, y: CY + Math.sin(q) * RY, z: Math.sin(q), c: Math.cos(q)}; }).sort((a, b) => a.z - b.z);
  const draw = (o: (typeof items)[number]) => {
    const sw = wave(t, 2, o.i * 0.17) * 3, s = 0.86 + 0.2 * o.z, spin = wave(t, 1, o.i * 0.21) * 0.32, sx = Math.cos(spin), dx = 16 * Math.sin(spin) + 9, sh = 0.86 + 0.14 * o.z, L = o.L + wave(t, 2, o.i * 0.29) * 6;
    return (
      <g key={o.i} transform={`translate(${o.x} ${o.y}) rotate(${sw}) scale(${s})`}>
        <path d={`M0 0V${L}`} stroke="#8b7a66" strokeWidth={3.4} /><circle cx={0} cy={L} r={7} fill="#8b7a66" />
        <g transform={`translate(0 ${L}) scale(${sx} 1)`}>
          {o.k === 'sun' && <g transform="translate(0 100)"><g transform={`rotate(${t * 360 / 12 * 2})`}>{Array.from({length: 12}, (_, k) => <path key={k} transform={`rotate(${k * 30})`} d="M-17 -72L0 -112L17 -72Z" fill={side(k % 2 ? '#f6b73c' : '#f08a3c', sh)} />)}</g><Card d="M-72 0A72 72 0 1 1 72 0A72 72 0 1 1 -72 0Z" f="#ffd25e" dx={dx} sh={sh}><circle r={50} fill="none" stroke="#fff3c4" strokeWidth={6} opacity={0.7} /></Card></g>}
          {o.k === 'cloud' && <g><Card d="M-140 96C-176 92 -176 38 -134 34C-134 -20 -66 -36 -36 4C-10 -42 74 -30 76 24C122 14 158 60 128 94C112 104 -120 104 -140 96Z" f={o.i === 1 ? '#cfe0ea' : '#ffffff'} dx={dx} sh={sh}><path d="M-104 62C-84 34 -44 38 -34 62M6 46C22 18 64 22 72 50" stroke={o.i === 1 ? '#9fbccd' : '#d6e2e8'} strokeWidth={8} fill="none" strokeLinecap="round" /></Card>
            {/* hujan kertas pada benang */}
            {[-96, -48, 0, 48, 96].map((x, k) => <g key={k}><path d={`M${x} 98V${o.i === 1 ? 300 : 210}`} stroke="#b9c7cf" strokeWidth={2.4} />{Array.from({length: o.i === 1 ? 4 : 2}, (_, q) => { const n = o.i === 1 ? 4 : 2, u = (q / n + t * 2 + k * 0.23) % 1, y = 112 + u * (o.i === 1 ? 190 : 100); return <path key={q} transform={`translate(${x} ${y}) scale(${Math.min(1, u * 6, (1 - u) * 6)})`} d="M0 -20C8 -4 15 2 15 11A15 15 0 0 1 -15 11C-15 2 -8 -4 0 -20Z" fill={side(q % 2 ? '#4f9fd0' : '#2f7fb8', sh)} />; })}</g>)}</g>}
          {o.k === 'mount' && <g transform="translate(-48 0)"><Card d="M-170 196L-56 26L-6 88L48 0L176 196Z" f="#6f9a86" dx={dx} sh={sh}><path d="M48 0L88 62L62 76L44 58L26 72L10 62Z" fill="#fffaf0" /><path d="M-56 26L-24 66L-46 78L-62 66L-84 72Z" fill="#fffaf0" /><path d="M48 0L176 196H86Z" fill="#4f7a69" opacity={0.55} /><path d="M-130 196C-100 160 -40 156 0 180C40 150 110 160 146 196Z" fill="#8fbf7a" /></Card></g>}
          {o.k === 'tree' && <g><Card d="M-16 206V110H16V206Z" f="#a8704a" dx={dx} sh={sh} /><Card d="M0 -4C66 -4 104 40 92 84C104 128 44 150 0 136C-44 150 -104 128 -92 84C-104 40 -66 -4 0 -4Z" f="#5fa05a" dx={dx} sh={sh}><path d="M-54 66C-40 36 -8 30 12 40M-30 104C-6 84 34 88 50 102" stroke="#a9d484" strokeWidth={9} fill="none" strokeLinecap="round" />{[[-44, 88], [30, 60], [52, 112], [-8, 72]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={11} fill="#ee6f4c" />)}</Card><Card d="M-94 204C-50 190 50 190 94 204V222H-94Z" f="#8fbf7a" dx={dx} sh={sh} /></g>}
          {o.k === 'river' && <g>{[0, 1, 2].map((j) => { const p = ((t * (2 + j)) % 1) * 72; return <g key={j} transform={`translate(0 ${j * 42})`}><clipPath id={`rv${j}`}><rect x={-170} y={-10} width={360} height={80} rx={22} /></clipPath><g clipPath={`url(#rv${j})`}><Card d={`M${-320 + p} 24` + Array.from({length: 10}, () => 'q18 -30 36 0t36 0').join('') + 'V70H-330Z'} f={['#9fd0e6', '#5fafd6', '#2f7fb8'][j]} dx={dx * 0.7} sh={sh} /></g></g>; })}<g transform={`translate(${wave(t, 1) * 80} ${36 + wave(t, 2) * 9}) scale(${Math.max(-1, Math.min(1, Math.cos(TAU * t) * 5)).toFixed(3)} 1)`}><Card d="M52 0C30 -26 -10 -26 -34 -6L-62 -24V24L-34 6C-10 26 30 26 52 0Z" f="#ee6f4c" dx={5} sh={sh}><circle cx={30} cy={-5} r={5} fill="#3a2a22" /></Card></g></g>}
        </g>
      </g>
    );
  };
  const ring = (a: number, b: number, w: number, c: string, dy = 0) => <path d={`M${Array.from({length: 41}, (_, i) => { const q = a + ((b - a) * i) / 40; return `${(CX + Math.cos(q) * RX).toFixed(1)} ${(CY + Math.sin(q) * RY + dy).toFixed(1)}`; }).join('L')}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3ead9'}}>
      <defs>
        <radialGradient id="bg" cx="0.3" cy="0.3" r="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.6" stopColor="#f1e4cd" /><stop offset="1" stopColor="#d6c0a0" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#7a5f40" stopOpacity="0.32" /><stop offset="1" stopColor="#7a5f40" stopOpacity="0" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2cfae" /><stop offset="1" stopColor="#cdb48c" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <path d="M0 985C500 972 1400 972 1920 985V1080H0Z" fill="url(#fl)" />
      {/* bayang di dinding */}
      {items.map((o) => <ellipse key={o.i} cx={o.x + 150} cy={o.y + o.L + 190} rx={190} ry={140} fill="url(#sh)" opacity={0.55} />)}
      {items.map((o) => <ellipse key={`f${o.i}`} cx={o.x} cy={1020 + o.z * 26} rx={150 + o.z * 24} ry={17} fill="url(#sh)" />)}
      {/* tali utama */}
      <path d={`M${CX} -20V70`} stroke="#8b7a66" strokeWidth={6} />
      {Array.from({length: 3}, (_, i) => { const q = TAU * (i / 3 + t) + 0.5; return Math.sin(q) < 0 ? <path key={i} d={`M${CX} 70L${CX + Math.cos(q) * RX} ${CY + Math.sin(q) * RY}`} stroke="#a8977f" strokeWidth={3.4} /> : null; })}
      {ring(Math.PI, TAU, 25, '#9a6b3f', 5)}{ring(Math.PI, TAU, 17, '#c99762')}
      {items.filter((o) => o.z < 0).map(draw)}
      {ring(0, Math.PI, 28, '#9a6b3f', 6)}{ring(0, Math.PI, 20, '#dcae78')}{ring(0.25, 1.5, 5, '#f6dcb2', -5)}
      {Array.from({length: 3}, (_, i) => { const q = TAU * (i / 3 + t) + 0.5; return Math.sin(q) >= 0 ? <path key={i} d={`M${CX} 70L${CX + Math.cos(q) * RX} ${CY + Math.sin(q) * RY}`} stroke="#a8977f" strokeWidth={3.8} /> : null; })}
      <circle cx={CX} cy={70} r={18} fill="#c99762" /><circle cx={CX - 5} cy={64} r={6} fill="#f6dcb2" />
      {items.filter((o) => o.z >= 0).map(draw)}
    </svg>
  );
};
void H;
