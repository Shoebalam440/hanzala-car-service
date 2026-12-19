import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { SERVICES } from '../data/site';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="eyebrow mb-4">What We Do</p>
          <h2 className="h2">Our Services</h2>
          <p className="mt-4 text-mute">Automotive service and repair solutions for your vehicle.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.id} className="reveal group overflow-hidden rounded-3xl border border-line bg-card transition duration-500 hover:-translate-y-1 hover:border-gold/50">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Photo name={s.img} alt={`${s.title} (stock photo)`} className="h-full w-full transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="glass absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full text-gold">
                  <Icon name={s.icon} size={18} />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
