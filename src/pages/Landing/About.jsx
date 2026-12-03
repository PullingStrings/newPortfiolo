import SectionHeading from './SectionHeading';
import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const css = createClassNames(styles, motionStyles);

export default function About() {
  return (
    <section className={css('about-v2 home-section')} id="about">
      <SectionHeading
        index="03"
        eyebrow="About / approach"
        title="From bass lines to browsers."
      />
      <div className={css('about-grid')}>
        <div className={css('about-grid__aside')}>
          Front-end systems
          <br />
          Creative development
          <br />
          Interaction
          <br />
          Production thinking
        </div>
        <p className={css('about-grid__copy')}>
          I used to play bass professionally before I got into coding. Today I
          build things for the web. While I'm using different tools, I still
          enjoy solving problems, working with people and creating experiences.
        </p>
      </div>
    </section>
  );
}
