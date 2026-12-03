import { projects } from '@/data/homepage';
import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';
import ProjectRow from './ProjectRow';
import SectionHeading from './SectionHeading';

const css = createClassNames(styles, motionStyles);

export default function FeaturedWork() {
  return (
    <section className={css('work-index home-section')} id="projects">
      <SectionHeading
        index="01"
        eyebrow="Featured work"
        title="Selected work."
        copy={
          'Campaign experiences, finance tools and customer ' +
          "support journeys I've helped build for Volkswagen and Samsung."
        }
      />
      {projects.map((project) => (
        <ProjectRow key={project.index} project={project} />
      ))}
    </section>
  );
}
