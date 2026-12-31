import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kawanan ikan kuning berenang dalam laluan bintang lapan penjuru di atas terumbu Laut Merah. */
const CX = 960, CY = 480, R = 400, N = 8 * 112;
const V = Array.from({length: 8}, (_, i) => { const a = ((i * 3) % 8) * (TAU / 8) - TAU / 16; return [R * Math.cos(a), R * Math.sin(a)]; });
const path = (s: number): [number, number, number] => {
  const x = (((s % 1) + 1) % 1) * 8, i = Math.floor(x), f = x - i, a = V[i], b = V[(i + 1) % 8], c = V[(i + 2) % 8], z = V[(i + 7) % 8];
  let p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], dx = b[0] - a[0], dy = b[1] - a[1];
  const k = 0.07; // bucu dibulatkan
  if (f > 1 - k) { const q = (f - 1 + k) / (2 * k), l = (u: number, v: number) => u + (v - u) * k, A = [b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k], C = [l(b[0], c[0]), l(b[1], c[1])]; p = [0, 1].map((j) => (1 - q) ** 2 * A[j] + 2 * q * (1 - q) * b[j] + q * q * C[j]); dx = (1 - q) * (b[0] - A[0]) + q * (C[0] - b[0]); dy = (1 - q) * (b[1] - A[1]) + q * (C[1] - b[1]); }
  if (f < k) { const q = 0.5 + f / (2 * k), A = [a[0] + (z[0] - a[0]) * k, a[1] + (z[1] - a[1]) * k], C = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; p = [0, 1].map((j) => (1 - q) ** 2 * A[j] + 2 * q * (1 - q) * a[j] + q * q * C[j]); dx = (1 - q) * (a[0] - A[0]) + q * (C[0] - a[0]); dy = (1 - q) * (a[1] - A[1]) + q * (C[1] - a[1]); }
  return [p[0], p[1], Math.atan2(dy, dx)];
};
const fish = (c: CanvasRenderingContext2D, x: number, y: number, a: number, s: number, wag: number, col: string, hi: string) => {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, Math.abs(a) > Math.PI / 2 ? -s : s);
  c.fillStyle = col; c.beginPath(); c.moveTo(18, 0); c.bezierCurveTo(10, -11, -6, -10, -14, -1 + wag * 0.3); c.lineTo(-24, -9 + wag); c.lineTo(-21, wag); c.lineTo(-24, 9 + wag); c.lineTo(-14, 1 + wag * 0.3); c.bezierCurveTo(-6, 9, 10, 9, 18, 0); c.fill();
  c.fillStyle = hi; c.beginPath(); c.moveTo(16, 1); c.quadraticCurveTo(2, 8, -12, 1); c.quadraticCurveTo(2, 3, 16, 1); c.fill();
  c.fillStyle = '#0b2b4a'; c.beginPath(); c.arc(11, -2.4, 1.9, 0, TAU); c.fill(); c.restore();
};
export const M310ReefStarShoal: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H);
    const r = mulberry32(7), o = Array.from({length: N / 8}, () => ({d: (r() + r() - 1) * 34, s: 0.72 + r() * 0.55, p: r(), j: r() * 0.006, c: r()}));
    for (let i = 0; i < 150; i++) { const x0 = r(), k = i % 2 ? 1 : -1, y = 90 + r() * 760, s = 0.35 + r() * 0.35, u = (((x0 + k * t) % 1) + 1) % 1; c.globalAlpha = 0.35 * Math.min(1, Math.sin(u * Math.PI) * 6); fish(c, -60 + u * (W + 120), y + 22 * wave(t, 1, x0 * 3), k > 0 ? 0 : Math.PI, s, 3 * wave(t, 10, x0 * 9), '#8fd5e6', '#d4f6fb'); }
    c.globalAlpha = 1;
    for (let i = 0; i < N; i++) {
      const q = o[i % (N / 8)], s = i / N + q.j + (2 * t) / 8, [x, y, a] = path(s), d = q.d + 5 * wave(t, 2, q.p), g = 1 + 0.03 * wave(t, 1);
      fish(c, CX + x * g - Math.sin(a) * d, CY + y * g + Math.cos(a) * d, Math.atan2(Math.sin(a), Math.cos(a)), q.s, 4 * wave(t, 12, q.p), q.c > 0.6 ? '#ffc93d' : q.c > 0.25 ? '#ffb02e' : '#ff9a3d', '#fff3bf');
    }
  });
  const r = mulberry32(21);
  const Fan: React.FC<{x: number; y: number; s: number; c: string; ph: number}> = ({x, y, s, c, ph}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeLinecap="round" fill="none">{Array.from({length: 13}, (_, i) => { const a = (i - 6) * 11 + wave(t, 1, ph + i * 0.03) * 4; return <g key={i} transform={`rotate(${a})`}><path d="M0 0Q8 -90 0 -190" strokeWidth={13} />{[60, 95, 130, 160].map((q) => <path key={q} d={`M3 ${-q}l22 -30M3 ${-q}l-22 -30`} strokeWidth={8} />)}</g>; })}</g>;
  const Tube: React.FC<{x: number; y: number; s: number; c: string; d: string}> = ({x, y, s, c, d}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-70, 120], [-30, 190], [18, 150], [62, 220], [104, 130]].map(([a, h], i) => <g key={i}><path d={`M${a - 22} 20L${a - 26} ${-h}H${a + 26}L${a + 22} 20Z`} fill={c} /><ellipse cx={a} cy={-h} rx={26} ry={11} fill={d} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#2fb4cf,#0f6fa3 45%,#0a3768)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9fbff" stopOpacity="0.5" /><stop offset="1" stopColor="#d9fbff" stopOpacity="0" /></linearGradient><radialGradient id="c"><stop offset="0" stopColor="#bdf3fb" stopOpacity="0.55" /><stop offset="1" stopColor="#bdf3fb" stopOpacity="0" /></radialGradient></defs>
        <circle cx={CX} cy={CY} r={640} fill="url(#c)" />
        {Array.from({length: 9}, (_, i) => { const x = 140 + i * 210 + wave(t, 1, i * 0.23) * 40; return <path key={i} d={`M${x} -10H${x + 70 + (i % 3) * 40}L${x + 10 + (i % 3) * 60 - 260} 1000H${x - 420}Z`} fill="url(#ray)" opacity={0.38 + 0.2 * wave(t, 2, i * 0.31)} />; })}
        <path d="M0 960Q240 830 480 930T980 960T1500 900T1920 920V1080H0Z" fill="#0f4d7d" />
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, position: 'absolute'}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <Fan x={250} y={1010} s={1.25} c="#c13f7c" ph={0} /><Fan x={1690} y={1020} s={1.45} c="#7e3fa0" ph={0.4} /><Tube x={1430} y={1040} s={0.8} c="#e8743f" d="#7d2d2c" /><Tube x={520} y={1050} s={0.62} c="#e6a93d" d="#8a5320" />
        <path d="M0 1010Q180 940 380 1000T760 1040T1180 1030T1540 990T1920 1000V1080H0Z" fill="#092c54" />
        <Fan x={70} y={1070} s={1.1} c="#ff7d6b" ph={0.2} /><Fan x={1870} y={1080} s={1.1} c="#ff7d6b" ph={0.7} />
        {[[180, 1050, 84], [640, 1070, 54], [1280, 1072, 60], [1600, 1060, 92]].map(([x, y, s], i) => <g key={i}><circle cx={x} cy={y} r={s} fill={['#3aa99b', '#d6578a', '#3aa99b', '#d9a441'][i]} />{Array.from({length: 7}, (_, k) => <path key={k} d={`M${x - s * 0.8 + k * s * 0.26} ${y}q${s * 0.06} ${-s * 0.5} ${s * 0.13} ${-s * 0.2 - s * 0.6 * Math.sin((k / 6) * Math.PI)}`} stroke="#062443" strokeOpacity={0.4} strokeWidth={6} fill="none" />)}</g>)}
        {Array.from({length: 34}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, x = (i % 3 === 0 ? 420 : i % 3 === 1 ? 1500 : 1010) + r() * 60 + wave(u, 2, r()) * 14; return <circle key={i} cx={x} cy={1040 - u * 1000} r={(3 + r() * 8) * Math.min(1, Math.sin(u * Math.PI) * 3)} fill="#e4fdff" fillOpacity={0.25} stroke="#e4fdff" strokeWidth={2} opacity={0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
