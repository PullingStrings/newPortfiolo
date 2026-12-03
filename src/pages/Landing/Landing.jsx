import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import About from './About';
import ContactSection from './ContactSection';
import FeaturedWork from './FeaturedWork';
import Hero from './Hero';
import ShippedArchive from './ShippedArchive';

import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const css = createClassNames(styles, motionStyles);

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  return (
    <main className={css('home-shell')}>
      <Hero />
      <FeaturedWork />
      <ShippedArchive />
      <About />
      <ContactSection />
    </main>
  );
}
