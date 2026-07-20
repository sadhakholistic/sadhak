import { Nav } from '@/components/sections/layout/Nav';
import { Hero } from '@/components/sections/Hero';
import { Welcome } from '@/components/sections/Welcome';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Collab } from '@/components/sections/Collab';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/layout/Footer';
import { Reviews } from '@/components/sections/Reviews';
import { CallToAction } from '@/components/sections/CallToAction';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Welcome />
        <About />
        <CallToAction />
        <Services />
        <Collab />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
