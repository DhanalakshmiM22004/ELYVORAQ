import { useEffect } from 'react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
export default function WelcomePopup() {
  const { welcome, closeWelcome } = useAuth();
  useEffect(() => {
    if (!welcome) return;
    const esc = e => e.key === 'Escape' && closeWelcome();
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc);
  }, [welcome]);
  if (!welcome) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm" onClick={closeWelcome}>
      <div role="dialog" aria-modal="true" aria-label="Welcome" className="w-full max-w-sm rounded-3xl border border-gold/40 bg-ink p-8 text-center text-white shadow-2xl" onClick={e => e.stopPropagation()}>
        <Logo size={64} text={false} />
        <h2 className="mt-4 text-2xl font-semibold text-gold">Welcome to ELYVORAQ!</h2>
        <p className="mt-2 text-white/80">Hi {welcome}, you are signed in. Discover events and book your tickets.</p>
        <button autoFocus onClick={closeWelcome} className="btn mt-6">Get started</button>
      </div>
    </div>
  );
}
