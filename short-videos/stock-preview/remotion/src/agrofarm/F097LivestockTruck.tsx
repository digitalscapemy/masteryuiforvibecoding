import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lori ternakan mainan plastik melambung atas jalan bukit; lembu, kambing, biri-biri dan angsa menjenguk dari kotak berjeriji. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(97);
/** Jalan beralun: tempoh = W/2 supaya bersambung; dua lebar skrin setiap loop. */
const RD = (x: number) => 858 - 17 * Math.sin((TAU * 2 * x) / W) - 7 * Math.sin((TAU * 6 * x) / W + 1);
const N = 2, WR = (W * N) / (TAU * 6.4);
const hill = (y: number, a: number, k: number, ph: number) => { let d = `M0 ${H + 20}`; for (let x = 0; x <= W * 2; x += 30) d += `L${x} ${y - a * Math.sin((TAU * k * x) / W + ph) - a * 0.4 * Math.sin((TAU * (k + 1) * x) / W + ph * 2)}`; return d + `L${W * 2} ${H + 20}Z`; };
const [HA, HB, HC] = [hill(560, 80, 1, 0.4), hill(660, 60, 2, 2), hill(760, 30, 3, 4)];
const TREE = Array.from({length: 11}, (_, i) => ({x: i * 174 + r() * 70, s: 0.7 + r() * 0.5, k: i % 3}));
const Gl: React.FC<{d: string; f: string; s?: string}> = ({d, f, s = '#00000022'}) => <g><path d={d} fill={f} /><path d={d} fill="url(#gl)" /><path d={d} fill="none" stroke={s} strokeWidth={3} /></g>;

const Head: React.FC<{k: number; t: number}> = ({k, t}) => {
  const blink = Math.pow(Math.max(0, wave(t, 2, k * 0.27)), 40), eye = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - blink * 0.9)})`}><circle r={10} fill="#231815" /><circle cx={-3} cy={-4} r={3.6} fill="#fff" /></g>;
  const ear = wave(t, 4, k * 0.3) * 9;
  if (k === 0) return <g><path d="M-30 -66C-62 -78 -66 -106 -52 -122C-48 -102 -34 -96 -16 -90ZM34 -66C64 -80 66 -106 54 -122C48 -102 36 -96 20 -90Z" fill="#fff3d8" stroke="#c9a878" strokeWidth={3} />{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${ear} 46 -40)`}><path d={sp([[42, -52], [82, -66], [110, -50], [94, -28], [52, -26]])} fill="#8a4a2c" /></g>)}<Gl d={sp([[-52, -60], [0, -84], [52, -60], [54, 0], [46, 60], [0, 78], [-46, 60], [-54, 0]])} f="#fff6ea" /><path d={sp([[-54, -60], [-10, -82], [-16, -30], [-34, 14], [-54, 6]])} fill="#8a4a2c" /><Gl d={sp([[-46, 34], [0, 22], [46, 34], [50, 64], [0, 86], [-50, 64]])} f="#f5b3a4" /><ellipse cx={-19} cy={52} rx={7} ry={9} fill="#8a4038" /><ellipse cx={19} cy={52} rx={7} ry={9} fill="#8a4038" />{eye(-27, -14)}{eye(27, -14)}</g>;
  if (k === 1) return <g><path d="M-20 -70C-38 -110 -30 -140 -10 -150C-16 -120 -4 -96 4 -76ZM22 -70C38 -110 32 -140 14 -150C18 -120 8 -96 0 -76Z" fill="#6f5a4a" />{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${ear} 40 -40)`}><path d={sp([[34, -50], [84, -46], [106, -20], [80, -14], [40, -26]])} fill="#d9b48a" /></g>)}<Gl d={sp([[-42, -62], [0, -82], [42, -62], [44, -6], [30, 58], [0, 76], [-30, 58], [-44, -6]])} f="#efd0a4" /><path d={sp([[-10, -80], [10, -80], [16, -10], [0, 26], [-16, -10]])} fill="#fff6ea" /><path d="M-18 44Q0 56 18 44M0 30V48M-8 30H8" stroke="#8a4a38" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-9 74Q0 108 9 74Z" fill="#fff6ea" />{eye(-24, -14)}{eye(24, -14)}</g>;
  if (k === 2) return <g>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${ear} 40 -20)`}><path d={sp([[36, -28], [84, -34], [104, -12], [80, 2], [42, -6]])} fill="#4a3f4c" /></g>)}{[[-34, -56], [0, -72], [34, -56], [-50, -26], [50, -26], [-18, -48], [18, -48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={27} fill="#fffdf6" stroke="#ddd2c4" strokeWidth={3} />)}<Gl d={sp([[-36, -40], [0, -48], [36, -40], [40, 6], [26, 56], [0, 68], [-26, 56], [-40, 6]])} f="#5b4e5e" /><path d="M-12 40Q0 48 12 40M0 30V42" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} fill="none" strokeLinecap="round" />{eye(-20, -6)}{eye(20, -6)}<circle cx={-20} cy={-6} r={13} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} /><circle cx={20} cy={-6} r={13} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} /></g>;
  return <g><Gl d={`M-26 130C-34 40 -32 -20 -30 -60C-26 -110 40 -110 42 -58C42 -30 26 -14 24 20C22 60 26 100 30 130Z`} f="#ffffff" /><path d="M36 -72C72 -74 96 -60 108 -50C94 -40 64 -36 38 -42Z" fill="#ff9d3c" stroke="#d9701a" strokeWidth={3} /><path d="M42 -55H102" stroke="#d9701a" strokeWidth={4} />{eye(14, -66, 0.9)}</g>;
};

export const F097LivestockTruck: React.FC = () => {
  const t = useT(), off = (k: number) => -((t * k) % 1) * W, sx = t * N * W;
  const two = (el: React.ReactNode) => [0, 1].map((k) => <g key={k} transform={`translate(${k * W} 0)`}>{el}</g>);
  const F = 1290, B = 620, yf = RD(F + sx), yb = RD(B + sx), ang = (Math.atan2(yf - yb, F - B) * 180) / Math.PI, cy = (yf + yb) / 2, jig = wave(t, 26) * 1.6, sway = wave(t, 6, 0.1) * 0.7;
  const rot = t * 360 * 6.4;
  const wheel = (x: number, y: number) => <g transform={`translate(${x} ${y - WR})`}><circle r={WR} fill="#2c2f3a" /><circle r={WR - 5} fill="none" stroke="#4a4f5e" strokeWidth={7} />{Array.from({length: 20}, (_, i) => <path key={i} transform={`rotate(${rot + i * 18})`} d={`M0 ${-WR + 1}V${-WR + 13}`} stroke="#171920" strokeWidth={7} />)}<circle r={WR * 0.6} fill="#ffd34e" /><circle r={WR * 0.6} fill="url(#gl)" /><g transform={`rotate(${rot})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * TAU) / 360) * WR * 0.36} cy={Math.sin((a * TAU) / 360) * WR * 0.36} r={WR * 0.1} fill="#c98a12" />)}</g><circle r={WR * 0.17} fill="#fff6d8" stroke="#c98a12" strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#aee6e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fdcdc" /><stop offset="0.7" stopColor="#e6f8e4" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0.12" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1a0a20" stopOpacity="0.26" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6fbff" /><stop offset="1" stopColor="#8cc8dc" /></linearGradient>
          <clipPath id="bx"><rect x={-430} y={-900} width={560} height={730} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[280, 170, 1.1, 0], [980, 110, 0.8, 0.35], [1620, 220, 1.2, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 46} ${y + wave(t, 2, p) * 5}) scale(${s})`}><path d="M-130 34C-160 34 -160 -10 -124 -12C-118 -50 -66 -58 -46 -34C-26 -78 44 -74 54 -28C84 -44 122 -24 116 4C146 4 146 34 118 34Z" fill="#fff" /><path d="M-130 34C-150 34 -152 14 -140 4C-60 24 60 24 134 8C140 24 134 34 118 34Z" fill="#cdeeee" /></g>)}
        <g transform={`translate(${off(1)} 0)`}><path d={HA} fill="#9adbb8" /></g>
        <g transform={`translate(${off(1)} 0)`}><path d={HB} fill="#6cc79a" />{two([250, 1130].map((x, i) => <g key={x} transform={`translate(${x} ${i ? 640 : 630})`}><Gl d="M-60 0V-66L0 -112L60 -66V0Z" f={i ? '#ff8f6b' : '#ffd34e'} /><path d="M-74 -58L0 -118L74 -58" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /><rect x={-17} y={-40} width={34} height={40} rx={6} fill="#fff" /></g>))}</g>
        <g transform={`translate(${off(2)} 0)`}><path d={HC} fill="#49b083" />{two(TREE.map((q, i) => <g key={i} transform={`translate(${q.x} 790) scale(${q.s})`}><rect x={-9} y={-70} width={18} height={80} rx={6} fill="#a8683a" />{q.k ? <Gl d="M0 -220C44 -170 66 -110 58 -66C40 -42 -40 -42 -58 -66C-66 -110 -44 -170 0 -220Z" f={q.k === 1 ? '#2f9a72' : '#58c08c'} /> : <Gl d={sp([[-66, -90], [-50, -160], [0, -186], [50, -160], [66, -90], [0, -50]])} f="#7fd08a" />}</g>))}</g>
        {/* jalan */}
        <g transform={`translate(${off(N)} 0)`}>{(() => { const p = Array.from({length: 193}, (_, i) => `${i * 20} ${RD(i * 20).toFixed(1)}`); return <><path d={'M' + p.join('L') + `L${W * 2} 1100H0Z`} fill="#6b6478" /><path d={'M' + p.join('L')} stroke="#ffe9c0" strokeWidth={11} fill="none" transform="translate(0 -4)" /><path d={'M' + p.join('L')} stroke="#fff6dc" strokeWidth={11} fill="none" strokeDasharray="72 48" transform="translate(0 92)" /></>; })()}</g>
        <ellipse cx={940} cy={cy + 14} rx={560} ry={20} fill="#3a3346" opacity={0.42} />
        {/* lori */}
        <g transform={`translate(${(F + B) / 2} ${cy + jig}) rotate(${ang + sway})`}>
          {/* kotak: belakang gelap, haiwan, jeriji hadapan */}
          <rect x={-450} y={-440} width={600} height={300} rx={20} fill="#9c2f3c" /><rect x={-430} y={-424} width={560} height={270} rx={12} fill="#5c1f2e" />
          <g clipPath="url(#bx)">{[[-352, 0], [-212, 1], [-74, 2], [62, 3]].map(([x, k]) => <g key={k} transform={`translate(${x} ${-352 - Math.abs(wave(t, 6, k * 0.21)) * 34 - (k === 3 ? 60 : 0)}) rotate(${wave(t, 3, k * 0.27) * 7})`}><Head k={k} t={t} /></g>)}</g>
          {[-330, -258, -186].map((y) => <Gl key={y} d={`M-452 ${y}H152V${y + 34}H-452Z`} f="#ff5d5d" />)}{[-452, -304, -156, -8, 126].map((x) => <Gl key={x} d={`M${x} -440H${x + 28}V-142H${x}Z`} f="#ff7b6b" />)}
          <Gl d="M-478 -160H190V-112H-478Z" f="#ffd34e" />
          {/* kabin */}
          <Gl d="M172 -112V-330C172 -366 190 -384 226 -384H330C360 -384 376 -372 390 -346L430 -262C480 -256 508 -236 512 -200V-112Z" f="#3fc4b4" /><path d="M226 -344H322C338 -344 346 -338 354 -322L382 -262H226Z" fill="url(#gs)" stroke="#23877c" strokeWidth={6} /><path d="M246 -334L236 -272M282 -336L262 -270" stroke="#fff" strokeWidth={9} opacity={0.75} strokeLinecap="round" />
          <path d="M214 -240H398V-128H214Z" fill="none" stroke="#23877c" strokeWidth={5} opacity={0.7} /><rect x={226} y={-216} width={42} height={13} rx={6} fill="#fff6d8" /><circle cx={492} cy={-190} r={21} fill="#fff6c4" stroke="#e0a312" strokeWidth={5} /><path d="M506 -206L640 -240V-140L506 -174Z" fill="#fff6c4" opacity={0.2 + 0.05 * wave(t, 4)} />
          <Gl d="M440 -140H532C540 -140 544 -134 544 -126V-104C544 -96 538 -92 530 -92H440Z" f="#fff6ea" /><rect x={-490} y={-116} width={44} height={26} rx={8} fill="#fff6ea" /><rect x={-484} y={-152} width={14} height={26} rx={5} fill="#ff5d5d" />
          {/* ekzos */}
          {[0, 1, 2, 3].map((k) => { const p = (t * 8 + k / 4) % 1; return <circle key={k} cx={-500 - p * 190} cy={-86 - p * 60 - wave(t, 8, k * 0.3) * 5} r={13 + p * 34} fill="#fff" opacity={0.62 * (1 - p) * Math.min(1, p * 6)} />; })}
          <path d={`M${B - 955 - 96} -100A96 96 0 0 1 ${B - 955 + 96} -100ZM${F - 955 - 96} -100A96 96 0 0 1 ${F - 955 + 96} -100Z`} fill="#3a2a3c" />
        </g>
        {wheel(B, yb + 4)}{wheel(F, yf + 4)}
        <g transform={`translate(${off(3)} 0)`}>{two(Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${i * 160 + 30} ${1088}) scale(${0.8 + (i % 4) * 0.14})`}><Gl d="M-44 0C-60 -40 -40 -66 -26 -70C-22 -44 -14 -30 -10 -10C-12 -60 -2 -90 10 -100C24 -70 22 -40 16 -10C26 -40 40 -56 58 -58C58 -30 50 -12 42 0Z" f={i % 2 ? '#2f9a72' : '#49b083'} />{i % 3 === 0 && <g transform="translate(66 -46)"><path d="M0 46V0" stroke="#2f9a72" strokeWidth={7} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * TAU) / 360) * 14} cy={Math.sin((a * TAU) / 360) * 14} r={11} fill="#ff8f9c" />)}<circle r={9} fill="#ffd34e" /></g>}</g>))}</g>
      </svg>
    </AbsoluteFill>
  );
};
