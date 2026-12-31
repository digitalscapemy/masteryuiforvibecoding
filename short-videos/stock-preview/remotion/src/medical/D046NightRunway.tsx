import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Canvas deterministik 4K, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c); c.restore(); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};

/** Landasan malam dari kokpit pesawat ambulans: ribuan titik cahaya mara, horizon condong lembut. */
export const D046NightRunway: React.FC = () => {
  const t = useT(), roll = 2.2 * wave(t, 1), pit = 8 * wave(t, 2, 0.1);
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, '#030611'); g.addColorStop(0.7, '#0c1a38'); g.addColorStop(1, '#27406b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.translate(960, 480 + pit); c.rotate((roll * Math.PI) / 180);
    const r = mulberry32(4); for (let i = 0; i < 170; i++) { const x = (r() - 0.5) * 2300, y = -r() * 560 - 20, s = 0.6 + r() * 1.4, p = r(); c.fillStyle = `rgba(220,232,255,${0.4 + 0.35 * wave(t, 2, p)})`; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
    c.fillStyle = '#04070f'; c.fillRect(-1500, 0, 3000, 900);
    const hg = c.createLinearGradient(0, -60, 0, 50); hg.addColorStop(0, 'rgba(255,180,110,0)'); hg.addColorStop(0.55, 'rgba(255,190,120,.38)'); hg.addColorStop(1, 'rgba(255,180,110,0)'); c.fillStyle = hg; c.fillRect(-1500, -60, 3000, 110);
    const r2 = mulberry32(9); for (let i = 0; i < 260; i++) { const x = (r2() - 0.5) * 2600, y = -2 + r2() * 20, p = r2(), k = r2(); c.fillStyle = k > 0.75 ? 'rgba(140,210,255,.8)' : k > 0.6 ? 'rgba(255,120,90,.8)' : `rgba(255,205,130,${0.5 + 0.35 * wave(t, 1 + Math.floor(p * 3), p)})`; c.fillRect(x, y, 2.6, 2.6); }
    const dot = (x: number, z: number, col: string, s: number) => { if (z < 0.16) return; const k = 1 / z, px = x * k, py = 190 * k, R0 = Math.min(26, s * k), a = Math.min(1, (16 - z) / 5); if (Math.abs(px) > 1500 || py > 900) return; c.globalAlpha = a * 0.22; c.fillStyle = col; c.beginPath(); c.arc(px, py, R0 * 4, 0, 7); c.fill(); c.globalAlpha = a * 0.3; c.beginPath(); c.arc(px, py, R0 * 2.1, 0, 7); c.fill(); c.globalAlpha = a; c.beginPath(); c.arc(px, py, R0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, R0 * 0.5, 0, 7); c.fill(); c.globalAlpha = 1; };
    const quad = (x0: number, x1: number, z0: number, z1: number, col: string) => { if (z1 < 0.17) return; const a = Math.max(0.17, z0); c.fillStyle = col; c.beginPath(); c.moveTo(x0 / a, 190 / a); c.lineTo(x1 / a, 190 / a); c.lineTo(x1 / z1, 190 / z1); c.lineTo(x0 / z1, 190 / z1); c.fill(); };
    quad(-250, 250, 0.17, 30, '#0d121d'); const sh = mod(t * 12);
    for (let i = 22; i >= 0; i--) { const z = i + 1 - sh; quad(-9, 9, z, z + 0.45, `rgba(235,242,255,${0.75 * Math.min(1, Math.max(0, (16 - z) / 6))})`); }
    for (const x of [-226, 226]) quad(x - 5, x + 5, 0.17, 30, 'rgba(235,242,255,.6)');
    for (let i = 36; i >= 0; i--) { const z = (i + 1 - mod(t * 24)) * 0.5; for (const x of [-262, 262]) dot(x, z, i % 1 ? '#fff' : '#ffe6a8', 3.4); }
    for (let i = 60; i >= 0; i--) { const z = (i + 1 - mod(t * 48)) * 0.25; dot(0, z, '#dff0ff', 1.6); }
    for (let i = 18; i >= 0; i--) { const z = i + 1 - sh; for (const s of [-1, 1]) for (let q = 0; q < 3; q++) dot(s * (100 + q * 26), z, '#e8f4ff', 2.2); for (const s of [-1, 1]) dot(s * 420, z, '#4aa0ff', 2.6); }
    for (let i = 14; i >= 0; i--) { const z = i + 1 - sh, f = pulse(mod(t * 6), i / 7 - Math.floor(i / 7), 0.1); if (f > 0.05) dot(0, z, '#ffffff', 5 * f); }
    for (let q = 0; q < 4; q++) dot(-520 - q * 44, 1.9 + 0, q < 2 ? '#ff5a4a' : '#ffffff', 5);
  };
  return (
    <AbsoluteFill style={{background: '#030611'}}><Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><G id="ds" v s="0 #1a2230, .1 #0c111a, 1 #04060a" /><R id="sc" r={0.7} s="0 #0d2b30, 1 #061216" /></defs>
        <path d="M0 0H1920V46Q960 -10 0 46ZM0 0H54L130 860H0ZM1920 0H1866L1790 860H1920ZM938 0H982L974 850H946Z" fill="#0a0e16" /><path d="M946 20L952 850" stroke="#2c3a50" strokeWidth={3} />
        <path d="M0 860Q500 800 960 812Q1420 800 1920 860V1080H0Z" fill="url(#ds)" /><path d="M0 860Q500 800 960 812Q1420 800 1920 860" stroke="#3a4c66" strokeWidth={3} fill="none" />
        {[560, 960, 1360].map((x, i) => <g key={x} transform={`translate(${x} 958)`}><rect x={-150} y={-98} width={300} height={190} rx={18} fill="#020406" stroke="#33445c" strokeWidth={3} /><rect x={-138} y={-86} width={276} height={166} rx={10} fill="url(#sc)" />
          {i === 0 && <g><g transform={`rotate(${-roll * 3}) translate(0 ${pit})`}><path d="M-120 0H120" stroke="#6dffb8" strokeWidth={4} /><path d="M-40 -30H40M-24 -56H24M-40 30H40M-24 56H24" stroke="#6dffb8" strokeOpacity={0.6} strokeWidth={3} /></g><path d="M-80 0H-28L-14 16M80 0H28L14 16" stroke="#ffc24a" strokeWidth={6} fill="none" /></g>}
          {i === 1 && <g>{[24, 48, 72].map((r) => <circle key={r} r={r} fill="none" stroke="#2f7f86" strokeWidth={2} />)}<path d="M0 0L-32 -66A73 73 0 0 1 32 -66Z" fill="#6dffb8" opacity={0.22} transform={`rotate(${40 * wave(t, 1)})`} /><path d="M0 60V-10L22 -40L10 -76" stroke="#ff7ad0" strokeWidth={4} fill="none" strokeDasharray="10 7" strokeDashoffset={-t * 17 * 12} /><path d="M0 48L10 70H-10Z" fill="#fff" /></g>}
          {i === 2 && <g><path d="M-120 10h40l12 -44l18 76l14 -40h34l12 -30l14 54l10 -16h62" pathLength={1} stroke="#6dffb8" strokeWidth={5} fill="none" strokeDasharray=".6 .4" strokeDashoffset={-t * 5} />{N(6).map((k) => <rect key={k} x={-116 + k * 40} y={68 - 34 * (0.55 + 0.35 * wave(t, 3, k / 6))} width={24} height={34 * (0.55 + 0.35 * wave(t, 3, k / 6))} rx={3} fill={['#58b4ff', '#ffc24a', '#6dffb8'][k % 3]} />)}</g>}</g>)}
        {N(8).map((i) => <circle key={i} cx={(i < 4 ? 210 : 1590) + (i % 4) * 44} cy={950 + (i % 2) * 34} r={7} fill={['#ffc24a', '#6dffb8', '#58b4ff', '#ff6a5a'][i % 4]} opacity={0.35 + 0.6 * pulse(mod(t * 3), i / 8, 0.12)} />)}
      </svg>
    </AbsoluteFill>
  );
};
