import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRANDS, BUSINESS, SERVICES } from '../data/site';
import { buildWhatsAppUrl, todayISO, validate, type BookingForm, type Errors } from '../lib';

const EMPTY: BookingForm = { name: '', mobile: '', brand: '', model: '', service: '', date: '', details: '' };

export default function Booking() {
  const [form, setForm] = useState<BookingForm>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const set = (k: keyof BookingForm) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er = validate(form);
    setErrors(er);
    setOpened(false);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    window.open(buildWhatsAppUrl(form), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  const Err = ({ k }: { k: keyof BookingForm }) =>
    errors[k] ? <p id={`e-${k}`} role="alert" className="mt-1.5 text-xs text-red-400">{errors[k]}</p> : null;
  const aria = (k: keyof BookingForm) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });
  const label = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-mute';

  return (
    <section id="booking" className="section bg-ink2">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow mb-4">Appointments</p>
          <h2 className="h2">Book Your Appointment</h2>
          <p className="mt-5 max-w-md leading-relaxed text-mute">
            Tell us about your vehicle and the service you need. Our team can connect with you on WhatsApp to discuss your appointment.
          </p>
          <a href={BUSINESS.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">
            <MessageCircle size={18} aria-hidden /> Chat on WhatsApp directly
          </a>
        </div>

        <form onSubmit={submit} noValidate className="reveal glass rounded-3xl p-6 sm:p-9" aria-label="Appointment enquiry form">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="f-name" className={label}>Customer Name *</label>
              <input id="f-name" className="field" autoComplete="name" value={form.name} onChange={set('name')} placeholder="Your full name" {...aria('name')} />
              <Err k="name" />
            </div>
            <div>
              <label htmlFor="f-mobile" className={label}>Mobile Number *</label>
              <input id="f-mobile" className="field" type="tel" inputMode="tel" autoComplete="tel" value={form.mobile} onChange={set('mobile')} placeholder="98765 43210" {...aria('mobile')} />
              <Err k="mobile" />
            </div>
            <div>
              <label htmlFor="f-brand" className={label}>Car Brand *</label>
              <select id="f-brand" className="field" value={form.brand} onChange={set('brand')} {...aria('brand')}>
                <option value="">Select brand</option>
                {BRANDS.map((b) => <option key={b}>{b}</option>)}
                <option>Other</option>
              </select>
              <Err k="brand" />
            </div>
            <div>
              <label htmlFor="f-model" className={label}>Car Model *</label>
              <input id="f-model" className="field" value={form.model} onChange={set('model')} placeholder="e.g. Creta, 3 Series" {...aria('model')} />
              <Err k="model" />
            </div>
            <div>
              <label htmlFor="f-service" className={label}>Service Required *</label>
              <select id="f-service" className="field" value={form.service} onChange={set('service')} {...aria('service')}>
                <option value="">Select service</option>
                {SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}
                <option>Other / Not sure</option>
              </select>
              <Err k="service" />
            </div>
            <div>
              <label htmlFor="f-date" className={label}>Preferred Date *</label>
              <input id="f-date" className="field" type="date" min={todayISO()} value={form.date} onChange={set('date')} {...aria('date')} />
              <Err k="date" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-details" className={label}>Additional Details (optional)</label>
              <textarea id="f-details" className="field min-h-28 resize-y" value={form.details} onChange={set('details')} placeholder="Describe the issue or request" />
            </div>
          </div>

          <button type="submit" className="btn btn-gold mt-7 w-full sm:w-auto">
            <MessageCircle size={18} aria-hidden /> Continue on WhatsApp
          </button>
          <p className="mt-4 text-xs leading-relaxed text-mute" aria-live="polite">
            {opened
              ? 'WhatsApp should now be open with your message ready. Please review it and press Send. Your appointment is not confirmed until the workshop replies.'
              : 'This opens WhatsApp with your details filled in. You need to review and press Send yourself. Appointments are not confirmed automatically.'}
          </p>
          {opened && (
            <a href={buildWhatsAppUrl(form)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-gold underline">
              WhatsApp didn't open? Tap here
            </a>
          )}
        </form>
      </div>
    </section>
  );
}
