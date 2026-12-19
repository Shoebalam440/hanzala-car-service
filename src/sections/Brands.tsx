import { BRANDS, brandLogo } from '../data/site';

export default function Brands() {
  return (
    <section id="brands" className="section bg-ink2">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Brands We Service</p>
          <h2 className="h2">Multi-Brand Automotive Care</h2>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BRANDS.map((b) => (
            <li
              key={b}
              className="reveal group grid h-32 place-items-center rounded-2xl border border-line bg-[#F2F2F0] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold sm:h-40"
            >
              <img
                src={brandLogo(b)}
                alt={`${b} logo`}
                loading="lazy"
                width={340}
                height={190}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-xl text-center text-xs text-mute/80">
          Brand names and logos are trademarks of their respective owners and are shown only to indicate the vehicles we work on. Hanzala Car Service Point is an independent workshop and is not an authorised dealership or manufacturer service centre.
        </p>
      </div>
    </section>
  );
}