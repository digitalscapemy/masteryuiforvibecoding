import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keldai menarik gerabak jerami melalui kampung bukit, papercut berlapis dengan bayang kertas. Roda dan jalan bergerak sepadan. */
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const Cut: React.FC<{d: string; f: string; dx?: number; dy?: number; o?: number}> = ({d, f, dx = 7, dy = 9, o = 0.2}) => <g><path d={d} fill="#1f2a3a" opacity={o * 0.55} transform={`translate(${dx * 1.7} ${dy * 1.7})`} /><path d={d} fill="#1f2a3a" opacity={o} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} /></g>;
const HILL = (y: number, a: number, k: number, ph: number) => { let d = `M0 ${H + 40}`; for (let x = 0; x <= W * 2; x += 32) d += `L${x} ${y - a * (0.65 * Math.sin((TAU * k * x) / W + ph) + 0.35 * Math.sin((TAU * (k + 1) * x) / W + ph * 2))}`; return d + `L${W * 2} ${H + 40}Z`; };
const [H1, H2, H3] = [HILL(500, 90, 1, 0.6), HILL(610, 70, 2, 2), HILL(720, 40, 2, 4)];
type P = [number, number];
const go = (p: P, a: number, l: number): P => [p[0] + Math.sin(a) * l, p[1] + Math.cos(a) * l];
const limb = (a: P, b: P, wa: number, wb: number) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, c = Math.cos(an), s = Math.sin(an); return `M${a[0] + c * wa} ${a[1] + s * wa}L${b[0] + c * wb} ${b[1] + s * wb}A${wb} ${wb} 0 0 0 ${b[0] - c * wb} ${b[1] - s * wb}L${a[0] - c * wa} ${a[1] - s * wa}A${wa} ${wa} 0 0 0 ${a[0] + c * wa} ${a[1] + s * wa}Z`; };
const Leg: React.FC<{hip: P; f: number; c: string; hind?: boolean}> = ({hip, f, c, hind}) => {
  const a = 0.36 * Math.sin(TAU * f), s = Math.pow((1 + Math.cos(TAU * f)) / 2, 2);
  const k = go(hip, a + (hind ? 0.1 : 0.05), 96), h = go(k, a - 0.75 * s - (hind ? 0.12 : 0), 100), e = go(h, a - 0.6 * s + 0.1, 24);
  return <g><path d={limb(hip, k, 34, 19)} fill={c} /><path d={limb(k, h, 19, 13)} fill={c} /><path d={limb(h, e, 14, 19)} fill="#2f2a33" /></g>;
};
const DONK = sp([[-190, -40], [-170, -96], [-100, -112], [0, -98], [90, -112], [150, -150], [200, -214], [240, -262], [286, -272], [326, -244], [372, -196], [402, -160], [398, -130], [362, -122], [312, -146], [276, -150], [246, -96], [206, -20], [150, 36], [40, 56], [-90, 44], [-170, 30]]);
const r = mulberry32(53);
const HOUSES = [160, 520, 860, 1330, 1690].map((x, i) => ({x, s: 0.8 + r() * 0.5, c: ['#f3e3cc', '#e9b28d', '#f6efe2', '#d98c6a', '#efd3ae'][i], w: 90 + r() * 50}));
const TREES = Array.from({length: 13}, (_, i) => ({x: i * 148 + r() * 60, s: 0.7 + r() * 0.6, c: ['#4f7f74', '#6e9a7a', '#37665f'][i % 3], k: i % 3}));
const STONE = Array.from({length: 24}, (_, i) => ({x: i * 80 + r() * 20, w: 44 + r() * 24, h: 34 + r() * 26, c: ['#c9b9a6', '#b5a493', '#ddcdb8', '#a89a90'][i % 4]}));
const STRAW = Array.from({length: 90}, () => { const a = r() * Math.PI; return {x: Math.cos(a) * Math.sqrt(r()) * 195, y: -Math.sin(a) * Math.sqrt(r()) * 215 + 10, a: r() * 180, l: 18 + r() * 26, c: ['#f7d987', '#d9a441', '#fbe7ad'][Math.floor(r() * 3)]}; });
const RW = W / (TAU * 2.75);

export const F053DonkeyCart: React.FC = () => {
  const t = useT(), f = t * 9, roll = (n: number) => -((t * n) % 1) * W, bob = Math.abs(Math.sin(TAU * f)) * 6, turn = t * 360 * 2.75;
  const twice = (el: (k: number) => React.ReactNode) => [0, 1].map((k) => <g key={k} transform={`translate(${k * W} 0)`}>{el(k)}</g>);
  return (
    <AbsoluteFill style={{background: '#cfe3e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cfd8" /><stop offset="0.6" stopColor="#f6e6cf" /></linearGradient>
          <filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.3 0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0.55 -0.2" /></filter></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[[260, 170, 1.2], [900, 110, 0.8], [1500, 210, 1.35]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y + wave(t, 1, i * 0.2) * 6}) scale(${s})`}><Cut d={sp([[-150, 30], [-130, -10], [-70, -14], [-40, -56], [30, -60], [66, -22], [120, -20], [150, 30], [0, 40]])} f={i === 1 ? '#f4f8f5' : '#fff'} o={0.12} /></g>)}
        <g transform={`translate(${roll(1)} 0)`}><Cut d={H1} f="#9fc0c6" o={0.14} dy={-10} dx={0} />{twice(() => [120, 420, 1000, 1290, 1720].map((x, i) => <path key={i} d={`M${x} 700L${x + 70} ${480 + (i % 3) * 30}L${x + 140} 700Z`} fill="#8db1ba" opacity={0.6} />))}</g>
        <g transform={`translate(${roll(1)} 0)`}><Cut d={H2} f="#e7b78e" o={0.2} dy={-12} dx={0} />
          {twice(() => HOUSES.map((h, i) => { const y = 610 - 70 * (0.65 * Math.sin((TAU * 2 * h.x) / W + 2) + 0.35 * Math.sin((TAU * 3 * h.x) / W + 4)) + 22, w = h.w; return <g key={i} transform={`translate(${h.x} ${y}) scale(${h.s})`}><Cut d={`M${-w / 2} 0V${-w * 0.8}H${w / 2}V0Z`} f={h.c} /><Cut d={`M${-w / 2 - 16} ${-w * 0.78}L0 ${-w * 1.3}L${w / 2 + 16} ${-w * 0.78}Z`} f="#b9502f" /><path d={`M-12 0V-40A12 12 0 0 1 12 -40V0Z`} fill="#5c4a5c" /><rect x={-w * 0.36} y={-w * 0.6} width={18} height={24} fill="#6f8ea0" /><rect x={w * 0.36 - 18} y={-w * 0.6} width={18} height={24} fill="#6f8ea0" /></g>; }))}</g>
        <g transform={`translate(${roll(2)} 0)`}><Cut d={H3} f="#7fa884" o={0.22} dy={-13} dx={0} />
          {twice(() => TREES.map((q, i) => <g key={i} transform={`translate(${q.x} ${745 - 40 * Math.sin((TAU * 2 * q.x) / W + 4)}) scale(${q.s}) skewX(${wave(t, 2, q.x / W) * 2})`}><rect x={-6} y={-60} width={12} height={70} fill="#6b4a3a" />{q.k === 1 ? <Cut d="M0 -290C34 -220 40 -120 24 -40H-24C-40 -120 -34 -220 0 -290Z" f={q.c} /> : <Cut d={sp([[-70, -50], [-84, -110], [-40, -170], [20, -184], [74, -140], [80, -76], [40, -40], [-20, -36]])} f={q.c} />}</g>))}</g>
        <Cut d={`M-20 800H1940V1120H-20Z`} f="#e9d2ae" o={0.25} dy={-12} dx={0} />
        <g transform={`translate(${roll(1)} 0)`}>{twice(() => <>{STONE.map((q, i) => <g key={i}><Cut d={`M${q.x} 838q${q.w / 2} ${-q.h} ${q.w} 0Z`} f={q.c} dx={4} dy={4} /><ellipse cx={q.x + 20} cy={905 + ((i * 53) % 80)} rx={26 + (i % 4) * 9} ry={7} fill="#cfae82" opacity={0.7} /></g>)}</>)}</g>
        <ellipse cx={960} cy={948} rx={640} ry={22} fill="#5b3f2e" opacity={0.28} />
        <g transform={`translate(640 ${bob * 0.35})`}>
          <Cut d="M-20 720L640 676L640 692L-20 742Z" f="#8a5636" />
          <Cut d={sp([[-250, 700], [-270, 600], [-210, 480], [-100, 410], [10, 404], [120, 450], [190, 540], [214, 640], [200, 700], [0, 716]])} f="#e9bb58" />
          <g transform={`translate(-28 660)`}>{STRAW.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y - 14}) rotate(${s.a + wave(t, 4, i * 0.1) * 3})`} d={`M${-s.l} 0Q0 -8 ${s.l} 0`} stroke={s.c} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>
          <path d="M-262 560C-120 520 80 520 206 600" stroke="#7a4a2e" strokeWidth={9} fill="none" /><path d="M-160 446C-150 560 -140 640 -150 700M90 440C100 540 104 640 96 700" stroke="#7a4a2e" strokeWidth={9} fill="none" />
          <Cut d="M-286 690H226V752H-286Z" f="#b06a3f" /><path d="M-286 721H226M-160 692V750M-40 692V750M90 692V750" stroke="#7a4427" strokeWidth={4} />
          <g transform={`translate(-30 ${948 - RW - bob * 0.35}) rotate(${turn})`}>
            <circle r={RW} fill="#1f2a3a" opacity={0.18} transform={`rotate(${-turn}) translate(9 8)`} />
            {Array.from({length: 8}, (_, i) => <rect key={i} x={-7} y={-RW + 6} width={14} height={RW} rx={5} fill={i % 2 ? '#c97a48' : '#c97a48'} stroke="#8a4c2b" strokeWidth={2} transform={`rotate(${i * 45})`} />)}
            <circle r={RW - 11} fill="none" stroke="#a65c34" strokeWidth={22} /><circle r={RW - 2} fill="none" stroke="#4a3a3c" strokeWidth={6} /><circle r={24} fill="#7a4427" /><circle r={10} fill="#f0c98b" />
          </g>
        </g>
        <g transform={`translate(1270 ${740 - bob}) scale(1.02)`}>
          <Leg hip={[-120, 10]} f={f + 0.5} c="#5d5563" /><Leg hip={[150, 0]} f={f} c="#5d5563" />
          <path d={`M-184 -60C-230 -40 ${-236 + wave(t, 5) * 22} 20 ${-228 + wave(t, 5, 0.9) * 34} 84`} stroke="#6f6675" strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${-228 + wave(t, 5, 0.9) * 34} 60l-14 56l30 -4Z`} fill="#3b3440" />
          <g transform={`rotate(${Math.sin(TAU * f * 2) * 0.9})`}>
            <path d={`M222 -258C${196 + wave(t, 3) * 16} -320 ${200 + wave(t, 3) * 26} -370 ${226 + wave(t, 3) * 30} -400C256 -360 262 -300 250 -262Z`} fill="#5d5563" />
            <Cut d={DONK} f="#857b8c" />
            <path d="M-150 40C-60 58 60 60 150 36C190 0 214 -40 230 -70C180 -10 80 20 -20 16C-90 12 -140 10 -176 0Z" fill="#cfc6c9" />
            <path d="M330 -238C366 -200 400 -168 402 -146C396 -122 360 -120 330 -140C326 -170 344 -196 330 -238Z" fill="#e6dedb" /><ellipse cx={384} cy={-158} rx={6} ry={8} fill="#3b3440" /><ellipse cx={302} cy={-222} rx={9} ry={10 * (wave(t, 2, 0.1) > 0.985 ? 0.15 : 1)} fill="#241f2a" />
            <Cut d={`M252 -262C${240 + wave(t, 3, 0.2) * 20} -330 ${262 + wave(t, 3, 0.2) * 30} -390 ${290 + wave(t, 3, 0.2) * 34} -416C312 -366 306 -300 286 -262Z`} f="#857b8c" dx={4} dy={4} /><path d={`M264 -272C${258 + wave(t, 3, 0.2) * 18} -326 ${272 + wave(t, 3, 0.2) * 26} -370 ${288 + wave(t, 3, 0.2) * 30} -390C298 -350 294 -306 280 -272Z`} fill="#e2b3a4" />
            <path d="M110 -124C150 -160 196 -214 236 -270L252 -262C226 -200 180 -140 130 -104Z" fill="#3b3440" />
            <path d="M112 -122C104 -60 120 0 160 34M322 -246C312 -200 316 -160 330 -128M322 -196L236 -160L100 -84" stroke="#b9502f" strokeWidth={11} fill="none" /><circle cx={104} cy={-70} r={12} fill="#f0c15a" />
            <path d="M-110 -110C-60 -124 0 -120 40 -108L48 -30C0 -20 -70 -22 -116 -36Z" fill="#b9502f" /><path d="M-112 -50C-70 -36 0 -34 46 -46" stroke="#f6d79a" strokeWidth={8} strokeDasharray="14 10" fill="none" />
          </g>
          <Leg hip={[-140, 6]} f={f} c="#857b8c" hind /><Leg hip={[140, 4]} f={f + 0.5} c="#857b8c" />
          <path d="M-630 -46L70 -60" stroke="#8a5636" strokeWidth={15} strokeLinecap="round" /><path d="M-630 -50L70 -64" stroke="#d99a62" strokeWidth={4} strokeLinecap="round" />
        </g>
        <g transform={`translate(${roll(3)} 0)`}>{twice(() => Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${i * 113} 1092) scale(${0.8 + ((i * 7) % 5) * 0.12}) rotate(${wave(t, 2, i / 17) * 3})`}><Cut d="M-40 0C-60 -50 -70 -80 -96 -104C-50 -96 -26 -60 -18 -20C-20 -80 -10 -130 10 -160C24 -110 22 -60 14 -16C30 -60 60 -90 100 -96C70 -66 56 -30 50 0Z" f={['#2f5d57', '#3f7468', '#27504d'][i % 3]} dx={5} dy={3} /></g>))}</g>
        <rect width={W} height={H} filter="url(#p)" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
