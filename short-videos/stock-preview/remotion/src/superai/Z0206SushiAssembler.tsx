// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };
/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const K = 6, TOP = ['#ff8a5c', '#ffd23f', '#ff6b6b'];
const Plate = ({x, y, k, n}) => { const [a, b] = iso(x, y, 46); return <g transform={`translate(${a} ${b})`}><ellipse cy={6} rx={62} ry={34} fill="#1f5a56" opacity={0.35} /><ellipse rx={60} ry={33} fill="#fff" /><ellipse rx={46} ry={24} fill={['#bfe3dc', '#ffd9c2'][n % 2]} /><path d="M-34 -8V-22Q-34 -40 0 -40Q34 -40 34 -22V-6Q34 12 0 12Q-34 10 -34 -8Z" fill="#f3efe2" /><path d="M0 12Q34 12 34 -6V-22Q20 -14 0 -14Z" fill="#dcd6c4" />{k && <g><path d="M-42 -18Q-44 -36 -20 -44Q10 -56 38 -42Q50 -34 42 -18Q20 -6 0 -10Q-24 -10 -42 -18Z" fill={TOP[n % 3]} />{[-22, -4, 14].map((q) => <path key={q} d={`M${q} -46q10 14 6 34`} stroke="#fff" strokeOpacity={0.65} strokeWidth={4} fill="none" />)}</g>}</g>; };
/** Dapur mini isometrik: lengan meletak topping atas nasi di tali sawat. */
export const Z0206SushiAssembler: React.FC = () => {
  const t = useT();
  const st = (t * K) % 1, mv = ez((st - 0.62) / 0.38), step = Math.floor(t * K), d = ez(kf(st, [0, 0], [0.22, 1], [0.34, 1], [0.56, 0])), has = st < 0.28 || st > 0.79, hn = ((step - (st > 0.5 ? 2 : 3) + 60) % K) % 3;
  const back = ez(kf(st, [0, 0], [0.56, 0], [0.74, 1], [0.84, 1], [0.999, 0])), hx = -40 + back * 190, hy = -30 - back * 170, hz = 250 - d * 128 - (back > 0.5 ? pulse(st, 0.79, 0.05) * 128 : 0);
  const [gx, gy] = iso(hx, hy, hz), rail = iso(hx, hy, 380);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9efe6" /><stop offset="1" stopColor="#a9d6cb" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
<g transform="translate(900 640) scale(1.16)"><path d={`M${iso(-460, -330).join(' ')}L${iso(520, -330).join(' ')}L${iso(520, 420).join(' ')}L${iso(-460, 420).join(' ')}Z`} fill="#7fb8ab" opacity={0.5} transform="translate(0 64)" />
<Ib x={-440} y={-330} z={-50} w={900} d={640} h={34} c={['#f7e6cd', '#d9b98e', '#e8cda6']} />
{Array.from({length: 11}, (_, i) => <path key={i} d={`M${iso(-440 + i * 90, -330, -15).join(' ')}L${iso(-440 + i * 90, 310, -15).join(' ')}`} stroke="#e3cba6" strokeWidth={2} />)}
<Ib x={-420} y={-310} z={-16} w={860} d={120} h={80} c={['#3f8f86', '#22605a', '#2f766e']} />{[0, 1, 2].map((i) => <g key={i}><Ib x={60 + i * 110} y={-296} z={64} w={92} d={92} h={18} c={['#fff', '#cfd8d5', '#e4ebe8']} />{[0, 1, 2, 3].map((j) => { const [a, b] = iso(84 + i * 110 + (j % 2) * 42, -272 + (j >> 1) * 40, 86); return <ellipse key={j} cx={a} cy={b} rx={22} ry={11} fill={TOP[(i + 1) % 3]} />; })}</g>)}
<Ib x={-300} y={-290} z={64} w={100} d={90} h={80} c={['#eaf1ef', '#aebbb8', '#ccd6d3']} />{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1, [a, b] = iso(-250, -245, 150 + u * 130); return <circle key={i} cx={a + wave(u, 1, i * 0.3) * 12} cy={b} r={14 + u * 24} fill="#fff" opacity={0.55 * Math.sin(Math.PI * u)} />; })}
<Ib x={-440} y={-110} z={-16} w={900} d={160} h={56} c={['#37474f', '#1f2b31', '#2b3940']} />
{Array.from({length: 31}, (_, i) => { const x = -440 + (((i * 30 + (step + mv) * 150) % 930) + 930) % 930; return x < 458 && <path key={i} d={`M${iso(x, -98, 40).join(' ')}L${iso(x, 38, 40).join(' ')}`} stroke="#52666f" strokeWidth={4} />; })}
{Array.from({length: K + 1}, (_, i) => { const x = -490 + (i + mv) * 150, n = (step - i + 60) % K; return x > -446 && x < 440 && <Plate key={i} x={x} y={-30} k={i > 3 || (i === 3 && st > 0.28)} n={n} />; })}
<Ib x={-460} y={-130} z={-16} w={50} d={200} h={130} c={['#ff9d76', '#c9613c', '#e37d55']} /><Ib x={430} y={-130} z={-16} w={50} d={200} h={130} c={['#ff9d76', '#c9613c', '#e37d55']} />
<Ib x={-380} y={120} z={-16} w={150} d={130} h={36} c={['#c98f5a', '#8f5c33', '#ad7444']} /><Ib x={-360} y={170} z={20} w={110} d={16} h={8} c={['#eef3f2', '#a9b4b1', '#c6cfcc']} />{[0, 1, 2].map((i) => { const [a, b] = iso(160 + i * 70, 190, -14); return <g key={i} transform={`translate(${a} ${b})`}><ellipse rx={28} ry={15} fill="#22605a" /><ellipse cy={-5} rx={28} ry={15} fill="#4fa59a" /><ellipse cy={-6} rx={19} ry={9} fill={['#5b2d1c', '#9bc24d', '#ffd9e0'][i]} /></g>; })}
<Ib x={300} y={-200} z={-16} w={60} d={60} h={430} c={['#fff', '#b9c9c5', '#dce7e4']} /><Ib x={-60} y={hy - 40} z={380} w={400} d={36} h={30} c={['#ffcf5c', '#c9922a', '#e7b243']} /><Ib x={300} y={-240} z={384} w={60} d={270} h={30} c={['#fff', '#b9c9c5', '#dce7e4']} />
<ellipse cx={iso(hx, hy, 46)[0]} cy={iso(hx, hy, 46)[1]} rx={34} ry={17} fill="#000" opacity={0.18} />
<path d={`M${rail[0]} ${rail[1]}V${gy - 70}`} stroke="#8fa39e" strokeWidth={20} /><path d={`M${rail[0] - 4} ${rail[1]}V${gy - 70}`} stroke="#fff" strokeWidth={6} /><rect x={gx - 30} y={gy - 110} width={60} height={46} rx={10} fill="#22605a" /><circle cx={gx} cy={gy - 88} r={8} fill={has ? '#ffd23f' : '#7fe0c8'} />
<path d={`M${gx - 20} ${gy - 66}l${has ? -18 : -26} 24l8 24M${gx + 20} ${gy - 66}l${has ? 18 : 26} 24l-8 24`} stroke="#37474f" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />{has && <path transform={`translate(${gx} ${gy})`} d="M-42 -18Q-44 -36 -20 -44Q10 -56 38 -42Q50 -34 42 -18Q20 -6 0 -10Q-24 -10 -42 -18Z" fill={TOP[hn]} />}
</g>
    </svg></AbsoluteFill>
  );
};
