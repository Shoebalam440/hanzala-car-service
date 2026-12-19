import { Star } from 'lucide-react';
import { BUSINESS } from '../data/site';

type Review = { name: string; rating: number; text: string };

const REVIEWS: Review[] = [
  {
    name: 'Parveen Bhansal',
    rating: 5,
    text: 'Hanzala is having extraordinary knowledge about cars I am having excellent experience.My  Skoda Laura service always done by Hanzala I think I am oldest customer without any complaints on time delivery, soft spoken all the best',
  },
  {
    name: 'Priyesh Mishra',
    rating: 5,
    text: 'Superb servicing work shop for all high end vehicle and specially VW',
  },
  {
    name: 'Simri Wirdi',
    rating: 5,
    text: 'Excellent Service provided for premium luxury car with reasonable price , highly recommended',
  },
];

export default function Reviews() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Reviews</p>
          <h2 className="h2">What Customers Say</h2>
        </div>

        {REVIEWS.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <blockquote key={r.name} className="reveal glass flex flex-col rounded-2xl p-6">
                <div className="flex gap-1 text-gold" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" aria-hidden />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">“{r.text}”</p>
                <footer className="mt-5 text-sm font-semibold">
                  {r.name} <span className="font-normal text-mute">· Google review</span>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="reveal glass mx-auto mt-14 max-w-2xl rounded-3xl p-10 text-center">
            <p className="text-mute">Verified customer reviews will appear here.</p>
          </div>
        )}

        <div className="mt-10 text-center">
          <a href={BUSINESS.mapsShare} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Read more reviews on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}