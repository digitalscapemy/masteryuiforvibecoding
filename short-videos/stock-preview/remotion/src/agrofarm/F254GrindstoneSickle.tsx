import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu tiga warna: batu canai berpedal mengasah sabit yang dipegang pengapit kayu. */
const INK = '#1d1a18', PAPER = '#efe2c6', RED = '#c23b22';
const rnd = mulberry32(254);
/** Garisan pahat meruncing. */
const cut = (x: number, y: number, x2: number, y2: number, w: number, b = 0) => {
  const dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, mx = (x + x2) / 2 + nx * b, my = (y + y2) / 2 + ny * b;
  return `M${x.toFixed(1)} ${y.toFixed(1)}Q${(mx + nx * w).toFixed(1)} ${(my + ny * w).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}Q${(mx - nx * w).toFixed(1)} ${(my - ny * w).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`;
};
const C = {x: 1230, y: 560, r: 285};
const RAYS = Array.from({length: 84}, (_, i) => { const a = (i / 84) * TAU, r0 = 420 + rnd() * 60, r1 = 900 + rnd() * 900; return cut(C.x + Math.cos(a) * r0, C.y + Math.sin(a) * r0, C.x + Math.cos(a) * r1, C.y + Math.sin(a) * r1, 5 + rnd() * 7); }).join('');
const STONE = Array.from({length: 12}, (_, k) => Array.from({length: 7}, (_, j) => { const a = (k / 12) * TAU + (j % 3) * 0.13, r = 100 + j * 26, w = 0.16 + (j % 2) * 0.1; return cut(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a + w) * r, Math.sin(a + w) * r, 3.4, -r * w * w * 0.12); }).join('')).join('');
const FLOOR = Array.from({length: 120}, () => { const x = rnd() * W, y = 930 + rnd() * 150; return cut(x, y, x + 60 + rnd() * 170, y + (rnd() - 0.5) * 8, 2 + rnd() * 3); }).join('');
const SPK = Array.from({length: 54}, (_, i) => ({p: i / 54, a: 2.95 + (rnd() - 0.5) * 0.8, v: 380 + rnd() * 460, k: 3 + Math.floor(rnd() * 3), w: 3 + rnd() * 4}));
const wood = (x: number, y: number, x2: number, y2: number, w: number, seed: number) => {
  const r = mulberry32(seed), l = Math.hypot(x2 - x, y2 - y), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
  return <g transform={`translate(${x} ${y}) rotate(${a})`}><rect y={-w / 2} width={l} height={w} fill={INK} /><path d={Array.from({length: Math.round(l / 16)}, () => { const s = r() * l * 0.9; return cut(s, -w / 2 + 7 + r() * (w - 14), Math.min(l - 4, s + 40 + r() * 90), -w / 2 + 7 + r() * (w - 14) * 0.98, 1.7); }).join('')} fill={PAPER} /><path d={cut(4, -w / 2 + 4, l - 4, -w / 2 + 4, 2.6)} fill={PAPER} /></g>;
};

export const F254GrindstoneSickle: React.FC = () => {
  const t = useT();
  const rot = -t * 720, cr = (rot * Math.PI) / 180;
  const cx = C.x + Math.cos(cr) * 62, cy = C.y + Math.sin(cr) * 62, ped = 6 + Math.sin(cr) * 7;
  const jig = Math.round(wave(t, 8) * 2);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <path d={RAYS} fill="#dfc79a" />
        <circle cx={C.x} cy={C.y} r={390} fill="#e2b557" opacity={0.85} />
        <path d="M0 930C400 914 1500 916 1920 930V1080H0Z" fill={INK} /><path d={FLOOR} fill={PAPER} />
        {/* kaki rangka belakang */}
        {wood(1080, 600, 960, 985, 38, 5)}{wood(1390, 600, 1510, 985, 38, 6)}
        {/* pedal + rod */}
        <g transform={`translate(990 940) rotate(${-ped})`}>{wood(0, 0, 440, 0, 28, 7)}</g>
        <path d={`M${cx} ${cy}L${990 + 330 * Math.cos((ped * Math.PI) / 180)} ${940 - 330 * Math.sin((ped * Math.PI) / 180)}`} stroke={INK} strokeWidth={14} /><path d={`M${cx} ${cy}L${990 + 330 * Math.cos((ped * Math.PI) / 180)} ${940 - 330 * Math.sin((ped * Math.PI) / 180)}`} stroke={PAPER} strokeWidth={3} />
        {/* batu */}
        <g transform={`translate(${C.x} ${C.y})`}>
          <circle r={C.r + 7} fill={INK} /><circle r={C.r - 7} fill="#b9ab90" />
          <g transform={`rotate(${rot})`}><path d={STONE} fill={INK} /><path d={STONE} fill={PAPER} transform="rotate(11) scale(.97)" opacity={0.75} />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d={cut(60, 0, 270, 30, 6, 12)} fill={INK} />)}<circle r={62} fill={INK} /><rect x={-34} y={-34} width={68} height={68} fill={RED} stroke={PAPER} strokeWidth={5} /></g>
          <path d={`M-${C.r - 26} -60A${C.r - 26} ${C.r - 26} 0 0 1 -90 -${C.r - 44}`} stroke={PAPER} strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
        {/* engkol */}
        <path d={`M${C.x} ${C.y}L${cx} ${cy}`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${C.x} ${C.y}L${cx} ${cy}`} stroke={RED} strokeWidth={14} strokeLinecap="round" /><circle cx={cx} cy={cy} r={16} fill={INK} /><circle cx={cx} cy={cy} r={7} fill={PAPER} />
        {/* rangka depan */}
        {wood(1010, 640, 900, 1000, 46, 8)}{wood(1450, 640, 1560, 1000, 46, 9)}{wood(930, 648, 1530, 648, 48, 10)}
        <g transform={`translate(${C.x} 610)`}><path d="M-64 14V-46C-64 -108 64 -108 64 -46V14Z" fill={INK} /><path d="M-46 8V-44C-46 -86 46 -86 46 -44V8Z" fill={RED} /><circle cy={-48} r={26} fill={INK} /><circle cy={-48} r={12} fill={PAPER} /></g>
        {/* sabit pada pengapit */}
        <g transform={`translate(${jig} ${-jig})`}>
          {wood(930, 640, 752, 236, 34, 11)}
          <g transform="translate(1544 34) scale(-1 1)">
          <path d="M1026 346C1000 236 880 140 730 158C620 172 545 250 540 352C584 262 650 220 736 220C850 220 930 280 986 372Z" fill={INK} /><path d="M1012 336C980 246 876 160 736 176C650 186 592 236 566 296C616 226 680 202 742 203C850 204 932 262 984 350Z" fill={PAPER} />
          <path d={Array.from({length: 26}, (_, i) => { const a = -2.75 + i * 0.105; return cut(770 + Math.cos(a) * 196, 372 + Math.sin(a) * 178, 770 + Math.cos(a + 0.03) * 178, 372 + Math.sin(a + 0.03) * 160, 2.2); }).join('')} fill={INK} />
          <g transform="translate(980 340) rotate(58)"><rect x={-10} y={-26} width={180} height={52} rx={22} fill={INK} /><rect x={2} y={-17} width={156} height={34} rx={15} fill={RED} /><path d={cut(14, -6, 140, -8, 2.5) + cut(20, 5, 130, 6, 2)} fill={INK} /><rect x={-14} y={-28} width={24} height={56} fill={INK} /></g>
          </g>
          <path d="M716 196L786 178L804 250L734 268Z" fill={INK} /><circle cx={760} cy={222} r={11} fill={RED} stroke={PAPER} strokeWidth={4} />
        </g>
        {/* bunga api */}
        {SPK.map((s, i) => {
          const q = (t * s.k + s.p) % 1, x0 = 1000, y0 = 392, px = (z: number) => x0 + Math.cos(s.a) * s.v * z, py = (z: number) => y0 + Math.sin(s.a) * s.v * z * 0.7 + 420 * z * z;
          const l = Math.max(0, q - 0.09);
          return <path key={i} d={cut(px(l), py(l), px(q), py(q), s.w * Math.sin(Math.PI * Math.min(1, q + 0.08)))} fill={i % 3 ? RED : INK} />;
        })}
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={INK} strokeWidth={9} />
      </svg>
    </AbsoluteFill>
  );
};
