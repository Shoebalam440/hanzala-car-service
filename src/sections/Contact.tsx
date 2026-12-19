import { Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/site';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="h2">Visit Hanzala Car Service Point</h2>
          <dl className="mt-9 space-y-6 text-sm">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden />
              <div><dt className="font-semibold">Location</dt><dd className="mt-1 text-mute">{BUSINESS.location}</dd></div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden />
              <div><dt className="font-semibold">Phone</dt><dd className="mt-1"><a className="text-mute hover:text-gold" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a></dd></div>
            </div>
            <div className="flex gap-4">
              <MessageCircle className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden />
              <div><dt className="font-semibold">WhatsApp</dt><dd className="mt-1"><a className="text-mute hover:text-gold" href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer">{BUSINESS.phoneDisplay}</a></dd></div>
            </div>
          </dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={BUSINESS.phoneHref} className="btn btn-gold"><Phone size={16} aria-hidden /> Call Now</a>
            <a href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle size={16} aria-hidden /> WhatsApp</a>
            <a href={BUSINESS.mapsShare} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Navigation size={16} aria-hidden /> Get Directions</a>
            {BUSINESS.instagram && (
  <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
    <Instagram size={16} aria-hidden /> Instagram
  </a>
)}
          </div>
        </div>
        <div className="reveal overflow-hidden rounded-3xl border border-line">
          <iframe
            title="Map showing Hanzala Car Service Point, Nagpur"
            src={BUSINESS.mapsEmbed}
            className="h-80 w-full grayscale invert-[.92] contrast-[.9] sm:h-[420px] lg:h-full lg:min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
