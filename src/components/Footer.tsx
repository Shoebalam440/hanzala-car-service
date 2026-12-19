import { BUSINESS, NAV, SERVICES } from '../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink2 pb-8 pt-16">
      <div className="container-x grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <img src="/logo/hanzala-logo-md.webp" alt="Hanzala Car Service Point logo" className="h-36 w-auto" loading="lazy" width={153} height={140} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
            Multi-brand car service and repair solutions in Nagpur.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">Navigate</h4>
          <ul className="space-y-2.5 text-sm text-mute">
            {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-txt">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">Services</h4>
          <ul className="space-y-2.5 text-sm text-mute">
            {SERVICES.map((s) => <li key={s.id}><a href="#services" className="hover:text-txt">{s.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">Contact</h4>
          <ul className="space-y-2.5 text-sm text-mute">
            <li><a href={BUSINESS.phoneHref} className="hover:text-txt">{BUSINESS.phoneDisplay}</a></li>
            <li><a href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-txt">WhatsApp</a></li>
            <li>{BUSINESS.location}</li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 border-t border-line pt-6 text-xs text-mute/80">
        © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. Photography on this site is illustrative stock imagery.
      </div>
    </footer>
  );
}
