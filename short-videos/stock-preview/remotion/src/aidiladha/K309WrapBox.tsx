import {H, TAU, useT, W, wave} from '../lib';

type P3 = [number, number, number];
const CX = 1040, CY = 560, A = 190, HH = 230;
const iso = ([x, y, z]: P3) => [CX + (x - z) * 0.88, CY + (x + z) * 0.47 - y] as const;
const poly = (p: P3[]) => 'M' + p.map((q) => iso(q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const dirs = [[-1, 0], [0, -1], [1, 0], [0, 1]] as const; // dua belakang dahulu
export const K309WrapBox: React.FC = () => {
  const t = useT(), u = (t + 0.5) % 1, m = u < 0.5 ? u * 2 : 2 - u * 2; // 1 = siap dibalut pada frame 0
  const bow = S((m - 0.8) / 0.14);
  /** Kepak i: dinding (tinggi HH) berputar 0..90, kemudian bahagian atas 90..180. */
  const flap = (i: number, part: 0 | 1 | 2 = 0) => {
    const f1 = S((m - 0.1 - i * 0.05) / 0.3) * (Math.PI / 2), f2 = S((m - 0.42 - i * 0.055) / 0.2) * (Math.PI / 2), [dx, dz] = dirs[i], B = A + 5;
    const at = (d: number, w: number): P3 => { let out: number, up: number; if (d <= HH) { out = B + Math.cos(f1) * d; up = Math.sin(f1) * d; } else { const e = d - HH, a = f1 + f2; out = B + Math.cos(f1) * HH + Math.cos(a) * e; up = Math.sin(f1) * HH + Math.sin(a) * e + (f2 > 0.02 ? 3 + i : 0); } return dx ? [dx * out, up, w] : [w, up, dz * out]; };
    const w = B, T = HH + A + 14, shade = i === 0 ? '#5b2f9e' : i === 1 ? '#6a39b3' : i === 2 ? '#7c49cc' : '#5a2f9c', inside = '#f7ecd9';
    const vis = f1 > 1.05 && i > 1, face = i > 1 ? vis : false, c1 = face ? shade : inside, c2 = f1 + f2 > 1.9 ? '#9566e0' : face ? shade : inside;
    const pt: P3[] = []; for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) pt.push(at(30 + b * 56, -w + 42 + a * 78));
    return (
      <g key={i}>
        {part < 2 && <path d={poly([at(0, -w), at(0, w), at(HH, w), at(HH, -w)])} fill={c1} stroke="#3a1c6b" strokeOpacity={0.25} strokeWidth={2} />}
        {part < 2 && face && pt.map((p, k) => { const q = iso(p); return <path key={k} transform={`translate(${q[0]} ${q[1]}) skewY(${i === 2 ? -28 : 28})`} d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill="#f8c84a" />; })}
        {part !== 1 && <path d={poly([at(HH, -w), at(HH, w), at(T, w * (1 - 0.5 * S((m - 0.42) / 0.2) * 0)), at(T, -w)])} fill={c2} stroke="#3a1c6b" strokeOpacity={0.35} strokeWidth={2} />}
      </g>
    );
  };
  const base = A + 5, L = base + HH + A + 14, sheetLeft = 1 - S((m - 0.1) / 0.5);
  const band = (p: P3[], c: string) => <path d={poly(p)} fill={c} />;
  const rb = 26, y = HH + 9;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k309b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd65c" /><stop offset="1" stopColor="#f6a93a" /></linearGradient><radialGradient id="k309s"><stop offset="0" stopColor="#8a4a0c" stopOpacity="0.55" /><stop offset="1" stopColor="#8a4a0c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k309b)" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-300 + i * 260} 1080L${-300 + i * 260 + 2000} 12`} stroke="#fff" strokeOpacity={0.13} strokeWidth={3} />)}
      <ellipse cx={CX} cy={CY + 40} rx={330 + sheetLeft * 420} ry={190 + sheetLeft * 200} fill="url(#k309s)" />
      <path d={poly([[-base, 0, -base], [base, 0, -base], [base, 0, base], [-base, 0, base]])} fill="#efe0c6" />
      {m < 0.44 ? flap(0) : flap(0, 1)}{m < 0.5 ? flap(1) : flap(1, 1)}
      <path d={poly([[A, 0, -A], [A, 0, A], [A, HH, A], [A, HH, -A]])} fill="#c98b56" /><path d={poly([[-A, 0, A], [A, 0, A], [A, HH, A], [-A, HH, A]])} fill="#a86c3c" /><path d={poly([[-A, HH, -A], [A, HH, -A], [A, HH, A], [-A, HH, A]])} fill="#e0a871" />
      <path d={poly([[-A, HH + 1, -14], [A, HH + 1, -14], [A, HH + 1, 14], [-A, HH + 1, 14]])} fill="#f4d9a6" />
      {flap(2, 1)}{flap(3, 1)}{m >= 0.44 && flap(0, 2)}{m >= 0.5 && flap(1, 2)}{flap(2, 2)}{flap(3, 2)}
      {bow > 0 && <g opacity={Math.min(1, bow * 3)}>
        {band([[A + 7, y * (1 - bow), -rb], [A + 7, y * (1 - bow), rb], [A + 7, y, rb], [A + 7, y, -rb]], '#ffd65c')}{band([[-rb, y * (1 - bow), A + 7], [rb, y * (1 - bow), A + 7], [rb, y, A + 7], [-rb, y, A + 7]], '#eeb437')}
        {band([[-(A + 7), y, -rb], [A + 7, y, -rb], [A + 7, y, rb], [-(A + 7), y, rb]], '#ffe27f')}{band([[-rb, y + 1, -(A + 7)], [rb, y + 1, -(A + 7)], [rb, y + 1, A + 7], [-rb, y + 1, A + 7]], '#ffe27f')}
        <g transform={`translate(${CX} ${CY - y - 6}) scale(${bow}) rotate(${wave(t, 3) * 2})`}><path d="M0 0C-60 -120 -190 -100 -150 -30C-130 4 -50 10 0 0Z" fill="#ffd65c" stroke="#c98a1c" strokeWidth={3} /><path d="M0 0C60 -120 190 -100 150 -30C130 4 50 10 0 0Z" fill="#ffcf44" stroke="#c98a1c" strokeWidth={3} /><path d="M-20 -10C-70 -76 -130 -70 -118 -40C-104 -16 -50 -8 -20 -10ZM20 -10C70 -76 130 -70 118 -40C104 -16 50 -8 20 -10Z" fill="#d6951f" /><path d="M-8 6L-110 92L-76 90L-66 116L14 14ZM8 6L116 80L82 84L78 110L-8 14Z" fill="#f3b934" /><ellipse cy={-4} rx={28} ry={23} fill="#ffe27f" stroke="#c98a1c" strokeWidth={3} /></g>
      </g>}
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU, d = 360 + 90 * bow, p = bow * (1 - bow) * 4; return <path key={i} transform={`translate(${CX + Math.cos(a) * d} ${CY - 130 + Math.sin(a) * d * 0.72}) scale(${p * (i % 2 ? 1 : 1.6)})`} d="M0 -22L6 -6L22 0L6 6L0 22L-6 6L-22 0L-6 -6Z" fill="#fff" />; })}
      <g transform="translate(300 860)"><ellipse cx={0} cy={26} rx={150} ry={30} fill="url(#k309s)" /><circle r={74} fill="none" stroke="#e8553d" strokeWidth={44} /><circle r={74} fill="none" stroke="#ff8d74" strokeWidth={5} strokeDasharray="22 16" strokeDashoffset={-t * 38 * 4} /><path d={`M96 0Q190 ${-60 + wave(t, 2) * 14} 250 20T420 10`} stroke="#e8553d" strokeWidth={26} fill="none" /></g>
    </svg>
  );
};
