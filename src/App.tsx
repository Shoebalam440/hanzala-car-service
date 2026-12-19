import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Brands from './sections/Brands';
import Why from './sections/Why';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Booking from './sections/Booking';
import Contact from './sections/Contact';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Brands />
        <Why />
        <Gallery />
        <Reviews />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
