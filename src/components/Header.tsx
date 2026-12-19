import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BUSINESS, NAV } from '../data/site';
import { useScrolled } from '../hooks/useScrolled';

export default function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Hanzala Car Service Point – home">
          <img src="/logo/hanzala-emblem-sm.png" alt="" className="h-10 w-auto" width={33} height={40} />
          <span className="font-heading text-sm font-extrabold uppercase leading-tight tracking-[0.14em]">
            Hanzala
            <span className="block text-[10px] font-semibold tracking-[0.3em] text-gold">Car Service Point</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-mute transition hover:text-txt">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#booking" className="btn btn-gold hidden !py-2.5 sm:inline-flex">
            <MessageCircle size={16} aria-hidden /> Book Appointment
          </a>
          <button
            type="button"
            className="rounded-full border border-line p-2.5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="container-x flex flex-col gap-1 pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-base text-txt hover:bg-white/5">
              {n.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className="btn btn-gold mt-3">
            Book Appointment
          </a>
          <a href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            WhatsApp Us
          </a>
        </nav>
      )}
    </header>
  );
}
