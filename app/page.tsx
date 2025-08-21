import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Domains from '@/components/sections/Domains';
import Events from '@/components/sections/Events';
import Team from '@/components/sections/Team';
import Contact from '@/components/sections/Contact';
import ScrollProgress from '@/components/animations/ScrollProgress';

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="pt-16 md:pt-20">
        <Hero />
        <About />
        <Domains />
        <Events />
        <Team />
        <Contact />
      </main>
    </>
  );
}
