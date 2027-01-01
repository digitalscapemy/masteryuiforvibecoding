import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const f = (i: number) => hold(t, 0.06 + i * 0.13, 0.15 + i * 0.13, 0.86, 0.96);
const Pp = ({x, y, w, h, r, c, d = 12}: any) => <><Sf x={x} y={y} w={w} h={h} r={r} d={d} dy={d * 0.8} o={0.3} c="#1c3a28" /><B x={x} y={y} w={w} h={h} r={r} f={c} /><B x={x + 1} y={y + 1} w={w - 2} h={h - 2} r={r} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} /></>;
return <><B x={0} y={0} w={W} h={H} f="#2f6b4a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${120 + i * 250}C400 ${20 + i * 250 + 30 * wave(t, 1, i / 4)} 700 ${260 + i * 250} 1100 ${140 + i * 250}S1700 ${40 + i * 250} 1920 ${170 + i * 250}V1080H0Z`} fill={['#387a55', '#43895f', '#55996e', '#6bab80'][i]} />)}
<g transform="rotate(-3 720 540)"><Pp x={200} y={70} w={900} h={940} r={26} c="#f7f0de" d={40} /><Pp x={240} y={110} w={820} h={120} r={18} c="#f2c36b" /><B x={280} y={146} w={260} h={20} r={10} f="#7c5212" /><B x={280} y={182} w={170} h={12} r={6} f="#b58434" /><circle cx={986} cy={170} r={32} fill="#fff4d8" /><path d={`M970 170l12 12l22 -24`} fill="none" stroke="#2f6b4a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
{[0, 1, 2].map((i) => { const k = f(i); return <g key={i}><B x={290} y={274 + i * 138} w={130} h={13} r={6} f="#a69a7a" /><B x={280} y={300 + i * 138} w={740} h={78} r={16} f="#ddd2b6" /><B x={284} y={306 + i * 138} w={732} h={70} r={14} f="#fffaf0" /><B x={312} y={332 + i * 138} w={[460, 380, 540][i] * k} h={18} r={9} f="#4b7d61" />{k > 0.02 && k < 0.98 && mod(t) < 0.8 && <B x={320 + [460, 380, 540][i] * k} y={322 + i * 138} w={5} h={38} f="#e2683c" />}<g transform={`translate(972 ${341 + i * 138}) scale(${back(cl((k - 0.7) / 0.3)) * (k > 0.7 ? 1 : 0)})`}><circle r={24} fill="#5fae7d" /><path d="M-10 0l7 8l14 -15" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
{[0, 1].map((i) => { const k = f(3 + i * 0.6); return <g key={i}><Pp x={280 + i * 380} y={708} w={360} h={104} r={18} c={mix('#efe5cb', '#cfe8d4', k)} d={8} /><B x={306 + i * 380} y={734} w={52} h={52} r={12} f="#fffaf0" stroke="#7fa88d" strokeWidth={5} /><path d={`M${318 + i * 380} 760l12 13l20 -25`} fill="none" stroke="#e2683c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 - 60 * k} /><Ln x={380 + i * 380} y={744} w={200} n={2} g={24} h={11} f="#8fa493" k={i} /></g>; })}
<g transform={`translate(0 ${6 * pulse(t, 0.74, 0.025)})`}><Pp x={280} y={856} w={740} h={96} r={48} c={mix('#b8b295', '#e2683c', f(4.4))} d={16} /><B x={530} y={895} w={240} h={18} r={9} f="#fff7ea" /></g></g>
<g transform={`rotate(${6 + 4 * wave(t, 1)} 1500 880)`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1500 ${900 - i * 90}q${i % 2 ? 150 : -150} -30 ${i % 2 ? 190 : -190} -140q${i % 2 ? -170 : 170} 0 ${i % 2 ? -190 : 190} 140`} fill={['#8fc49d', '#79b58a', '#a6d3b0'][i % 3]} />)}<path d="M1500 940V470" stroke="#e9f5ea" strokeWidth={8} /></g></>;
};

export const U0208CheckoutForm = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.7) % 1)}</svg>;
