import { BUSINESS } from './data/site';

export type BookingForm = {
  name: string;
  mobile: string;
  brand: string;
  model: string;
  service: string;
  date: string;
  details: string;
};
export type Errors = Partial<Record<keyof BookingForm, string>>;

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/** Normalises an Indian mobile number to 10 digits, or returns null if invalid. */
export function normaliseMobile(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, '');
  if (!/^\+?\d+$/.test(d)) return null;
  d = d.replace(/^\+/, '');
  if (d.startsWith('91') && d.length === 12) d = d.slice(2);
  else if (d.startsWith('0') && d.length === 11) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validate(f: BookingForm): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!normaliseMobile(f.mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
  if (!f.brand) e.brand = 'Please select your car brand.';
  if (f.model.trim().length < 1) e.model = 'Please enter your car model.';
  if (!f.service) e.service = 'Please select the service required.';
  if (!f.date) e.date = 'Please choose a preferred date.';
  else {
    const t = new Date(f.date + 'T00:00:00');
    const max = new Date(); max.setFullYear(max.getFullYear() + 1);
    if (Number.isNaN(t.getTime()) || f.date < todayISO()) e.date = 'Please choose today or a future date.';
    else if (t > max) e.date = 'Please choose a date within the next year.';
  }
  return e;
}

export function buildWhatsAppUrl(f: BookingForm): string {
  const mobile = normaliseMobile(f.mobile) ?? f.mobile.trim();
  const [y, m, d] = f.date.split('-');
  const dateText = y && m && d ? `${d}-${m}-${y}` : f.date;
  const msg = [
    'Hello Hanzala Car Service Point,',
    '',
    'I would like to enquire about a car service appointment.',
    '',
    `Name: ${f.name.trim()}`,
    '',
    `Mobile: ${mobile}`,
    '',
    `Car Brand: ${f.brand}`,
    '',
    `Car Model: ${f.model.trim()}`,
    '',
    `Service Required: ${f.service}`,
    '',
    `Preferred Date: ${dateText}`,
    '',
    `Additional Details: ${f.details.trim() || 'None'}`,
    '',
    'Please contact me regarding availability.',
  ].join('\n');
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
