import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const css = createClassNames(styles, motionStyles);

export default function SectionHeading({ index, eyebrow, title, copy }) {
  return (
    <header className={css('section-heading')}>
      <div className={css('section-heading__index')}>{index}</div>
      <div>
        <div className={css('section-heading__eyebrow')}>{eyebrow}</div>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </header>
  );
}
