import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Trak makanan iftar, isometrik pastel atas kepingan jalan terapung; awning, wap, lampu berlari dan papan bulan berpusing. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const OX = 1180, OY = 610, C = 0.866;
const I = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * C, OY + (x + y) * 0.5 - z];
const P = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; a: string; b: string; c: string}> = ({x, y, z, w, d, h, a, b, c}) => (
  <g><polygon points={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={b} /><polygon points={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c} /><polygon points={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={a} /></g>
);
const Tree: React.FC<{x: number; y: number; t: number; ph: number; s?: number}> = ({x, y, t, ph, s = 1}) => {
  const [a, b] = I(x, y);
  return <g transform={`translate(${a} ${b}) scale(${s})`}><ellipse cx={-26} cy={10} rx={66} ry={26} fill="#4f8f86" opacity={0.35} /><path d="M-7 0L-5 -90H5L7 0Z" fill="#a9694a" />{[[-18, -110, 48], [22, -122, 44], [0, -160, 46]].map(([p, q, r], i) => <g key={i} transform={`translate(${p + wave(t, 1, ph + i * 0.1) * 3} ${q})`}><circle r={r} fill="#4fa58a" /><circle cx={-r * 0.22} cy={-r * 0.25} r={r * 0.72} fill="#6dc09d" /><circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.36} fill="#97d9b3" /></g>)}</g>;
};
const Wheel: React.FC<{x: number; y: number}> = ({x, y}) => { const [a, b] = I(x, y, 40); return <g transform={`matrix(0.866 0.5 0 1 ${a} ${b})`}><circle r={44} fill="#3c3a52" /><circle r={26} fill="#f2e6d8" /><circle r={11} fill="#f08a6c" />{N(5, (i) => <circle key={i} cx={Math.cos(i / 5 * TAU) * 18} cy={Math.sin(i / 5 * TAU) * 18} r={3} fill="#3c3a52" />)}</g>; };

export const M356FoodTruck: React.FC = () => {
  const t = useT(), Y = 110; // muka hadapan trak: y = Y
  const face = (x: number, z: number) => I(x, Y, z);
  const spin = Math.cos(TAU * t * 2), [sx, sy] = I(-30, 0, 470), flo = wave(t, 1) * 6;
  const AW = 9, aw = (i: number, k: number) => { const x = -235 + (i / AW) * 330, f = wave(t, 3, i / 6) * 9 + wave(t, 1) * 10; return k ? I(x, Y + 105, 236 + f) : I(x, Y, 322); };
  return (
    <AbsoluteFill style={{background: '#ffd9c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6d2" /><stop offset="1" stopColor="#ffbfa6" /></linearGradient><radialGradient id="w"><stop offset="0" stopColor="#fff1b8" stopOpacity="0.85" /><stop offset="1" stopColor="#fff1b8" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        {N(5, (i) => <path key={i} d={`M${-200 + i * 520} 1080L${240 + i * 520} 0H${420 + i * 520}L${-20 + i * 520} 1080Z`} fill="#fff" opacity={0.09} />)}
        <g transform={`translate(190 ${92 + flo}) scale(0.84)`}>
          <ellipse cx={1140} cy={1010 - flo * 1.6} rx={560} ry={46} fill="#e08f7c" opacity={0.35 - flo * 0.008} />
          <Box x={-440} y={-330} z={-56} w={860} d={760} h={56} a="#8fd0ba" b="#5fae9c" c="#4a9488" /><Box x={-440} y={-330} z={-84} w={860} d={760} h={28} a="#c99a78" b="#d9a57e" c="#b98262" />
          <polygon points={P([I(-440, -150), I(420, -150), I(420, 170), I(-440, 170)])} fill="#6f7391" /><polygon points={P([I(-440, 170), I(420, 170), I(420, 196), I(-440, 196)])} fill="#fff0dc" /><polygon points={P([I(-440, -176), I(420, -176), I(420, -150), I(-440, -150)])} fill="#fff0dc" />
          {N(6, (i) => <polygon key={i} points={P([I(-420 + i * 146, -120), I(-350 + i * 146, -120), I(-350 + i * 146, -108), I(-420 + i * 146, -108)])} fill="#ffe9b8" />)}
          {N(30, (i) => { const [x, y] = I(-420 + (i * 137) % 820, 214 + (i * 71) % 200); return <path key={i} d={`M${x} ${y}l${-4 + wave(t, 2, i * 0.1) * 2} -12M${x + 5} ${y}l${4 + wave(t, 2, i * 0.1) * 2} -14`} stroke="#5fae9c" strokeWidth={3} strokeLinecap="round" />; })}
          <Tree x={-380} y={-260} t={t} ph={0} /><Tree x={-170} y={-270} t={t} ph={0.3} s={0.8} /><Tree x={330} y={-270} t={t} ph={0.6} s={1.05} />
          {/* trak */}
          <polygon points={P([I(-290, -90), I(300, -90), I(300, 150), I(-290, 150)])} fill="#3d3f5e" opacity={0.45} />
          <Wheel x={190} y={-60} />
          <Box x={-270} y={-90} z={42} w={400} d={200} h={330} a="#fff6e6" b="#ff9d84" c="#e67c6b" /><polygon points={P([face(-270, 42), face(130, 42), face(130, 120), face(-270, 120)])} fill="#5bb8a6" /><polygon points={P([face(-270, 120), face(130, 120), face(130, 130), face(-270, 130)])} fill="#fff6e6" />
          <Box x={130} y={-84} z={42} w={150} d={188} h={130} a="#ffb39c" b="#ff9d84" c="#e67c6b" />
          <polygon points={P([I(130, -84, 172), I(230, -84, 172), I(150, -84, 300), I(130, -84, 300)])} fill="#d96f60" /><polygon points={P([I(130, 104, 172), I(236, 104, 172), I(160, 104, 300), I(130, 104, 300)])} fill="#ff9d84" /><polygon points={P([I(142, 104, 184), I(214, 104, 184), I(158, 104, 284), I(142, 104, 284)])} fill="#bfeaf0" /><polygon points={P([I(236, -84, 172), I(236, 104, 172), I(160, 104, 300), I(160, -84, 300)])} fill="#a9dfe8" /><polygon points={P([I(224, -40, 190), I(224, 10, 190), I(170, 10, 282), I(170, -40, 282)])} fill="#fff" opacity={0.5} /><polygon points={P([I(120, -84, 300), I(164, -84, 300), I(164, 104, 300), I(120, 104, 300)])} fill="#ffc7b2" />
          {[-58, 74].map((y) => { const [a, b] = I(281, y, 98); return <g key={y}><circle cx={a} cy={b} r={74} fill="url(#w)" opacity={0.7 + 0.2 * wave(t, 2)} /><ellipse cx={a} cy={b} rx={15} ry={19} fill="#fffbe0" stroke="#fff6e6" strokeWidth={5} /></g>; })}<polygon points={P([I(282, -84, 42), I(282, 104, 42), I(282, 104, 62), I(282, -84, 62)])} fill="#fff6e6" />
          <Wheel x={-180} y={112} /><Wheel x={196} y={106} />
          {/* kaunter */}
          <polygon points={P([face(-226, 176), face(86, 176), face(86, 318), face(-226, 318)])} fill="#7c4a52" /><polygon points={P([face(-226, 176), face(86, 176), face(86, 318), face(-226, 318)])} fill="#ffd27c" opacity={0.75 + 0.15 * wave(t, 1)} />
          <polygon points={P([face(-226, 250), face(86, 250), face(86, 257), face(-226, 257)])} fill="#a9694a" />{N(9, (i) => { const [a, b] = face(-208 + i * 33, 257); return <g key={i} transform={`translate(${a} ${b})`}><path d={i % 3 ? 'M-9 0V-22H9V0Z' : 'M-12 0Q-14 -20 0 -20Q14 -20 12 0Z'} fill={['#5bb8a6', '#e0645a', '#fff6e6'][i % 3]} /></g>; })}
          <Box x={-240} y={Y} z={164} w={340} d={52} h={12} a="#fff6e6" b="#e8cdb0" c="#d1b192" />
          {N(5, (i) => { const [a, b] = I(-206 + i * 66, Y + 28, 176); return <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={24} ry={12} fill="#fff" /><ellipse cy={-3} rx={18} ry={8} fill={['#e0645a', '#f2b04c', '#7cb86a', '#c46a4a', '#f4d06a'][i]} /><circle cx={-6} cy={-7} r={6} fill={['#f08a6c', '#ffd27c', '#a6d98a', '#e39a6a', '#fff1b8'][i]} /><circle cx={6} cy={-6} r={6} fill={['#c94a4a', '#e39a3c', '#5f9c55', '#a9553a', '#e3b04c'][i]} />
            {N(3, (k) => { const u = (t * 2 + k / 3 + i * 0.23) % 1; return <path key={k} d={`M${Math.sin(u * 7 + i) * 8} ${-18 - u * 70}q-12 -12 0 -24t0 -24`} stroke="#fff" strokeWidth={7 * (1 - u * 0.5)} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin(u * Math.PI)} />; })}</g>; })}
          {N(AW, (i) => <g key={i}><polygon points={P([aw(i, 0), aw(i + 1, 0), aw(i + 1, 1), aw(i, 1)])} fill={i % 2 ? '#fff6e6' : '#e0645a'} /><path d={`M${aw(i, 1).join(' ')}L${aw(i + 1, 1).join(' ')}l0 18q-${(aw(i + 1, 1)[0] - aw(i, 1)[0]) / 2} ${8} -${aw(i + 1, 1)[0] - aw(i, 1)[0]} ${aw(i, 1)[1] - aw(i + 1, 1)[1]}Z`} fill={i % 2 ? '#e8d5bf' : '#c24d4a'} /></g>)}
          {[-235, 95].map((x) => <path key={x} d={`M${I(x, Y, 210).join(' ')}L${I(x, Y + 105, 238).join(' ')}`} stroke="#8a6a70" strokeWidth={4} />)}
          {N(22, (i) => { const u = i / 21, [a, b] = u < 0.72 ? face(-268 + (u / 0.72) * 398, 352) : I(130, Y - ((u - 0.72) / 0.28) * 196, 352), o = 0.35 + 0.65 * Math.max(0, wave(t, 4, -i / 7)); return <g key={i}><circle cx={a} cy={b} r={20} fill="url(#w)" opacity={o} /><circle cx={a} cy={b} r={7} fill={i % 2 ? '#fff9d8' : '#ffd05c'} opacity={0.5 + 0.5 * o} /></g>; })}
          {/* bumbung: cerobong + papan bulan berpusing */}
          <Box x={-220} y={-50} z={372} w={60} d={60} h={40} a="#d7dbe4" b="#b8bdd0" c="#989eb8" />{N(5, (k) => { const u = (t * 2 + k / 5) % 1, [a, b] = I(-190, -20, 420); return <circle key={k} cx={a + Math.sin(u * 5) * 16 - u * 40} cy={b - u * 170} r={14 + u * 34} fill="#fff" opacity={0.6 * Math.sin(u * Math.PI)} />; })}
          <path d={`M${sx} ${sy + 100}V${sy + 60}`} stroke="#8a6a70" strokeWidth={10} /><ellipse cx={sx} cy={sy + 100} rx={34} ry={15} fill="#8a6a70" />
          <g transform={`translate(${sx} ${sy}) scale(${Math.abs(spin) < 0.05 ? 0.05 : spin} 1)`}><circle r={74} fill="#5bb8a6" /><circle r={74} fill="none" stroke="#fff6e6" strokeWidth={8} /><path transform="translate(-4 0) scale(0.46) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffe08a" /><path transform="translate(22 -8)" d="M0 -17L5 -5L17 -5L8 3L11 15L0 8L-11 15L-8 3L-17 -5L-5 -5Z" fill="#ffe08a" /></g>
          {/* meja dan bangku */}
          {[[-300, 330], [-40, 350]].map(([x, y], i) => <g key={i}><Box x={x - 90} y={y - 14} z={0} w={34} d={34} h={34} a="#ffd27c" b="#e8a95a" c="#cf8c46" /><Box x={x + 50} y={y - 14} z={0} w={34} d={34} h={34} a="#ffd27c" b="#e8a95a" c="#cf8c46" /><Box x={x - 10} y={y - 4} z={0} w={14} d={14} h={62} a="#8a6a70" b="#8a6a70" c="#6d525c" /><Box x={x - 46} y={y - 42} z={62} w={88} d={88} h={9} a="#fff6e6" b="#e8cdb0" c="#d1b192" />{(() => { const [a, b] = I(x, y, 72); return <g transform={`translate(${a} ${b})`}><ellipse cx={-22} rx={15} ry={8} fill="#e0645a" /><path d="M10 2V-22H30V2Q20 8 10 2Z" fill="#fff" opacity={0.8} /><path d="M12 2V-12H28V2Q20 7 12 2Z" fill="#f08a9c" /></g>; })()}</g>)}
          {(() => { const [a, b] = I(330, 330); return <g transform={`translate(${a} ${b})`}><path d="M-5 0V-250Q0 -276 34 -276" stroke="#6f7391" strokeWidth={9} fill="none" /><g transform={`translate(34 -276) rotate(${wave(t, 2) * 7})`}><circle cy={40} r={86} fill="url(#w)" /><path d="M0 0V10M-14 12H14L24 38L12 66H-12L-24 38Z" fill="#fff3bd" stroke="#e0645a" strokeWidth={5} /></g></g>; })()}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
