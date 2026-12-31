import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Rumah isometrik: kerusi lif naik dan turun pada rel tangga, jam bandul, lampu dan tumbuhan. Ruang teks kiri atas. */
const P = (x: number, y: number, z = 0): [number, number] => [1040 + (x - y) * 0.72, 352 + (x + y) * 0.404 - z * 0.81];
const pt = (...a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, a, b, h, c}) => <g><path d={pt(P(x, y + b, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x, y + b, z + h))} fill={c[1]} /><path d={pt(P(x + a, y, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x + a, y, z + h))} fill={c[2]} /><path d={pt(P(x, y, z + h), P(x + a, y, z + h), P(x + a, y + b, z + h), P(x, y + b, z + h))} fill={c[0]} /></g>;
const N = 11, SX = 640, DX = 50, DZ = 34, SY = 0, SW = 170, S = (u: number) => u * u * (3 - 2 * u);
const wx = (x0: number, x1: number, z0: number, z1: number) => pt(P(x0, 0, z0), P(x1, 0, z0), P(x1, 0, z1), P(x0, 0, z1)), wy = (y0: number, y1: number, z0: number, z1: number) => pt(P(0, y0, z0), P(0, y1, z0), P(0, y1, z1), P(0, y0, z1));
export const D446StairLift: React.FC = () => {
  const t = useT(), u = t < 0.06 ? 0 : t < 0.46 ? S((t - 0.06) / 0.4) : t < 0.56 ? 1 : t < 0.96 ? 1 - S((t - 0.56) / 0.4) : 0, cx = SX - 30 - u * (N - 1) * DX, cz = 26 + u * (N - 1) * DZ, [kx, ky] = P(22, 560, 330), [lx, ly] = P(760, 480, 560);
  const RG: [string, string, string] = ['#d9956b', '#c07a50', '#a9643e'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#f6e4cc,#e9bf97)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="lg"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.75" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient></defs>
      <path d={pt(P(0, 0), P(820, 0), P(820, 760), P(0, 760))} fill="#7a3f24" opacity={0.25} transform="translate(0 54)" />
      <Box x={-24} y={-24} z={-30} a={844} b={784} h={30} c={['#c98a5c', '#9c5f3a', '#84492a']} />
      {Array.from({length: 13}, (_, i) => <path key={i} d={pt(P(0, i * 58.4), P(820, i * 58.4), P(820, i * 58.4 + 58.4), P(0, i * 58.4 + 58.4))} fill={i % 2 ? '#d39a6b' : '#c98f60'} />)}
      {/* dinding */}
      <path d={wx(0, 820, 0, 620)} fill="#4f8a72" /><path d={wy(0, 760, 0, 620)} fill="#3f7561" />{Array.from({length: 20}, (_, i) => <path key={i} d={pt(P(i * 41 + 8, 0, 60), P(i * 41 + 14, 0, 60), P(i * 41 + 14, 0, 612), P(i * 41 + 8, 0, 612))} fill="#5f9b82" />)}{Array.from({length: 18}, (_, i) => <path key={i} d={wy(i * 42 + 8, i * 42 + 14, 60, 612)} fill="#4a8470" />)}
      <path d={wx(0, 820, 0, 40)} fill="#fff3e0" /><path d={wy(0, 760, 0, 40)} fill="#ecd9bf" /><path d={pt(P(0, 0, 620), P(820, 0, 620), P(820, -24, 620), P(-24, -24, 620), P(-24, 760, 620), P(0, 760, 620))} fill="#fff3e0" />
      {/* tingkap */}
      <path d={wy(250, 480, 230, 480)} fill="#fff3e0" /><path d={wy(264, 466, 244, 466)} fill="#9fd4ea" /><path d={wy(264, 466, 244, 320)} fill="#8fcf8a" /><path d={wy(361, 369, 244, 466)} fill="#fff3e0" /><path d={wy(264, 466, 350, 358)} fill="#fff3e0" /><path d={pt(P(0, 264, 0), P(0, 466, 0), P(330, 540, 0), P(330, 330, 0))} fill="#ffe9b0" opacity={0.42 + 0.08 * wave(t, 1)} />
      {/* bingkai gambar atas tangga */}
      {[[430, 380, '#f4b860'], [560, 300, '#e98a72'], [690, 240, '#9fd4ea']].map(([x, z, c], i) => <g key={i}><path d={wx(x as number, (x as number) + 90, z as number, (z as number) + 110)} fill="#7a4327" /><path d={wx((x as number) + 9, (x as number) + 81, (z as number) + 9, (z as number) + 101)} fill={c as string} /><path d={pt(P((x as number) + 12, 0, (z as number) + 12), P((x as number) + 78, 0, (z as number) + 12), P((x as number) + 45, 0, (z as number) + 74))} fill="#fff" opacity={0.6} /></g>)}
      {/* pelantar atas & tangga */}
      <Box x={0} y={0} z={0} a={SX - (N - 1) * DX - 40} b={SW + 40} h={N * DZ} c={['#e2ad7f', '#fff3e0', '#e9d6bc']} />
      {Array.from({length: N}, (_, k) => N - 1 - k).map((i) => <g key={i}><Box x={SX - i * DX - DX} y={SY} z={0} a={DX} b={SW} h={(i + 1) * DZ - (i === N - 1 ? 0 : 0)} c={['#e2ad7f', '#fff3e0', '#fbe6ca']} /><path d={pt(P(SX - i * DX - DX, SY + 40, (i + 1) * DZ + 0.5), P(SX - i * DX, SY + 40, (i + 1) * DZ + 0.5), P(SX - i * DX, SY + 116, (i + 1) * DZ + 0.5), P(SX - i * DX - DX, SY + 116, (i + 1) * DZ + 0.5))} fill="#b8483a" /><path d={pt(P(SX - i * DX, SY + 40, i * DZ), P(SX - i * DX, SY + 116, i * DZ), P(SX - i * DX, SY + 116, (i + 1) * DZ), P(SX - i * DX, SY + 40, (i + 1) * DZ))} fill="#9c3a2e" /></g>)}
      {/* rel */}
      {(() => { const a = P(SX + 20, SW + 6, 22), b = P(SX - (N - 1) * DX - 44, SW + 6, 22 + (N - 0.4) * DZ); return <g strokeLinecap="round"><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#5b6a78" strokeWidth={24} /><path d={`M${a[0]} ${a[1] - 5}L${b[0]} ${b[1] - 5}`} stroke="#dfe7ee" strokeWidth={8} /></g>; })()}
      {/* kerusi lif */}
      <g><Box x={cx - 26} y={SW + 2} z={cz - 8} a={52} b={22} h={54} c={['#8b9aa8', '#5b6a78', '#46535f']} /><Box x={cx - 44} y={SW + 14} z={cz - 14} a={88} b={74} h={9} c={['#aab7c3', '#74838f', '#5b6a78']} /><Box x={cx - 48} y={SW + 10} z={cz + 46} a={96} b={92} h={20} c={['#f0a24c', '#cf7f2c', '#b0651c']} /><Box x={cx - 48} y={SW + 4} z={cz + 60} a={96} b={18} h={104} c={['#ffc27a', '#f0a24c', '#b0651c']} />{[-50, 38].map((q) => <Box key={q} x={cx + q} y={SW + 22} z={cz + 88} a={14} b={64} h={10} c={['#6b7a88', '#46535f', '#38434e']} />)}<path d={(() => { const [a, b] = P(cx, SW + 23, cz + 124); return `M${a} ${b + 16}C${a - 24} ${b - 2} ${a - 14} ${b - 22} ${a} ${b - 10}C${a + 14} ${b - 22} ${a + 24} ${b - 2} ${a} ${b + 16}Z`; })()} fill="#fff" transform="translate(0 0)" /></g>
      {/* ruang tamu */}
      <path d={pt(P(250, 390), P(700, 390), P(700, 700), P(250, 700))} fill="#e6d3b3" /><path d={pt(P(272, 410), P(678, 410), P(678, 680), P(272, 680))} fill="#b8483a" /><path d={pt(P(296, 432), P(654, 432), P(654, 658), P(296, 658))} fill="#e6d3b3" /><path d={pt(P(320, 454), P(630, 454), P(630, 636), P(320, 636))} fill="#4f8a72" />
      <Box x={90} y={560} a={150} b={150} h={62} c={['#e98a72', '#c9654e', '#ae4f3a']} /><Box x={80} y={550} a={40} b={170} h={150} c={['#f3a18b', '#d6735c', '#ae4f3a']} /><Box x={80} y={690} a={170} b={34} h={92} c={['#f3a18b', '#d6735c', '#ae4f3a']} /><Box x={80} y={540} a={170} b={30} h={92} c={['#f3a18b', '#d6735c', '#ae4f3a']} />
      <Box x={410} y={500} z={44} a={130} b={96} h={11} c={RG} />{[[414, 584], [524, 584], [524, 506]].map(([x, y], i) => <Box key={i} x={x} y={y} a={11} b={11} h={44} c={RG} />)}<Box x={440} y={530} z={55} a={56} b={38} h={11} c={['#9fd4ea', '#fff', '#dce7ee']} />
      {/* jam bandul */}
      <Box x={0} y={520} z={0} a={44} b={74} h={360} c={['#a86238', '#8c4d29', '#7a3f20']} /><path d={(() => { const f = (y: number, z: number) => P(44, y, z); return pt(f(532, 40), f(582, 40), f(582, 220), f(532, 220)); })()} fill="#2f1c12" />{(() => { const [a, b] = P(44, 557, 212), an = wave(t, 8) * 13; return <g transform={`translate(${a} ${b}) rotate(${an})`}><path d="M0 0V96" stroke="#f4c85e" strokeWidth={5} /><circle cy={102} r={13} fill="#f4c85e" /></g>; })()}{(() => { const [a, b] = P(44, 557, 290); return <g transform={`translate(${a} ${b}) matrix(0.72 -0.404 0 0.81 0 0)`}><circle r={33} fill="#fff8e6" stroke="#f4c85e" strokeWidth={6} /><path d={`M0 0V-22`} stroke="#3a2416" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 360})`} /><path d="M0 0L12 -8" stroke="#3a2416" strokeWidth={5} strokeLinecap="round" /></g>; })()}
      {/* pasu & lampu lantai */}
      {(() => { const [a, b] = P(740, 690, 60); return <g><Box x={710} y={660} a={62} b={62} h={60} c={['#5a3a28', '#fff3e0', '#e4cfb2']} />{[-60, -36, -12, 14, 40, 64].map((r, i) => <path key={i} transform={`translate(${a} ${b}) rotate(${r + wave(t, 2, i * 0.14) * 4})`} d="M0 0C-24 -40 -22 -110 0 -150C22 -110 24 -40 0 0Z" fill={i % 2 ? '#5fae7f' : '#3f8a63'} />)}</g>; })()}
      <g>{(() => { const [a, b] = P(300, 720, 0); return <g transform={`translate(${a} ${b})`}><circle cy={-258} r={170} fill="url(#lg)" opacity={0.85 + 0.12 * wave(t, 3)} /><ellipse rx={36} ry={16} fill="#5b3a26" /><path d="M0 0V-230" stroke="#5b3a26" strokeWidth={9} /><path d="M-52 -216H52L34 -300H-34Z" fill="#ffdf9a" /><path d="M10 -216H52L34 -300H14Z" fill="#f0c06a" /></g>; })()}</g>
      <path d={`M${kx} ${ky}`} /><path d={`M${lx} ${ly}`} />
    </svg></AbsoluteFill>
  );
};
