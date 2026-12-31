import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jentera tanam padi dari belakang-atas: enam jari berputar menolak anak benih ke sawah cermin; barisan hijau baru menjauh ke arah kamera. */
type V = [number, number, number]; // x kanan, y jauh (0 = belakang jentera), z atas
const HZ = 300, CX = 960, F = 900, CAMZ = 430, CAMY = 560;
const pr = ([x, y, z]: V): [number, number, number] => { const d = y + CAMY, s = F / d; return [CX + x * s, HZ + (CAMZ - z) * s * 0.92, s]; };
const P = (v: V[]) => 'M' + v.map((q) => { const [x, y] = pr(q); return `${x.toFixed(1)} ${y.toFixed(1)}`; }).join('L') + 'Z';
const Box: React.FC<{a: V; b: V; c: [string, string, string]}> = ({a: [x0, y0, z0], b: [x1, y1, z1], c}) => <g><path d={P([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} fill={c[0]} />{x1 < 0 ? <path d={P([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} fill={c[2]} /> : x0 > 0 ? <path d={P([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]])} fill={c[2]} /> : null}<path d={P([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]])} fill={c[1]} /></g>;
const RX = [-275, -165, -55, 55, 165, 275], GAP = 62, HITS = 24; // satu rumpun setiap GAP; 24 rumpun setiap loop
const rnd = mulberry32(298);
const Tuft: React.FC<{x: number; y: number; s: number; g: number; w: number; o?: number}> = ({x, y, s, g, w, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d={`M-3 0Q${-10} ${-26 * g} ${-19 + w} ${-46 * g}M0 0Q-2 ${-34 * g} ${-4 + w} ${-62 * g}M3 0Q10 ${-28 * g} ${17 + w} ${-50 * g}M1 0Q6 ${-34 * g} ${8 + w} ${-58 * g}`} stroke="#4fae52" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M0 0Q-2 ${-34 * g} ${-4 + w} ${-62 * g}`} stroke="#a5e07a" strokeWidth={3} fill="none" strokeLinecap="round" /></g>;
const CLD = Array.from({length: 7}, () => ({x: rnd(), y: rnd(), s: 0.7 + rnd() * 0.8}));

export const F298RiceTransplanter: React.FC = () => {
  const t = useT(), adv = t * HITS + 0.3, f = adv % 1, bob = wave(t, 5) * 3 + wave(t, 11) * 1.4;
  // baris: rumpun n berada pada y = -(n + f) * GAP + mula; ditanam pada y = -30
  const plant: React.ReactNode[] = [];
  for (let n = 7; n >= 0; n--) { plant.push(<g key={n}>{RX.map((x, k) => { const fk = (f + (k % 2) * 0.5) % 1, y = -30 - (n + fk) * GAP; if (y < -CAMY + 70) return null; const [X, Y, s] = pr([x, y, 0]), w = wave(t, 3, k * 0.07 - y / 900) * 5; return <g key={k}><g transform={`translate(0 ${2 * Y}) scale(1 -1)`} opacity={0.28}><Tuft x={X} y={Y} s={s * 0.95} g={0.8} w={w} /></g><ellipse cx={X} cy={Y} rx={(20 + (n + fk) * 8) * s} ry={(6 + (n + fk) * 2.6) * s} fill="none" stroke="#e8fffb" strokeWidth={2.4 * s} opacity={Math.max(0, 0.6 - (n + fk) * 0.14)} /><Tuft x={X} y={Y} s={s * 0.95} g={1} w={w} /></g>; })}</g>); }
  const arm = adv * TAU + Math.PI / 2;
  const GN: [string, string, string] = ['#f7fbff', '#d3e0ea', '#a9bccb'], RDc: [string, string, string] = ['#ff8a6b', '#ea5540', '#b83a30'], DKc: [string, string, string] = ['#4a5a68', '#2f3c48', '#212b35'];
  const wheel = (x: number) => { const [X, Y, s] = pr([x, 150, 70 + bob * 0.4]); return <g transform={`translate(${X} ${Y})`}><ellipse rx={30 * s} ry={104 * s} fill="#212b35" />{Array.from({length: 9}, (_, i) => { const a = ((i / 9 + t * 4) % 1) * TAU, yy = -Math.cos(a) * 100 * s; return Math.sin(a) > 0 && <path key={i} d={`M${-29 * s} ${yy - 6}L${29 * s} ${yy + 6}`} stroke="#5d7080" strokeWidth={9 * s * Math.sin(a) + 1} />; })}<ellipse cx={-6 * s} rx={9 * s} ry={46 * s} fill="#ffd257" opacity={0.85} /></g>; };
  return (
    <AbsoluteFill style={{background: '#bfe9e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fc3cf" /><stop offset=".7" stopColor="#c8efe2" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
          <linearGradient id="w298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3cf" /><stop offset=".22" stopColor="#b5e8df" /><stop offset="1" stopColor="#3fa5b2" /></linearGradient>
          <radialGradient id="s298"><stop offset="0" stopColor="#fffbe0" stopOpacity=".9" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="m298" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fc98a" /><stop offset="1" stopColor="#4f9f70" /></linearGradient>
        </defs>
        <rect width={W} height={HZ + 20} fill="url(#k298)" /><circle cx={1500} cy={210} r={230} fill="url(#s298)" />
        {CLD.slice(0, 3).map((c, i) => <path key={i} transform={`translate(${((c.x + t) % 1) * 2500 - 300} ${60 + c.y * 110}) scale(${c.s})`} d="M-120 20H130C160 20 158 -12 128 -14C120 -46 70 -52 54 -30C36 -64 -28 -62 -36 -24C-78 -36 -100 -14 -94 2C-130 0 -138 20 -120 20Z" fill="#fff" opacity={0.75} />)}
        <path d={`M0 ${HZ + 4}C160 ${HZ - 70} 320 ${HZ - 96} 480 ${HZ - 40}S800 ${HZ - 20} 1000 ${HZ - 60}S1500 ${HZ - 90} 1920 ${HZ - 20}V${HZ + 10}H0Z`} fill="#6fb9a4" />{Array.from({length: 40}, (_, i) => <ellipse key={i} cx={i * 50} cy={HZ - 2} rx={34} ry={14 + ((i * 7) % 12)} fill={i % 2 ? '#4f9f80' : '#418f74'} />)}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#w298)" />
        {/* pantulan awan dan matahari + riak */}
        <ellipse cx={1500} cy={HZ + 90} rx={170} ry={90} fill="url(#s298)" opacity={0.6} />
        {Array.from({length: 26}, (_, i) => { const q = ((i / 26 + t) % 1) ** 2.2, y = HZ + 6 + q * 800, x = (i * 397) % 1920; return <path key={i} d={`M${x - 160 * (0.2 + q)} ${y}q${80 * (0.2 + q)} ${-5 - q * 9} ${160 * (0.2 + q)} 0t${160 * (0.2 + q)} 0`} stroke="#f4fffb" strokeWidth={1.5 + q * 6} fill="none" opacity={0.5 * Math.min(1, q * 20) * Math.min(1, (1 - q) * 4)} strokeLinecap="round" />; })}
        {/* batas bertindih di kiri kanan jauh: sawah yang telah ditanam */}
        {[-1, 1].map((sd) => Array.from({length: 11}, (_, r) => { const y = 1500 - ((r + ((adv / 2) % 1)) * 130) - 60; return y > -330 && Array.from({length: 6}, (_, c) => { const [X, Y, s] = pr([sd * (560 + c * 120), y, 0]); return X > -60 && X < W + 60 && <Tuft key={`${sd}${r}${c}`} x={X} y={Y} s={s * 1.05} g={1.1} w={wave(t, 3, c * 0.1 - y / 900) * 5} o={Math.min(1, s * 1.6) * Math.min(1, (y + 330) / 60)} />; }); }))}
        {/* jejak roda berombak + pantulan jentera */}
        <path d={P([[-330, 40, 0], [330, 40, 0], [360, -300, 0], [-360, -300, 0]])} fill="#1f6f7d" opacity={0.2} />
        <path d={P([[-300, 300, -4], [300, 300, -4], [320, -20, -4], [-320, -20, -4]])} fill="#174f5c" opacity={0.42} />
        {wheel(-200)}{wheel(200)}
        <g transform={`translate(0 ${bob})`}>
          {/* badan hadapan + tempat duduk kosong */}
          <Box a={[-120, 300, 90]} b={[120, 520, 190]} c={RDc} /><Box a={[-150, 160, 80]} b={[150, 310, 130]} c={DKc} /><Box a={[-46, 340, 190]} b={[46, 440, 226]} c={RDc} />
          {(() => { const [X, Y, s] = pr([0, 330, 250]); return <g><path d={`M${X} ${Y + 60 * s}L${X} ${Y}`} stroke="#2f3c48" strokeWidth={13 * s} /><ellipse cx={X} cy={Y} rx={58 * s} ry={20 * s} fill="none" stroke="#212b35" strokeWidth={11 * s} transform={`rotate(${wave(t, 2) * 5} ${X} ${Y})`} /></g>; })()}
          <Box a={[-58, 180, 130]} b={[58, 262, 158]} c={DKc} /><Box a={[-58, 172, 150]} b={[58, 186, 240]} c={DKc} />
          {[-150, 150].map((x) => { const [X0, Y0] = pr([x, 170, 90]), [X1, Y1] = pr([x, 170, 420]); return <path key={x} d={`M${X0} ${Y0}V${Y1}`} stroke="#e9f2f8" strokeWidth={13} data-x={X1} />; })}
          <Box a={[-190, 150, 420]} b={[190, 420, 434]} c={['#ff9a7a', '#d9493a', '#a8332a']} />
          {/* dulang anak benih condong, bergerak sisi */}
          <g transform={`translate(${wave(t, 2) * 24} 0)`}>
            <path d={P([[-318, 24, 66], [318, 24, 66], [318, 150, 236], [-318, 150, 236]])} fill="#2f3c48" />
            {RX.map((x, k) => <g key={k}><path d={P([[x - 50, 22, 72], [x + 50, 22, 72], [x + 50, 146, 238], [x - 50, 146, 238]])} fill="url(#m298)" />{Array.from({length: 8}, (_, r) => { const q = 1 - r / 8 - ((t * 8) % 1) / 8, y = 22 + q * 124, z = 72 + q * 166; return Array.from({length: 7}, (_, c) => { const [X, Y, s] = pr([x - 42 + c * 14, y, z]); return <path key={`${r}${c}`} d={`M${X} ${Y}q${-3 * s} ${-14 * s} ${(-7 + wave(t, 3, c * 0.1 + k * 0.2) * 3) * s} ${-26 * s}M${X} ${Y}q${2 * s} ${-16 * s} ${(4 + wave(t, 3, c * 0.1 + k * 0.2) * 3) * s} ${-30 * s}`} stroke={(c + r + Math.floor(t * 8)) % 2 ? '#8fdc72' : '#62bf5c'} strokeWidth={3.4 * s} fill="none" strokeLinecap="round" opacity={Math.min(1, q * 9, (1 - q) * 9)} />; }); })}<path d={`M${pr([x + 53, 20, 74]).slice(0, 2)}L${pr([x + 53, 148, 246]).slice(0, 2)}`} stroke="#f7fbff" strokeWidth={7} /></g>)}
            <path d={`M${pr([-318, 20, 74]).slice(0, 2)}L${pr([-318, 148, 246]).slice(0, 2)}`} stroke="#f7fbff" strokeWidth={9} />
          </g>
          <Box a={[-334, 4, 44]} b={[334, 26, 72]} c={GN} />
          {/* pelampung */}
          {[-220, 0, 220].map((x) => <Box key={x} a={[x - 40, -30, -2]} b={[x + 40, 60, 14]} c={['#ffe08a', '#f0b433', '#c0851c']} />)}
          {/* jari penanam berputar */}
          {RX.map((x, k) => { const a = arm + (k % 2) * Math.PI, y = -30 + Math.cos(a) * 22, z = 46 - Math.sin(a) * 34; const [X0, Y0, s] = pr([x, 0, 58]), [X1, Y1] = pr([x, y, z]); return <g key={k}><circle cx={X0} cy={Y0} r={21 * s} fill="#ea5540" stroke="#8a2a22" strokeWidth={4} /><path d={`M${X0} ${Y0}L${X1} ${Y1}`} stroke="#2f3c48" strokeWidth={15 * s} strokeLinecap="round" /><path d={`M${X1 - 7 * s} ${Y1}l${2 * s} ${28 * s}M${X1 + 7 * s} ${Y1}l${-2 * s} ${28 * s}`} stroke="#eef5fa" strokeWidth={6 * s} strokeLinecap="round" />{Math.cos(a) > 0 && <Tuft x={X1} y={Y1 + 26 * s} s={s * 0.7} g={0.9} w={0} />}<circle cx={X0} cy={Y0} r={8 * s} fill="#ffd9cc" /></g>; })}
        </g>
        {plant}
        {/* titisan */}
        {RX.map((x, k) => { const q = (f + (k % 2) * 0.5) % 1, [X, Y, s] = pr([x, -30, 0]); return [-1, 1].map((d) => <circle key={`${k}${d}`} cx={X + d * q * 26 * s} cy={Y - Math.sin(q * Math.PI) * 26 * s} r={4.4 * s * (1 - q)} fill="#e8fffb" />); })}
      </svg>
    </AbsoluteFill>
  );
};
