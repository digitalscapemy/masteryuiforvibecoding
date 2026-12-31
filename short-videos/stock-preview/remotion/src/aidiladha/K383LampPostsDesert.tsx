import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, VX = 1190, VY = 560, N = 13, r = mulberry32(83), st = Array.from({length: 120}, () => [r() * W, r() ** 1.5 * 520, r()]);
/** Tiang ke-i: melengkung mengikut permukaan pasir menuju bintang. */
const at = (i: number): [number, number, number] => { const d = 0.92 * Math.pow(1.3, i), k = 1 / d; return [VX - 860 * k + Math.sin(i * 0.62 + 0.3) * 330 * k, VY + 440 * k + Math.sin(i * 0.9) * 26 * k, k]; };
export const K383LampPostsDesert: React.FC = () => {
  const t = useT(), u = (t + 0.52) % 1, on = (i: number) => S((u - 0.04 - i * 0.034) / 0.035) * (1 - S((u - 0.84 - i * 0.004) / 0.09)), star = S((u - 0.46) / 0.12) * (1 - S((u - 0.86) / 0.1));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k383s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1b4a" /><stop offset="0.55" stopColor="#3f4a94" /><stop offset="0.85" stopColor="#d9828a" /><stop offset="1" stopColor="#f7b57a" /></linearGradient><linearGradient id="k383d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8655c" /><stop offset="1" stopColor="#3a2348" /></linearGradient><radialGradient id="k383g"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ffc861" stopOpacity="0.45" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={600} fill="url(#k383s)" />{st.map(([x, y, p], i) => <circle key={i} cx={x} cy={y} r={0.8 + p * 1.9} fill="#fff" opacity={0.3 + 0.4 * wave(t, 2, p)} />)}
      <g transform={`translate(${VX} 250)`}><circle r={330} fill="url(#k383g)" opacity={0.35 + star * 0.6} /><path transform={`scale(${0.8 + star * 0.4 + 0.04 * wave(t, 3)})`} d="M0 -110Q6 -8 110 0Q6 8 0 110Q-6 8 -110 0Q-6 -8 0 -110Z" fill="#fffbe6" /><path transform={`rotate(45) scale(${0.36 + star * 0.22})`} d="M0 -110Q6 -8 110 0Q6 8 0 110Q-6 8 -110 0Q-6 -8 0 -110Z" fill="#fff3c4" /><path d="M-3 60L0 330L3 60Z" fill="#fff3c4" opacity={0.25 + star * 0.5} /></g>
      <path d="M0 560Q260 500 560 552T1100 548T1920 520V640H0Z" fill="#7a5a92" /><path d="M0 590Q400 530 900 574T1920 556V700H0Z" fill="#8f5f84" />
      <path d="M0 640Q500 540 1190 562Q1600 580 1920 640V1080H0Z" fill="url(#k383d)" />{Array.from({length: 13}, (_, i) => { const y = 650 + i * i * 2.4 + i * 7; return <path key={i} d={`M-20 ${y}Q${300} ${y - 26 + wave(t, 1, i * 0.08) * 7} ${620} ${y + 6}T${1500} ${y - 6}`} stroke="#ffd0a0" strokeOpacity={0.12} strokeWidth={2 + i * 0.4} fill="none" />; })}
      <path d="M1190 562Q900 640 1120 720Q1420 830 900 1080H1920V640Q1600 580 1190 562Z" fill="#2f1c42" opacity={0.88} />
      {/* jalan cahaya di pasir */}
      {Array.from({length: N}, (_, i) => N - 1 - i).map((i) => { const [x, y, k] = at(i), L = on(i), h = 430 * k, sw = wave(t, 2, i * 0.11) * 3, fl = 0.92 + 0.08 * wave(t, 7, i * 0.3); return (
        <g key={i}><ellipse cx={x + 40 * k} cy={y} rx={300 * k} ry={56 * k} fill="url(#k383g)" opacity={L * 0.85 * fl} /><ellipse cx={x + 6 * k} cy={y + 2 * k} rx={34 * k} ry={9 * k} fill="#1a0f2c" opacity={0.6} />
          <g transform={`translate(${x} ${y}) scale(${k})`}><path d={`M-9 0L-5 -${h / k}H5L9 0Z`} fill="#1a1430" /><path d="M4 -400L7 0H10L6 -400Z" fill="#ffc861" opacity={L * 0.8} /><path d="M-16 0L-12 -34H12L16 0Z" fill="#1a1430" /><path d="M0 -424C0 -470 70 -478 84 -440" stroke="#1a1430" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform={`translate(84 -438) rotate(${sw})`}><circle cy={56} r={210} fill="url(#k383g)" opacity={L * fl} /><path d="M-26 20H26L18 0H-18Z" fill="#1a1430" /><path d="M-24 22H24L18 86H-18Z" fill={L > 0.02 ? `rgba(255,${200 + L * 40},${120 + L * 90},${0.25 + L * 0.75})` : '#3a3458'} /><path d="M-24 22L-18 86M24 22L18 86M0 22V86M-20 88H20" stroke="#1a1430" strokeWidth={5} /></g></g></g>); })}
      {Array.from({length: 18}, (_, i) => { const p = (t * 2 + i / 18) % 1; return <path key={i} d={`M${p * 2100 - 90} ${660 + (i * 67) % 400}h${40 + (i % 4) * 22}`} stroke="#ffe0b4" strokeOpacity={Math.sin(p * Math.PI) * 0.3} strokeWidth={2.5} strokeLinecap="round" />; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
