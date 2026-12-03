import { gsap } from 'gsap';
import { useLayoutEffect, useRef } from 'react';
import { createClassNames } from '@/utils/cssModules';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const css = createClassNames(styles, motionStyles);

export default function Hero() {
  const heroRef = useRef(null);
  useLayoutEffect(() => {
    const root = heroRef.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const glyphs = [...root.querySelectorAll('[data-glyph]')];
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo(
        glyphs,
        {
          yPercent: (i) => (i < 4 ? -90 : 100),
          x: (i) => ((i % 3) - 1) * 70,
          rotation: (i) => (i % 2 ? 13 : -12),
          opacity: 0,
          scaleY: 1.4,
        },
        {
          yPercent: 0,
          x: 0,
          rotation: 0,
          opacity: 1,
          scaleY: 1,
          duration: 1.25,
          stagger: 0.065,
        },
      );
      tl.from(
        root.querySelector('[data-hero-bottom]'),
        { y: 24, opacity: 0, duration: 0.65 },
        '-=0.65',
      );
      return () => tl.kill();
    });
    media.add(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const glyphs = [...root.querySelectorAll('[data-glyph]')];
        const setters = glyphs.map((el) => ({
          el,
          x: gsap.quickTo(el, 'x', { duration: 0.5 }),
          y: gsap.quickTo(el, 'y', { duration: 0.5 }),
          rotate: gsap.quickTo(el, 'rotation', { duration: 0.55 }),
        }));
        const move = (event) => {
          setters.forEach(({ el, x, y, rotate }) => {
            const rect = el.getBoundingClientRect();
            const dx = event.clientX - rect.left - rect.width / 2;
            const dy = event.clientY - rect.top - rect.height / 2;
            const force = Math.max(0, 1 - Math.hypot(dx, dy) / 240);
            x(-dx * force * 0.35);
            y(-dy * force * 0.35);
            rotate(dx * force * 0.12);
          });
        };
        const reset = () =>
          setters.forEach(({ x, y, rotate }) => {
            x(0);
            y(0);
            rotate(0);
          });
        // Let the entrance resolve before enabling the magnetic interaction.
        const enable = gsap.delayedCall(2, () => {
          root.addEventListener('pointermove', move);
          root.addEventListener('pointerleave', reset);
        });
        return () => {
          enable.kill();
          root.removeEventListener('pointermove', move);
          root.removeEventListener('pointerleave', reset);
          gsap.killTweensOf(glyphs);
        };
      },
    );
    return () => media.revert();
  }, []);
  return (
    <section ref={heroRef} className={css('hero-v2 home-section')} id="top">
      <div className={css('hero-v2__meta')}>
        <span>Tito Zwane / Front-end developer</span>
        <span>London / Available for good problems</span>
      </div>
      <h1 className={css('hero-v2__title')} aria-label="Tito Zwane">
        {['Tito', 'Zwane'].map((word) => (
          <span key={word} aria-hidden="true">
            {[...word].map((letter, index) => (
              <i
                key={index}
                data-glyph
                style={{
                  display: 'inline-block',
                  fontStyle: 'normal',
                  transformOrigin: '50% 80%',
                }}
              >
                {letter}
              </i>
            ))}
          </span>
        ))}
      </h1>
      <div className={css('hero-v2__bottom')} data-hero-bottom>
        <p className={css('hero-v2__statement')}>
          I build things for the web. <em>Sometimes differently.</em>
        </p>
        <p className={css('hero-v2__intro')}>
          I'm a front-end developer with a background in music. I build
          interactive experiences, practical tools and the systems that make
          them work in production.
        </p>
      </div>
    </section>
  );
}
