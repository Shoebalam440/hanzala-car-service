export const BUSINESS = {
  name: 'Hanzala Car Service Point',
  phoneDisplay: '+91 9021970032',
  phoneHref: 'tel:+919021970032',
  whatsappNumber: '919021970032',
  whatsappLink: 'https://wa.me/919021970032',
  mapsShare: 'https://maps.app.goo.gl/GJt2aZg5rzUVYqBYA',
  // Coordinates resolved from the supplied Google Maps share link
  // (destination: "Hanzala car service point", Nagpur).
  mapsEmbed: 'https://www.google.com/maps?q=21.178711,79.1119609&z=17&output=embed',
  location: 'Nagpur, Maharashtra, India',
    instagram: 'https://www.instagram.com/hanzalacarservicepoint077/',
};

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Brands', href: '#brands' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  { id: 'general', title: 'General Car Service', img: 'svc-general', icon: 'Wrench', text: 'Routine servicing and inspection to keep your vehicle running as it should.' },
  { id: 'mechanical', title: 'Mechanical Repairs', img: 'svc-mechanical', icon: 'Cog', text: 'Repair support for mechanical faults across multiple car brands.' },
  { id: 'engine', title: 'Engine Work', img: 'svc-engine', icon: 'Gauge', text: 'Engine inspection and repair work handled with careful attention.' },
  { id: 'diagnostics', title: 'Computer Diagnostics', img: 'svc-diagnostics', icon: 'Cpu', text: 'Diagnostic checks to help identify faults in modern vehicles.' },
  { id: 'coding', title: 'Vehicle Software Coding', img: 'svc-coding', icon: 'Code2', text: 'Software coding support for vehicle control modules and features.' },
  { id: 'electrical', title: 'Electrical & Wiring Work', img: 'svc-electrical', icon: 'Zap', text: 'Electrical and wiring-related repair and fault finding.' },
] as const;

export const BRANDS = ['BMW', 'Jaguar', 'Audi', 'Mercedes-Benz', 'Toyota', 'Mahindra', 'Hyundai', 'Kia'];
export const brandLogo = (b: string) => `/brands/${b.toLowerCase()}.png`;

export const WHY = [
  { icon: 'Car', title: 'Multi-brand support', text: 'Service and repair for a wide range of car brands.' },
  { icon: 'Cog', title: 'Mechanical & engine repair', text: 'Hands-on mechanical and engine work.' },
  { icon: 'Cpu', title: 'Diagnostics & software', text: 'Diagnostic and software-related support.' },
  { icon: 'Zap', title: 'Electrical & wiring', text: 'Electrical and wiring-related work.' },
  { icon: 'MessageCircle', title: 'WhatsApp enquiries', text: 'Convenient appointment enquiries on WhatsApp.' },
] as const;

// Stock photography slots. Files live in /public/images/<name>.webp
export const GALLERY = [
  { img: 'gal-workshop', alt: 'Automotive workshop environment (stock photo)', span: 'sm:col-span-2 sm:row-span-2' },
  { img: 'gal-engine', alt: 'Engine inspection (stock photo)', span: '' },
  { img: 'gal-mechanic', alt: 'Mechanic at work (stock photo)', span: '' },
  { img: 'gal-diagnostics', alt: 'Vehicle diagnostics (stock photo)', span: '' },
  { img: 'gal-luxury', alt: 'Premium vehicle (stock photo)', span: 'sm:col-span-2' },
  { img: 'gal-equipment', alt: 'Automotive repair equipment (stock photo)', span: '' },
] as const;
