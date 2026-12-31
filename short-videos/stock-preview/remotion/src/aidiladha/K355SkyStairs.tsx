import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = 11, r = mulberry32(55), cl = Array.from({length: 9}, () => [r(), r(), r()]);
const Cloud: React.FC<{c1: string; c2: string}> = ({c1, c2}) => <g><path d="M-230 40a70 70 0 0 1 20 -136a110 110 0 0 1 200 -50a96 96 0 0 1 170 46a70 70 0 0 1 60 140Z" fill={c2} /><path d="M-214 10a56 56 0 0 1 24 -100a100 100 0 0 1 180 -40a86 86 0 0 1 150 46a52 52 0 0 1 40 60Q0 -20 -214 10Z" fill={c1} /></g>;
export const K355SkyStairs: React.FC = () => {
  const t = useT();
  const pos = (i: number) => [560 + i * 88 + Math.sin(i * 0.8) * 40, 960 - i * 62 + wave(t, 1, -i * 0.09) * 20, 1.25 - i * 0.055] as const;
  const [dx, dy] = [1560, 210 + wave(t, 1, -1) * 12];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k355s" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#4a3a92" /><stop offset="0.5" stopColor="#d97ab0" /><stop offset="1" stopColor="#ffd9a8" /></linearGradient><radialGradient id="k355g"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.25" stopColor="#fff0b8" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient><linearGradient id="k355d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cc" /><stop offset="1" stopColor="#ffffff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k355s)" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 1100} cy={(i * 139) % 640} r={1.4 + (i % 3)} fill="#fff" opacity={0.3 + 0.35 * wave(t, 2, i * 0.13)} />)}
      <circle cx={dx} cy={dy + 40} r={620} fill="url(#k355g)" opacity={0.85 + 0.1 * wave(t, 2)} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(${dx} ${dy}) rotate(${i * 30 + t * 30})`} d="M0 0L2000 -100V100Z" fill="#fff6d6" opacity={0.12} />)}
      {cl.slice(0, 5).map(([a, b, c], i) => <g key={i} transform={`translate(${((a + t * (i % 2 ? 1 : 1)) % 1) * 2500 - 290} ${180 + b * 560}) scale(${0.42 + c * 0.4})`} opacity={0.75}><Cloud c1="#ffe6ea" c2="#eea9c8" /></g>)}
      {/* pintu cahaya */}
      <g transform={`translate(${dx} ${dy + 150})`}><path d="M-128 20V-150a128 128 0 0 1 256 0V20Z" fill="#7a4a8e" /><path d="M-116 20V-150a116 116 0 0 1 232 0V20Z" fill="#e9b6d6" /><path d="M-88 20V-150a88 88 0 0 1 176 0V20Z" fill="url(#k355d)" /><path d="M-88 20V-150a88 88 0 0 1 88 -88L-60 -160V20Z" fill="#fff" />{[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d={`M88 20L${150 + wave(t, 1) * 8} 54V-140Q${150 + wave(t, 1) * 8} -214 88 -232Q${100} -190 88 -150Z`} fill={s > 0 ? '#a05aa8' : '#8a4a9a'} />)}</g>
      {/* anak tangga */}
      {Array.from({length: N}, (_, k) => N - 1 - k).map((i) => { const [x, y, s] = pos(i), gl = Math.max(0, wave(t, 2, -i / N)) ** 4, f = i / N; return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 0L-30 -56L150 -30L36 34Z" fill={`hsl(${330 - f * 20} ${60 + f * 20}% ${78 + f * 12}%)`} /><path d="M-150 0L36 34V88L-20 112L-70 74L-104 82L-150 40Z" fill={`hsl(${276 + f * 30} 38% ${42 + f * 22}%)`} /><path d="M36 34L150 -30V16L110 34L96 70L36 88Z" fill={`hsl(${270 + f * 30} 40% ${32 + f * 20}%)`} /><path d="M-150 0L36 34L150 -30" stroke="#fff3da" strokeWidth={5} fill="none" opacity={0.65} /><path d="M-150 0L-30 -56L150 -30L36 34Z" fill="#fff6cc" opacity={gl * 0.75} /><path d="M-90 22l20 26l-10 22M-10 44l14 30M80 8l-10 30" stroke="#2f1c52" strokeOpacity={0.35} strokeWidth={4} fill="none" />{i % 3 === 0 && <g fill="#7fc08a"><path d="M-120 -4q-8 -20 4 -30q4 16 4 28ZM-104 -8q0 -26 14 -34q0 18 -6 32Z" /></g>}
          {[0, 1].map((q) => <path key={q} d={`M${-60 + q * 90} ${130 + wave(t, 2, i * 0.2 + q * 0.4) * 9}l16 -12l14 12l-14 16Z`} fill="#6a4a9a" opacity={0.8} />)}</g>); })}
      {cl.slice(5).map(([a, b, c], i) => <g key={i} transform={`translate(${((a + t + i * 0.25) % 1) * 2700 - 390} ${900 + b * 150}) scale(${1 + c * 0.5})`}><Cloud c1="#fff4f2" c2="#d99ac6" /></g>)}<path d="M0 1080V1010Q300 960 620 1010T1240 1020T1920 1000V1080Z" fill="#fff0f2" opacity={0.85} />
      {Array.from({length: 20}, (_, i) => { const p = (t + i / 20) % 1, q = pos(p * (N - 1)); return <circle key={i} cx={q[0] + Math.sin(i * 9) * 60 * q[2]} cy={q[1] - 60 - (i % 5) * 16} r={(2 + (i % 3) * 2) * Math.sin(p * Math.PI)} fill="#fffbe0" />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
