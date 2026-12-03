import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const css = createClassNames(styles, motionStyles);

export default function ContactSection() {
  return (
    <section className={css('contact-v2 home-section')} id="contact">
      <div className={css('contact-panel')}>
        <h2>Have a good problem?</h2>
        <a href="/contact">Start a conversation →</a>
      </div>
    </section>
  );
}
