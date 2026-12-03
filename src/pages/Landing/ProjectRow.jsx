import { createClassNames } from '@/utils/cssModules';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';
import { useProjectMotion } from './useProjectMotion';

const css = createClassNames(styles, motionStyles);

function ProjectDetails({ project }) {
  return (
    <div className={css('project-row__canonical-details')}>
      <p>{project.copy}</p>
      <div className={css('project-row__meta')}>
        {project.meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

// Each media type has a clear job. The animation lives in useProjectMotion.
function ProjectMedia({ project, showGhost }) {
  return (
    <figure className={css('project-row__media project-row__media--real')}>
      <div
        className={css('project-row__media-reveal')}
        data-testid="project-media-reveal"
      >
        <img
          src={project.media.src}
          alt={project.media.alt}
          loading={project.media.loading}
          width={project.media.width}
          height={project.media.height}
        />
        {showGhost && (
          <span className={css('project-row__motion-ghost')} aria-hidden="true">
            {project.index}
          </span>
        )}
        <span
          className={css('project-row__motion-accent')}
          aria-hidden="true"
        />
      </div>
      <span className={css('project-row__motion-dot')} aria-hidden="true" />
      <figcaption>{project.media.label}</figcaption>
    </figure>
  );
}

function SupportingMedia({ project }) {
  if (!project.secondaryMedia) return null;

  return (
    <img
      className={css('project-row__secondary-media')}
      src={project.secondaryMedia.src}
      alt={project.secondaryMedia.alt}
      loading="lazy"
      width={project.secondaryMedia.width}
      height={project.secondaryMedia.height}
    />
  );
}

function ProjectInterruption({ lines }) {
  if (!lines) return null;

  return (
    <span className={css('project-row__interruption')} aria-hidden="true">
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </span>
  );
}

export default function ProjectRow({ project }) {
  const rootRef = useRef(null);
  useProjectMotion(rootRef, project.motion);

  const showGhost =
    project.motion?.archetype === 'quiet' && project.motion?.ghost;
  const completeFrame = Boolean(project.motion?.completeFrame);

  // The featured projects share one stage layout.
  // Desktop and compact motion have separate, explicit timelines.
  return (
    <article
      ref={rootRef}
      className={css(
        [
          'project-row',
          'project-row--canonical',
          completeFrame ? 'project-row--complete-frame' : '',
          project.className,
        ]
          .filter(Boolean)
          .join(' '),
      )}
      data-project={project.id}
      data-motion-archetype={project.motion.archetype}
    >
      <div className={css('project-row__pin')}>
        <div className={css('project-row__canonical-kicker')}>
          <span>{project.index} / FEATURED WORK</span>
          <span>{project.kicker}</span>
        </div>
        <div className={css('project-row__title-wrap')}>
          <h3 data-motion-target="title">
            {project.caseStudyPath ? (
              <Link
                className={css('project-row__title-link')}
                to={project.caseStudyPath}
                aria-label={`Read ${project.title} case study`}
              >
                {project.title}
                <span
                  className={css('project-row__title-arrow')}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>
            ) : (
              project.title
            )}
          </h3>
        </div>
        <strong className={css('project-row__accent')}>{project.accent}</strong>
        <div className={css('project-row__stage')}>
          <div
            className={css('project-row__number')}
            data-testid="project-number"
            aria-hidden="true"
          >
            {project.id === 'dreamzone' ? (
              <span data-number-text>{project.index}</span>
            ) : (
              project.index
            )}
          </div>
          <ProjectMedia project={project} showGhost={showGhost} />
          <SupportingMedia project={project} />
          <ProjectInterruption lines={project.interruption} />
        </div>
        {completeFrame && <ProjectDetails project={project} />}
      </div>
      {!completeFrame && <ProjectDetails project={project} />}
    </article>
  );
}
