import { Link } from 'react-router-dom';
import { GoldLines, Wave } from './PageHero';
const SERIF = { fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif" };
// same photo as the home hero, so the error pages match the site
const BG = 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2400&q=80';
export const ICONS = {
  home: 'M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5',
  refresh: 'M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  wifi: 'M1 1l22 22M16.7 11.1A10.9 10.9 0 0 1 22 12.6M5 12.9a10.9 10.9 0 0 1 5.2-2.8M10.7 5.1A16 16 0 0 1 22.6 9M2.9 9a16 16 0 0 1 4.1-2.4M8.5 16.4a5 5 0 0 1 7 0M12 20h.01',
  wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z',
  card: 'M2 6h20v12H2zM2 10h20M6 15h4M14 14l4 4M18 14l-4 4',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
  ticket: 'M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 4v16',
  ig: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM17.5 6.5h.01',
  fb: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  x: 'M4 4l16 16M20 4 4 20',
  yt: 'M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM10 9l5 3-5 3z',
};
// accent colour per error type (affects only the code ring and the icon ring)
const TONES = {
  gold: { hex: '#e6c08a', text: 'text-[#e6c08a]', border: 'border-[#e6c08a]/45', glow: 'rgba(230,192,138,.3)' },
  red: { hex: '#f08c8c', text: 'text-[#f5a3a3]', border: 'border-[#f5a3a3]/45', glow: 'rgba(240,140,140,.28)' },
  amber: { hex: '#f2c26b', text: 'text-[#f5d08a]', border: 'border-[#f2c26b]/45', glow: 'rgba(242,194,107,.28)' },
  blue: { hex: '#8fb8ff', text: 'text-[#a9c9ff]', border: 'border-[#8fb8ff]/45', glow: 'rgba(143,184,255,.28)' },
};
const Ico = ({ d, s = 20, className = '' }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d} /></svg>
);
// big code (no ring around it)
function Code({ code }) {
  return <span className="mx-auto block bg-gradient-to-b from-[#f6d6a4] via-[#dba96d] to-[#b9824a] bg-clip-text text-[7.5rem] font-bold leading-none text-transparent drop-shadow-[0_0_28px_rgba(230,192,138,.35)] sm:text-[10rem] md:text-[12rem]" style={SERIF}>{code}</span>;
}
// icon ring for pages without an HTTP code
function IconRing({ icon, tone }) {
  const t = TONES[tone];
  return (
    <div className={`relative flex h-36 w-36 items-center justify-center rounded-full border ${t.border} ${t.text}`} style={{ boxShadow: `0 0 70px ${t.glow}`, background: 'radial-gradient(circle, rgba(255,255,255,.06), transparent 70%)' }}>
      <span className={`absolute inset-4 rounded-full border border-dashed ${t.border}`} />
      <Ico d={ICONS[icon]} s={60} />
    </div>
  );
}
const btnPrimary = 'inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#eebf8c] to-[#c9945a] px-9 py-4 text-base font-bold text-ink shadow-[0_10px_34px_rgba(212,163,115,.4)] transition hover:-translate-y-0.5 hover:brightness-110';
const btnGhost = 'inline-flex items-center gap-3 rounded-full border border-gold/80 bg-ink/40 px-9 py-4 text-base font-medium text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-gold/15';
const SOCIAL = [ICONS.ig, ICONS.fb, ICONS.x, ICONS.yt];
// Shared error page, built from the same parts as the home hero: dark photo, gold glow, gold trails, wave edge.
// The wave turns into the cream (light) or navy (dark) area below, which switches smoothly with the theme.
export default function ErrorLayout({ code, icon, tone = 'gold', title, message, actions = [], offset = true, image = BG }) {
  return (
    <>
      <section className={`relative overflow-hidden bg-[#06080f] bg-cover bg-center px-5 pb-44 pt-36 text-center text-white md:pb-48 ${offset ? '-mt-28' : ''}`}
        style={{ backgroundImage: `radial-gradient(circle at 50% 22%, rgba(212,163,115,.3), transparent 55%), linear-gradient(rgba(6,8,15,.45), rgba(6,8,15,.88)), url(${image})` }}>
        <GoldLines />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          {code ? <Code code={code} /> : <IconRing icon={icon} tone={tone} />}
          <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl" style={SERIF}>{title}</h1>
          <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed text-white [text-shadow:0_1px_8px_rgba(0,0,0,.9)]">{message}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">{actions.map((a, i) => {
            const cls = a.primary ? btnPrimary : btnGhost;
            const inner = <>{a.icon && <Ico d={a.icon} s={18} />}{a.label}</>;
            return a.to ? <Link key={i} to={a.to} className={cls}>{inner}</Link> : <button key={i} type="button" onClick={a.onClick} className={cls}>{inner}</button>;
          })}</div>
        </div>
        <Wave className="fill-cream transition-colors duration-500 dark:fill-navy" />
      </section>
      <section className="bg-cream px-5 pb-16 pt-10 text-center text-navy transition-colors duration-500 dark:bg-navy dark:text-white">
        <div className="mx-auto flex max-w-md items-center gap-4 text-sm font-medium">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
          <span>Let’s get back to the excitement!</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">{SOCIAL.map((d, i) => (
          <span key={i} className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 text-navy transition-colors duration-500 dark:border-white/30 dark:text-white"><Ico d={d} s={18} /></span>))}</div>
      </section>
    </>
  );
}
