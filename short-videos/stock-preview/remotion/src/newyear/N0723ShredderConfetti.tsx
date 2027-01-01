import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(723);
const CF = Array.from({length: 170}, () => [r(), r() * 2 - 1, r(), Math.floor(r() * 6), 10 + r() * 16]);
const C = ['#ff5d73', '#ffcb3d', '#3cc9a7', '#4d8dff', '#a06bff', '#ff8f3f'];
/** Mesin pencincang menukar pelan lama menjadi confetti berwarna-warni. */
export const N0723ShredderConfetti: React.FC = () => {
  const t = useT();
  const v = md(t * 4), sh = wave(t, 60) * 2.5, py = -520 + v * 640;
  const draw = (c: CanvasRenderingContext2D) => { CF.forEach(([p, s, k, q, z]) => { const u = md(p + t * 2), x = 960 + s * (150 + u * 560) + Math.sin(u * 12 + k * 6) * 24, y = 668 + u * 90 - Math.sin(Math.min(1, u * 2.4) * Math.PI) * 60 + u * u * 400; c.save(); c.globalAlpha = Math.min(1, u * 14, (1 - u) * 10); c.translate(x, y); c.rotate(k * 6 + u * 9); c.scale(1, Math.cos(u * 22 + k * 7)); c.fillStyle = C[q]; if (q % 3 === 2) { c.beginPath(); c.arc(0, 0, z * 0.6, 0, TAU); c.fill(); } else c.fillRect(-z / 2, -z * 0.9, z, z * 1.8); c.restore(); }); };
  return (
    <AbsoluteFill style={{background: '#e6ebef'}}>
<svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f8fa" /><stop offset="1" stopColor="#d5dde4" /></linearGradient></defs><rect width={W} height={H} fill="url(#g)" /><rect y={960} width={W} height={120} fill="#b9c5cf" /><rect x={120} y={140} width={300} height={360} rx={12} fill="#fff" stroke="#c4cfd8" strokeWidth={9} /><path d="M170 420V330M230 420V290M290 420V350M350 420V240" stroke="#c4cfd8" strokeWidth={30} /><path d="M1500 300H1830M1500 500H1830" stroke="#c4cfd8" strokeWidth={17} />{[1520, 1570, 1612, 1670, 1720].map((x, i) => <rect key={x} x={x} y={300 - [130, 150, 120, 140, 110][i]} width={36} height={[130, 150, 120, 140, 110][i]} fill={['#9fb2c2', '#b7c6d2', '#8ba1b3'][i % 3]} />)}<path d="M1560 500v-70h90v70zM1700 500q-6 -90 40 -130q46 40 40 130z" fill="#a9bac8" />{Array.from({length: 46}, (_, i) => <rect key={i} x={560 + (i * 173) % 800} y={966 + (i * 31) % 70} width={24} height={13} rx={3} fill={C[i % 6]} transform={`rotate(${(i * 47) % 60 - 30} ${560 + (i * 173) % 800} ${970 + (i * 31) % 70})`} />)}</svg>
<Cv draw={draw} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<clipPath id="c"><rect x={0} y={-40} width={W} height={462} /></clipPath><g clipPath="url(#c)">{[0, 1].map((k) => <g key={k} transform={`translate(${960 + sh * (k ? 0 : 1)} ${py + k * 640}) rotate(${k ? 0 : sh * 0.2})`}><rect x={-190} y={-220} width={380} height={600} fill="#8fa0ae" opacity={0.3} transform="translate(8 8)" /><rect x={-190} y={-220} width={380} height={600} fill="#fffef8" /><rect x={-150} y={-180} width={180} height={22} rx={11} fill="#5d7082" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-150} y={-130 + i * 32} width={[300, 260, 290, 200, 270][i]} height={11} rx={5} fill="#c4cfd8" />)}<path d="M-150 70L-90 120L-30 100L40 190L90 170L150 260" stroke="#ff5d73" strokeWidth={10} fill="none" strokeLinejoin="round" /><path d="M-150 50V290H160" stroke="#9fb2c2" strokeWidth={6} fill="none" /></g>)}</g>
<g transform={`translate(${sh} 0)`}><path d="M560 400H1360Q1400 400 1400 440V640Q1400 690 1350 690H570Q520 690 520 640V440Q520 400 560 400Z" fill="#3a4a5a" /><path d="M560 400H1360Q1400 400 1400 440V470H520V440Q520 400 560 400Z" fill="#54687c" /><rect x={720} y={408} width={480} height={28} rx={14} fill="#141c24" /><rect x={600} y={660} width={720} height={34} rx={14} fill="#141c24" />{Array.from({length: 22}, (_, i) => <rect key={i} x={612 + i * 32} y={668 + (i % 2 ? 1 : -1) * wave(t, 30) * 4} width={20} height={18} rx={4} fill="#9fb2c2" />)}<circle cx={1310} cy={560} r={34} fill="#3cc9a7" /><circle cx={1310} cy={560} r={34} fill="#fff" opacity={0.25 + 0.25 * wave(t, 6)} /><path d="M1310 540V562M1296 548A20 20 0 1 0 1324 548" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><rect x={580} y={520} width={220} height={80} rx={18} fill="#2b3946" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={602 + i * 38} y={560 - 22 * Math.abs(wave(t, 9, i * 0.17))} width={22} height={18 + 22 * Math.abs(wave(t, 9, i * 0.17))} rx={6} fill={C[i]} />)}</g></svg>
    </AbsoluteFill>
  );
};
