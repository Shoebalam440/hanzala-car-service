import Photo from '../components/Photo';
import { GALLERY } from '../data/site';

export default function Gallery() {
  return (
    <section id="gallery" className="section bg-ink2">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="eyebrow mb-4">Gallery</p>
          <h2 className="h2">Inside Automotive Care</h2>
          <p className="mt-4 text-sm text-mute">Illustrative stock photography. These are not photographs of our workshop.</p>
        </div>
        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[220px] sm:grid-cols-4">
          {GALLERY.map((g) => (
            <figure key={g.img} className={`reveal group relative overflow-hidden rounded-2xl ${g.span} ${g.span.includes('col-span-2') ? '' : ''}`}>
              <Photo name={g.img} alt={g.alt} className="h-full w-full transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-60 transition group-hover:opacity-30" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
