import Icon from '../components/Icon';
import { WHY } from '../data/site';

export default function Why() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="eyebrow mb-4">Why Choose Us</p>
          <h2 className="h2">Focused on Your Vehicle.</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map((w) => (
            <div key={w.title} className="reveal glass rounded-2xl p-6">
              <Icon name={w.icon} size={22} className="text-gold" />
              <h3 className="mt-5 text-base font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
