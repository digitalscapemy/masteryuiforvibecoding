import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0434TeapotHouse: React.FC = () => {
  const t = useT(), fl = (k: number) => 0.8 + 0.12 * wave(t, 9, k) + 0.08 * wave(t, 14, k * 2), body = 'M880 800C820 700 830 520 920 420C1000 350 1400 350 1480 420C1570 520 1580 700 1520 800C1480 860 920 860 880 800Z';
  const fire = (x: number, y: number, s: number) => <T x={x} y={y} s={s}>{[['#ff7a3c', 1, 0], ['#ffc14d', 0.66, 0.3], ['#fff1b0', 0.36, 0.6]].map(([c, k, p]: any, i) => <path key={i} d={`M${-26 * k} 0C${-36 * k} ${-26 * k} ${-12 * k + wave(t, 7, p) * 5} ${-34 * k} ${wave(t, 6, p) * 7} ${-66 * k * fl(p)}C${14 * k + wave(t, 8, p) * 5} ${-36 * k} ${36 * k} ${-26 * k} ${26 * k} 0Z`} fill={c} />)}</T>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#27406e'], [0.6, '#7f9fcb'], [1, '#dfe9f6']]} /><Lg id="tp" a={[0, 0, 1, 1]} s={[[0, '#f0614f'], [0.5, '#cf3340'], [1, '#8a1b33']]} /><clipPath id="in"><path d="M912 792C862 700 868 540 944 452C1020 392 1380 392 1456 452C1532 540 1538 700 1488 792C1440 832 960 832 912 792Z" /></clipPath></defs><Full f="url(#sk)" /><Stars t={t} n={60} seed={4} h={360} />
      <path d="M0 720C300 600 640 660 900 720C1300 620 1640 640 1920 700V1080H0Z" fill="#b9cde8" />{[[120, 0.9], [330, 1.25], [560, 0.8], [1760, 1.2]].map(([x, s], i) => <T key={i} x={x} y={800 + i * 6} s={s}><path d="M-9 0V-40H9V0Z" fill="#5a4450" />{[[-30, 92, 110], [-98, 70, 96], [-160, 46, 84]].map(([y, w, h], j) => <g key={j}><path d={`M0 ${y - h}C20 ${y - 50} ${w * 0.7} ${y - 20} ${w} ${y}Q0 ${y + 24} ${-w} ${y}C${-w * 0.7} ${y - 20} -20 ${y - 50} 0 ${y - h}Z`} fill="#4a7f86" /><path d={`M0 ${y - h}C20 ${y - 50} ${w * 0.5} ${y - 34} ${w * 0.66} ${y - 20}Q20 ${y - 30} -8 ${y - 20}Q${-w * 0.4} ${y - 34} ${-w * 0.6} ${y - 22}C${-w * 0.4} ${y - 40} -16 ${y - 60} 0 ${y - h}Z`} fill="#fff" /></g>)}</T>)}
      <path d="M0 800C500 770 1300 790 1920 770V1080H0Z" fill="#f2f7fe" /><Shade x={1200} y={868} w={520} h={46} />
      <path d="M1500 500C1640 440 1740 500 1730 610C1720 710 1620 760 1520 740" stroke="#a5243a" strokeWidth={56} fill="none" strokeLinecap="round" /><path d="M1500 488C1640 430 1730 496 1718 600" stroke="#f0614f" strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M930 560C840 560 800 480 770 400C756 366 720 350 690 352L700 318C770 306 820 330 846 380C876 436 900 450 960 450Z" fill="url(#tp)" /><ellipse cx={694} cy={336} rx={17} ry={23} fill="#6d1328" transform="rotate(14 694 336)" />
      <path d={body} fill="url(#tp)" />
      <g clipPath="url(#in)"><rect x={840} y={380} width={720} height={480} fill="#ffe2a8" />
        <rect x={840} y={380} width={720} height={150} fill="#a9cfe0" /><rect x={840} y={540} width={360} height={150} fill="#f5c489" /><rect x={1200} y={540} width={360} height={150} fill="#bcd9a8" /><rect x={840} y={700} width={720} height={160} fill="#e8a98c" />
        {ar(20, (i) => <path key={i} d={`M${850 + i * 36} 540V690`} stroke="#fff" strokeWidth={6} opacity={0.18} />)}
        {[[530], [690]].map(([y]) => <g key={y}><rect x={840} y={y} width={720} height={17} fill="#7b4630" /><rect x={840} y={y} width={720} height={6} fill="#a8683f" /></g>)}<rect x={1194} y={547} width={12} height={143} fill="#7b4630" />
        <T x={1060} y={530}><path d="M-80 0V-46H80V0Z" fill="#7b4630" /><path d="M-84 -40C-84 -70 84 -70 84 -40Z" fill="#e85d6a" /><ellipse cx={-54} cy={-58} rx={26} ry={13} fill="#fff" /><path d={`M-20 -58C0 ${f1(-82 - 4 * wave(t, 2))} 60 ${f1(-82 - 4 * wave(t, 2))} 80 -50Z`} fill="#ff8f8a" /></T><T x={1330} y={530}><path d="M-60 0V-90H60V0Z" fill="#8f5436" />{ar(3, (i) => <path key={i} d={`M-54 ${-10 - i * 28}H54`} stroke="#5f3222" strokeWidth={5} />)}{ar(12, (i) => <rect key={i} x={-48 + (i % 4) * 24} y={-32 - Math.floor(i / 4) * 28} width={12} height={20} fill={['#e85d6a', '#ffd35c', '#4fa39a', '#fff'][i % 4]} />)}</T><circle cx={1195} cy={448} r={30} fill="#27406e" stroke="#fff" strokeWidth={8} />
        <T x={960} y={690}><path d="M-66 0V-118H66V0Z" fill="#8f4a3c" /><path d="M-76 -118H76V-134H-76Z" fill="#5f3222" /><path d="M-40 0V-70A40 30 0 0 1 40 -70V0Z" fill="#2c1420" /></T><Glow x={960} y={660} r={190} c="#ffb04d" o={fl(0.1)} />{fire(960, 688, 0.95)}{[-44, 0, 44].map((u, i) => <path key={u} d={`M${950 + u} 556h20v26c10 4 12 18 -4 18h-16Z`} fill={['#e2394e', '#3c8d5e', '#e2394e'][i]} transform={`rotate(${f1(wave(t, 2, i * 0.2) * 5)} ${960 + u} 556)`} />)}
        <T x={1120} y={690}><path d="M-44 0V-34C-44 -70 44 -70 44 -34V0Z" fill="#3f8f8a" /><path d="M-56 0V-26C-56 -40 -32 -40 -32 -26V0ZM56 0V-26C56 -40 32 -40 32 -26V0Z" fill="#2f6f70" /></T>
        <T x={1300} y={690}><path d="M-9 0V-20H9V0Z" fill="#6b4030" />{[[-14, 52, 56], [-50, 40, 50], [-82, 28, 44]].map(([y, w, h], i) => <path key={i} d={`M0 ${y - h}L${w} ${y}H${-w}Z`} fill={['#2f8a5f', '#37a06e', '#2f8a5f'][i]} />)}{ar(8, (i) => <circle key={i} cx={[-30, 4, 30, -18, 20, -6, 10, 0][i]} cy={[-24, -30, -22, -58, -56, -76, -92, -108][i]} r={5} fill={wave(t, 3, i * 0.3) > 0 ? '#fff3b0' : '#ff6a6a'} />)}<path d={star(0, -130, 14)} fill="#ffd35c" /></T><T x={1400} y={690}><path d="M-34 0V-38H34V0Z" fill="#e2394e" /><path d="M-5 0V-38H5V0Z" fill="#fff" /><path d="M-20 -38V-66H24V-38Z" fill="#4c8df0" /><path d="M-2 -38V-66H6V-38Z" fill="#fff" /></T>
        <T x={1200} y={826}><path d="M-110 0V-54H110V0Z" fill="#8f5436" opacity={0} /><path d="M-96 -52H96V-40H-96Z" fill="#7b4630" /><path d="M-80 -40V10M80 -40V10" stroke="#7b4630" strokeWidth={12} /><path d="M-30 -52C-34 -84 34 -84 30 -52Z" fill="#fff" /><circle cy={-80} r={5} fill="#e2394e" />{[-64, 62].map((u) => <path key={u} d={`M${u - 14} -52V-72H${u + 14}V-52Z`} fill="#4fa39a" />)}</T><T x={980} y={800}><path d="M-50 20V-60H40V20Z" fill="#56616f" /><circle cx={-5} cy={-22} r={20} fill="#ffb04d" opacity={fl(0.5)} /></T><T x={1420} y={800}><path d="M-36 10V-64H36V10Z" fill="#6b3a24" /><path d="M-36 -40H36M-36 -14H36" stroke="#4a2415" strokeWidth={5} /></T>
        <path d="M1160 405V430M1160 560V580" stroke="#7b4630" strokeWidth={0} />{[[1060, 400, 0.2], [1120, 556, 0.5], [1200, 716, 0.8]].map(([x, y, p], i) => <g key={i}><path d={`M${x} ${y - 20}V${y + 14}`} stroke="#7b4630" strokeWidth={4} /><Glow x={x} y={y + 22} r={130} c="#ffe29a" o={0.6 + 0.1 * wave(t, 3, p)} /><path d={`M${x - 20} ${y + 28}L${x - 9} ${y + 10}H${x + 9}L${x + 20} ${y + 28}Z`} fill="#fff" /></g>)}
      </g>
      <path d="M912 792C862 700 868 540 944 452C1020 392 1380 392 1456 452C1532 540 1538 700 1488 792C1440 832 960 832 912 792Z" stroke="#ffd9b8" strokeWidth={9} fill="none" />
      <path d="M960 402C960 330 1080 300 1200 300C1320 300 1440 330 1440 402C1380 372 1020 372 960 402Z" fill="url(#tp)" /><path d="M948 408C960 330 1080 290 1200 290C1330 290 1440 330 1452 408C1430 424 1420 390 1392 396C1370 402 1364 430 1336 420C1300 400 1290 380 1250 392C1220 404 1200 424 1170 404C1140 384 1110 392 1086 406C1060 420 1050 392 1020 396C990 402 970 430 948 408Z" fill="#fff" /><circle cx={1200} cy={276} r={30} fill="#ffcf5c" /><circle cx={1192} cy={267} r={9} fill="#fff" opacity={0.8} />
      {ar(8, (i) => { const k = mod(t * 2 + i / 8); return <circle key={i} cx={f1(680 - k * 90 + wave(t, 2, i * 0.21) * 16)} cy={f1(320 - k * 270)} r={f1(12 + k * 46)} fill="#fff" opacity={f1(0.5 * (1 - k) * Math.min(1, k * 7))} />; })}
      <path d="M0 880C300 850 700 890 1000 860C1400 840 1700 880 1920 860V1080H0Z" fill="#ffffff" opacity={0.9} /><Snow t={t} n={90} seed={12} r={[2, 6]} />
    </Svg>
  );
};
