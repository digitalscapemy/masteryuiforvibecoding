import {H, mulberry32, TAU, useT, W} from '../lib';

const N = 3, SP = 470, CX = 1180, CY = 640;
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
/** Bentuk biri-biri satu garis luar: badan gebu, kepala, kaki. */
const SHAPE = 'M-120 60C-172 60 -176 0 -140 -14C-160 -66 -104 -96 -70 -74C-50 -116 14 -116 30 -76C58 -104 98 -92 102 -62C128 -78 166 -60 164 -26C186 -16 186 18 160 26C140 34 122 26 116 12C112 40 96 54 78 58L74 116Q58 128 44 116L42 66H-52L-56 116Q-72 128 -86 116L-90 62C-102 66 -112 64 -120 60Z';
const r = mulberry32(8), flour = Array.from({length: 260}, () => [r() * W, r() * H, 1.5 + r() * 5, r()]), crumbs = Array.from({length: 60}, () => [r(), r(), 2 + r() * 5]);
const edge = (y: number, s: number) => Array.from({length: 141}, (_, i) => { const x = -SP + (i / 140) * SP * 7; return `${x} ${y + s * (12 * Math.sin((x / SP) * TAU * 2) + 7 * Math.sin((x / SP) * TAU * 5 + 1))}`; });
const DOUGH = `M${edge(400, 1).join('L')}L${edge(900, -1).reverse().join('L')}Z`;

export const K308CookieCutter: React.FC = () => {
  const t = useT(), c = (t * N) % 1, slide = S((c - 0.62) / 0.36), down = S((c - 0.02) / 0.2) * (1 - S((c - 0.4) / 0.2)), cut = c > 0.2;
  const dx = -slide * SP, h = 1 - down, press = down > 0.98 ? 1 : 0;
  const cookie = (x: number, k: number, done: number) => (
    <g key={k} transform={`translate(${x} ${CY})`}>
      <path d={SHAPE} fill="#b98a52" transform="translate(3 4) scale(1.035)" opacity={0.75} /><path d={SHAPE} fill="#f6deb0" stroke="#d3a868" strokeWidth={5} />
      <path d="M-120 -30C-100 -80 -70 -60 -60 -52" stroke="#fff3d6" strokeWidth={9} fill="none" strokeLinecap="round" />
      {done > 0 && <g opacity={done}><circle cx={140} cy={-24} r={7} fill="#6b3f22" />{[[-90, -20], [-40, -50], [-30, 10], [20, -30], [60, 14], [-86, 30]].map(([a, b], i) => <path key={i} d={`M${a - 13} ${b}a13 13 0 1 1 15 13`} stroke="#d9ae6d" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>}
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k308w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f6243" /><stop offset="1" stopColor="#6a432b" /></linearGradient>
        <linearGradient id="k308d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe7bf" /><stop offset="1" stopColor="#edcf98" /></linearGradient>
        <linearGradient id="k308m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#b9c2c9" /><stop offset="0.55" stopColor="#f3f6f8" /><stop offset="1" stopColor="#7f8b94" /></linearGradient>
        <linearGradient id="k308p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9bd84" /><stop offset="0.5" stopColor="#d09a5b" /><stop offset="1" stopColor="#9a6632" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k308w)" />
      {Array.from({length: 7}, (_, i) => <g key={i}><path d={`M0 ${i * 180 - 20}H1920`} stroke="#4c2d1b" strokeWidth={5} opacity={0.6} /><path d={`M0 ${i * 180 + 50}Q600 ${i * 180 + 20} 1100 ${i * 180 + 66}T1920 ${i * 180 + 40}M0 ${i * 180 + 110}Q800 ${i * 180 + 130} 1920 ${i * 180 + 96}`} stroke="#54331f" strokeWidth={3} opacity={0.4} fill="none" /></g>)}
      {flour.map(([x, y, s, o], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff8e8" opacity={0.15 + o * 0.5} />)}
      <ellipse cx={420} cy={170} rx={300} ry={90} fill="#fff8e8" opacity={0.16} />
      <g transform="translate(0 0)"><rect x={960} y={100} width={820} height={120} rx={58} fill="#2e190d" opacity={0.35} transform="translate(16 26)" /><rect x={880} y={138} width={980} height={42} rx={20} fill="#a4463a" /><rect x={990} y={96} width={760} height={126} rx={26} fill="url(#k308p)" /><path d="M1010 128H1730" stroke="#fff1d6" strokeWidth={8} opacity={0.5} strokeLinecap="round" /></g>
      <g transform={`translate(${dx} 0)`}>
        <path d={DOUGH} fill="#3a2110" opacity={0.35} transform="translate(8 16)" /><path d={DOUGH} fill="#d7b075" transform="translate(0 7)" /><path d={DOUGH} fill="url(#k308d)" />
        {[0, 1, 2, 3, 4, 5, 6].map((j) => crumbs.map(([x, y, s], i) => i % 3 ? null : <circle key={`${j}${i}`} cx={-SP + (j + x) * SP} cy={440 + y * 420} r={s} fill="#fffaf0" opacity={0.55} />))}
        {[-4, -3, -2, -1].map((k) => cookie(CX + k * SP, k, 1))}
        {cut && cookie(CX, 0, slide)}
      </g>
      {/* kepingan di kiri dah ada mata; yang baru dapat mata bila bergerak */}
      <g transform={`translate(${CX + h * 26} ${CY + h * 50})`} opacity={0.42 - h * 0.18}><path d={SHAPE} fill="none" stroke="#3a2110" strokeWidth={24} transform={`scale(${1.04 + h * 0.06})`} /></g>
      <g transform={`translate(${CX - h * 10} ${CY - h * 90}) scale(${1.03 + h * 0.12})`}>
        <path d={SHAPE} fill="none" stroke="#66727b" strokeWidth={22} transform={`translate(${4 + h * 5} ${7 + h * 9})`} strokeLinejoin="round" /><path d={SHAPE} fill="none" stroke="url(#k308m)" strokeWidth={20} strokeLinejoin="round" /><path d={SHAPE} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" transform="translate(-4 -5)" opacity={0.9} />
      </g>
      {press === 1 && crumbs.slice(0, 14).map(([a, b, s], i) => <circle key={i} cx={CX + Math.cos(a * TAU) * (190 + b * 30)} cy={CY + Math.sin(a * TAU) * (140 + b * 20)} r={s} fill="#fffaf0" opacity={0.7} />)}
    </svg>
  );
};
