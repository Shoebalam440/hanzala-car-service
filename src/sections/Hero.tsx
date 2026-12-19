import { ArrowRight, MessageCircle } from 'lucide-react';
import Photo from '../components/Photo';
import { BUSINESS } from '../data/site';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 sm:items-center sm:pb-0">
      <Photo name="hero" alt="Premium automotive workshop (stock photo)" eager className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />

      <div className="container-x relative">
        <p className="eyebrow mb-5">Nagpur · Multi-Brand Service</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Precision Care.
          <span className="block bg-gradient-to-r from-txt via-silver to-gold bg-clip-text text-transparent">Premium Car Service.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
          Professional multi-brand car service and repair solutions in Nagpur. From mechanical work to advanced diagnostics, give your vehicle the attention it deserves.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <MessageCircle size={18} aria-hidden /> Book an Appointment
          </a>
          <a href="#services" className="btn btn-ghost">
            Explore Our Services <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
