import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Fleet from '@/components/Fleet';
import Process from '@/components/Process';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import ServiceArea from '@/components/ServiceArea';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Fleet />
      <Process />
      <Testimonials />
      <ServiceArea />
      <Contact />
      <Footer />
    </main>
  );
}
