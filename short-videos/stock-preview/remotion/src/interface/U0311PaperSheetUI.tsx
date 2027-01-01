import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const a = hold(t, 0.06, 0.2, 0.56, 0.7), b = hold(t, 0.2, 0.34, 0.7, 0.84), c = hold(t, 0.34, 0.46, 0.8, 0.94), Sht = ({x, y, w, h, r = 0, c: f, e = 20, children}: any) => <g transform={`translate(${x} ${y})`}><Sf x={0} y={0} w={w} h={h} r={r} d={e} dy={e * 0.7} o={0.34} c="#04282b" /><B x={0} y={0} w={w} h={h} r={r} f={f} />{children}</g>;
return <><B x={0} y={0} w={W} h={H} f="#0f7c80" /><Sht x={620} y={-40} w={1400} h={1180} c="#1a9a9b" e={30} /><Sht x={lerp(980, 820, a)} y={-40} w={1200} h={1180} c="#f3f0e8" e={36}><g transform="translate(0 40)"><B x={0} y={0} w={1200} h={150} f="#ff6f59" /><circle cx={90} cy={76} r={24} fill="#fff" /><B x={150} y={62} w={230} h={28} r={14} f="#fff" />{[0, 1].map((i) => <circle key={i} cx={860 + i * 70} cy={76} r={17} fill="#fff" opacity={0.8} />)}</g></Sht>
{[0, 1, 2].map((i) => { const k = hold(t, 0.14 + i * 0.05, 0.3 + i * 0.05, 0.62 + i * 0.04, 0.78 + i * 0.04); return <Sht key={i} x={lerp(2000, 920, k)} y={230 + i * 262} w={880} h={226} r={10} c="#ffffff" e={18}><B x={0} y={0} w={250} h={226} r={10} f={['#ffc857', '#1a9a9b', '#ff6f59'][i]} />{i === 0 && <circle cx={125} cy={113} r={56} fill="#fff" />}{i === 1 && <path d="M0 226L90 96L150 170L190 120L250 200V216Q250 226 240 226Z" fill="#fff" />}{i === 2 && <path d={star(125, 113, 62, 30, 6, -0.25 + t / 6)} fill="#fff" />}<B x={290} y={44} w={[330, 270, 380][i]} h={24} r={12} f="#12383b" /><Ln x={290} y={96} w={480} n={3} g={32} h={13} f="#c9d3d2" k={i} /></Sht>; })}
<Sht x={lerp(1150, 1560, b) + 0} y={lerp(1120, 800, b)} w={170} h={170} r={85} c="#ffc857" e={26}><path d="M85 48V122M48 85H122" stroke="#12383b" strokeWidth={15} strokeLinecap="round" transform={`rotate(${135 * b} 85 85)`} /></Sht><Sht x={lerp(760, 690, c)} y={-20} w={lerp(20, 170, c)} h={1120} c="#12383b" e={34}>{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={seg(c, 0.5, 1)}><circle cx={85} cy={150 + i * 120} r={28} fill={i === 1 ? '#ff6f59' : '#2f6064'} /></g>)}</Sht></>;
};

export const U0311PaperSheetUI = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
