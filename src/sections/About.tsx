import Photo from '../components/Photo';

export default function About() {
  return (
    <section id="about" className="section bg-ink2">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <p className="eyebrow mb-4">About Us</p>
          <h2 className="h2">Your Car Deserves Expert Attention.</h2>
          <div className="my-7 h-px w-16 bg-gold" />
          <p className="max-w-lg leading-relaxed text-mute">
            Hanzala Car Service Point provides automotive service and repair solutions for multiple car brands. Our focus is on understanding vehicle requirements and providing appropriate service and repair support.
          </p>
        </div>
        <div className="reveal relative">
          <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-3xl border border-gold/40 sm:block" aria-hidden />
          <Photo name="about" alt="Automotive workshop (stock photo)" className="relative aspect-[4/5] w-full rounded-3xl sm:aspect-[5/4]" />
        </div>
      </div>
    </section>
  );
}
