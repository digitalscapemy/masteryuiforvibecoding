import {H, pulse, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const heart = (x: number, y: number, s: number) => `M${x} ${y + s * 0.9}C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.1} ${x} ${y - s * 0.35}C${x + s * 0.9} ${y - s * 1.1} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const IC = ['M-30 24V-6L0 -32L30 -6V24Z M-8 24V4H8V24', 'M-30 -14H30V26H-30Z M-12 -14V-26H12V-14', heart(0, 0, 26), 'M-28 20L-6 -12L8 6L16 -4L30 20Z M10 -22A7 7 0 1 0 24 -22A7 7 0 1 0 10 -22', star(0, 0, 32, 14), 'M0 -30V12M-16 -4L0 12L16 -4M-28 26H28', 'M-26 -26H26V26H-26Z M-26 -8H26 M-8 -8V26', 'M-30 0A30 30 0 1 0 30 0A30 30 0 1 0 -30 0M0 -18V0L14 10'];
const art = (t: number) => {
const k = hold(t, 0.08, 0.34, 0.74, 0.94), D = (d: string, a: number, b: number, i: any, w = 4) => <path key={i} d={d} fill="none" stroke="#3c35c9" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1.01 1.01" strokeDashoffset={1.005 - 1.005 * seg(k, a, b)} opacity={seg(k, a, a + 0.02)} />;
return <><B x={0} y={0} w={W} h={H} f="#fbfbff" /><g stroke="#3c35c9" strokeOpacity={0.07} strokeWidth={2}>{Array.from({length: 31}, (_, i) => <path key={i} d={`M${i * 64} 0V${H}`} />)}{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${i * 64 + 28}H${W}`} />)}</g>
<B x={200} y={120} w={1520} h={92} r={46} f="#fff" stroke="#3c35c9" strokeWidth={5} /><circle cx={262} cy={166} r={20} fill="#3c35c9" />{[0, 1, 2, 3].map((i) => <B key={i} x={420 + i * 190} y={158} w={120} h={16} r={8} f={i === 1 ? '#3c35c9' : '#c9c7f2'} />)}<path d={`M748 ${160 + 6 * (1 - k)}L760 ${172 - 12 * k + 6 * k * 0}L772 ${160 + 6 * (1 - k)}`} fill="none" stroke="#3c35c9" strokeWidth={5} strokeLinecap="round" /><B x={1500} y={142} w={170} h={48} r={24} f="#3c35c9" /><B x={1540} y={160} w={90} h={12} r={6} f="#fff" />
<clipPath id="c"><rect x={190} y={236} width={1540} height={Math.max(0, 560 * seg(k, 0, 0.45))} /></clipPath><g clipPath="url(#c)"><Sf x={240} y={250} w={1440} h={500} r={30} d={30} dy={16} o={0.12} c="#3c35c9" /><B x={240} y={244} w={1440} h={510} r={30} f="#fff" /></g>{D('M670 236L700 212L730 236H1650Q1680 236 1680 266V724Q1680 754 1650 754H270Q240 754 240 724V266Q240 236 270 236Z', 0, 0.5, 'f', 5)}
{IC.map((d, i) => { const x = 340 + (i % 4) * 250, y = 360 + Math.floor(i / 4) * 210, a = 0.35 + i * 0.05, h = pulse(t, 0.4 + i * 0.04, 0.025); return <g key={i} transform={`translate(${x} ${y - 10 * h})`}><circle r={58} fill={mix('#f1f0ff', '#cfccff', h)} opacity={seg(k, a, a + 0.1)} />{D(d, a, a + 0.25, i, 5)}<B x={-58} y={78} w={116 * seg(k, a + 0.1, a + 0.3)} h={11} r={5} f="#8d88e6" /><B x={-38} y={100} w={76 * seg(k, a + 0.15, a + 0.32)} h={8} r={4} f="#cfcdf5" /></g>; })}
{D('M1370 300H1620V560H1370Z', 0.4, 0.75, 'p', 5)}{D('M1370 520L1450 410L1510 480L1550 440L1620 530', 0.6, 0.9, 'q', 5)}{D('M1548 360A26 26 0 1 0 1600 360A26 26 0 1 0 1548 360', 0.65, 0.95, 'r', 5)}<Ln x={1372} y={596} w={240 * seg(k, 0.7, 1)} n={3} g={32} h={12} f="#b5b1f0" />
<Cur x={700 + 20 * wave(t, 1)} y={188 + 8 * wave(t, 1, 0.25)} s={0.9} f="#fff" k="#3c35c9" /></>;
};

export const U0209MegaMenuUnfold = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
