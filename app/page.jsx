import { SiteNav } from '../components/site-nav';
import { SiteFooter } from '../components/site-footer';
import { Hero } from '../components/home/hero';
import { Marquee } from '../components/home/marquee';
import { About } from '../components/home/about';
import { Services } from '../components/home/services';
import { Writing } from '../components/home/writing';
import { Contact } from '../components/home/contact';

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Writing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
