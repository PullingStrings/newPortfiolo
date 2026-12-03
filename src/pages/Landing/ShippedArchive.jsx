import { shipped } from '@/data/homepage';
import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';
import SectionHeading from './SectionHeading';

const css = createClassNames(styles, motionStyles);

export default function ShippedArchive() {
  return (
    <section className={css('shipped home-section')} id="shipped">
      <SectionHeading
        index="02"
        eyebrow="Archive / smaller work"
        title="Other things I shipped."
        copy={
          'Not every project needs a full case study. ' +
          'Here are some smaller features, integrations and ' +
          "production challenges I've worked on."
        }
      />
      <div className={css('shipped-list')}>
        {shipped.map((item, index) => (
          <article className={css('shipped-item')} key={item.title}>
            <span className={css('shipped-item__index')}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className={css('shipped-item__title')}>
              <span>{item.meta}</span>
              <h3>{item.title}</h3>
            </div>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
