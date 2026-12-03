import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect } from 'react';
import { createDreamzoneNumber } from './createDreamzoneNumber';
import styles from './landing.module.css';
import motionStyles from './motion.module.css';

const selector = (name) => `.${styles[name] ?? motionStyles[name]}`;

function compactMotion(root) {
  const q = gsap.utils.selector(root);
  const number = q(selector('project-row__number'));
  const ctx = gsap.context(() => {
    gsap.fromTo(
      number,
      { y: 46, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          // Animate when the number itself is comfortably in view,
          // not when the much taller project section first enters.
          trigger: number[0],
          start: 'top 66%',
          once: true,
        },
      },
    );
  }, root);
  return () => ctx.revert();
}

function repairMotion({
  root,
  motion,
  conditions,
  q,
  number,
  media,
  reveal,
  title,
  dot,
  accent,
  secondary,
}) {
  // Repair V2: reveal the vendor map, hold, uncover a small supporting screen,
  // then bring 04 into its final place. Screenshots never translate or bounce.
  if (!conditions.desktop) return undefined;

  const frame = q(selector('project-row__pin'))[0];
  gsap.set(title, { yPercent: 0 });
  gsap.set(media, { x: 0, y: 0, scale: 1 });
  gsap.set(reveal, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set(secondary, {
    x: 0,
    y: 0,
    rotation: 0,
    opacity: 1,
    clipPath: 'inset(100% 0 0 0)',
  });
  gsap.set(number, { x: 95, y: 0, rotation: 0, scale: 1, opacity: 0 });
  gsap.set(dot, { opacity: 0 });
  gsap.set(accent, { opacity: 0 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top+=8%',
      end: `+=${motion.end ?? 1700}`,
      scrub: 1.1,
      pin: frame,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(
    reveal,
    {
      clipPath: 'inset(0 0% 0 0)',
      duration: 0.37,
      ease: 'power2.inOut',
    },
    0.07,
  )
    // Hold the map before bringing in the supporting repair-options screen.
    .to(
      secondary,
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.2,
        ease: 'power2.inOut',
      },
      0.49,
    )
    .to(
      number,
      {
        x: 0,
        opacity: 1,
        duration: 0.21,
        ease: 'power2.out',
      },
      0.74,
    );

  return () => tl.kill();
}

function financeMotion({
  root,
  motion,
  conditions,
  q,
  number,
  media,
  reveal,
  title,
  dot,
  accent,
}) {
  // Finance V1: left-to-right rectangular wipe, deliberate hold, one-way 02 entrance.
  // The interface never translates or bounces; motion is only in the mask and number.
  if (!conditions.desktop) return undefined;

  const frame = q(selector('project-row__pin'))[0];
  gsap.set(title, { yPercent: 0 });
  gsap.set(media, { x: 0, y: 0, scale: 1 });
  gsap.set(number, { x: 110, y: 0, rotation: 0, scale: 1, opacity: 1 });
  gsap.set(reveal, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set(dot, { opacity: 0 });
  gsap.set(accent, { opacity: 0 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top+=8%',
      end: `+=${motion.end ?? 1600}`,
      scrub: 1.1,
      pin: frame,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(
    reveal,
    {
      clipPath: 'inset(0 0% 0 0)',
      duration: 0.44,
      ease: 'power2.inOut',
    },
    0.08,
  )
    // 0.52–0.62: pause with the complete product interface visible.
    .to(number, { x: 0, duration: 0.3, ease: 'power2.out' }, 0.62);

  return () => tl.kill();
}

function dreamzoneMotion({
  root,
  motion,
  conditions,
  q,
  number,
  media,
  reveal,
  title,
  dot,
  accent,
}) {
  // Dreamzone V2: reveal → hold → one-way number entrance.
  // Keep campaign artwork stationary: no translation, scale animation or bounce.
  if (!conditions.desktop) return undefined;

  const frame = motion.completeFrame
    ? root
    : q(selector('project-row__pin'))[0];
  const origin = '58% 46%';
  const artworkNumber = createDreamzoneNumber(number[0]);
  const turn = { angle: 0 };
  artworkNumber.setAngle(turn.angle);
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top+=8%',
      end: `+=${motion.end ?? 1500}`,
      scrub: 1.1,
      pin: frame,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // Explicit end positions make backward scroll deterministic.
  gsap.set(title, { yPercent: 0 });
  gsap.set(media, { x: 0, y: 0, scale: 1 });
  gsap.set(reveal, { clipPath: `circle(0% at ${origin})` });
  gsap.set(number, {
    x: -115,
    y: 0,
    rotation: 0,
    scale: 1,
    opacity: 1,
  });
  gsap.set(dot, { opacity: 0 });
  gsap.set(accent, { opacity: 0 });

  tl.to(
    reveal,
    {
      clipPath: `circle(150% at ${origin})`,
      duration: 0.45,
      ease: 'power2.inOut',
    },
    0.08,
  )
    // 0.53–0.60: hold on the fully revealed campaign artwork.
    .to(
      number,
      {
        x: 0,
        duration: 0.3,
        ease: 'power2.out',
      },
      0.6,
    )
    .to(
      turn,
      {
        angle: -Math.PI * 2,
        duration: 0.82,
        ease: 'none',
        onUpdate: () => artworkNumber.setAngle(turn.angle),
      },
      0.08,
    );

  return () => {
    tl.kill();
    artworkNumber.dispose();
  };
}

function contactMotion({
  root,
  motion,
  q,
  number,
  media,
  reveal,
  title,
  dot,
  accent,
  interruption,
}) {
  // Approved 03 motion study: signal → circular reveal → type interruption → editorial resolve.
  // Isolated from the reusable quiet/loud archetypes until the motion is visually approved.
  const frame = q(selector('project-row__pin'))[0];
  const circleOrigin = '28% 52%';
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top+=8%',
      end: `+=${motion.end ?? 1800}`,
      scrub: 1.1,
      pin: frame,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  gsap.set(title, { yPercent: 112 });
  gsap.set(number, { x: 30, y: 48, rotation: 0, scale: 1 });
  gsap.set(media, { x: 0, y: 30, scale: 1 });
  gsap.set(reveal, { clipPath: `circle(0% at ${circleOrigin})` });
  gsap.set(dot, {
    left: '28%',
    top: '52%',
    xPercent: -50,
    yPercent: -50,
    scale: 0.4,
    opacity: 0,
  });
  gsap.set(interruption, { x: 0, y: 35, rotation: 0, opacity: 0 });
  gsap.set(accent, { scaleY: 0, transformOrigin: 'bottom' });

  tl.to(title, { yPercent: 0, duration: 0.12 }, 0)
    .to(dot, { opacity: 1, scale: 1.6, duration: 0.12 }, 0.02)
    .to(
      reveal,
      { clipPath: `circle(14px at ${circleOrigin})`, duration: 0.09 },
      0.12,
    )
    .to(
      reveal,
      { clipPath: `circle(36px at ${circleOrigin})`, duration: 0.08 },
      0.21,
    )
    .to(
      reveal,
      { clipPath: `circle(140px at ${circleOrigin})`, duration: 0.13 },
      0.29,
    )
    .to(dot, { opacity: 0, scale: 2.4, duration: 0.12 }, 0.31)
    .to(
      reveal,
      { clipPath: `circle(175% at ${circleOrigin})`, duration: 0.24 },
      0.42,
    )
    .to(number, { x: -30, y: 0, duration: 0.52 }, 0.18)
    .to(media, { y: -12, duration: 0.43 }, 0.2)
    .to(interruption, { y: 0, opacity: 1, duration: 0.2 }, 0.59)
    .to(accent, { scaleY: 1, duration: 0.15 }, 0.62)
    .to(media, { x: 0, y: 0, scale: 1, duration: 0.18 }, 0.82)
    .to(number, { x: 0, y: 0, duration: 0.18 }, 0.82);

  return () => tl.kill();
}

function autoplayMotion({
  root,
  title,
  number,
  media,
  reveal,
  dot,
  accent,
  mirror,
  origin,
  startNumberX,
  resolvedNumberX,
  resolvedNumberY,
}) {
  const matchMedia = gsap.matchMedia();

  matchMedia.add(
    {
      desktop: '(min-width: 901px) and (min-height: 720px)',
      reduce: '(prefers-reduced-motion: reduce)',
    },
    ({ conditions }) => {
      if (!conditions.desktop || conditions.reduce) return undefined;

      gsap.set(title, { yPercent: 112 });
      gsap.set(number, {
        x: startNumberX,
        y: -36,
        rotation: mirror ? -2 : 2,
        scale: 0.92,
        opacity: 1,
      });
      gsap.set(media, { y: 72, scale: 0.95, x: 0 });
      gsap.set(reveal, { clipPath: `circle(14px at ${origin})` });
      gsap.set(dot, {
        scale: 1,
        opacity: 1,
        left: mirror ? '22%' : '78%',
        top: '27%',
      });
      gsap.set(accent, {
        scaleY: 0.15,
        transformOrigin: mirror ? 'left center' : 'right center',
      });

      const autoplayTimeline = gsap.timeline({ paused: true });

      autoplayTimeline
        .to(title, { yPercent: 0, duration: 0.16, ease: 'power2.out' }, 0)
        .to(
          number,
          {
            x: resolvedNumberX,
            y: resolvedNumberY,
            rotation: 0,
            scale: 1,
            duration: 1,
            ease: 'power2.out',
          },
          0,
        )
        .to(media, { y: 12, scale: 1, duration: 0.22, ease: 'power1.out' }, 0.1)
        .to(dot, { scale: 1.15, duration: 0.08, ease: 'power1.out' }, 0.12)
        .to(
          reveal,
          {
            clipPath: `circle(36px at ${origin})`,
            duration: 0.1,
            ease: 'power1.inOut',
          },
          0.12,
        )
        .to(
          reveal,
          {
            clipPath: `circle(140px at ${origin})`,
            duration: 0.18,
            ease: 'power1.inOut',
          },
          0.22,
        )
        .to(
          reveal,
          {
            clipPath: `circle(340px at ${origin})`,
            duration: 0.22,
            ease: 'power1.inOut',
          },
          0.4,
        )
        .to(dot, { opacity: 0, duration: 0.1 }, 0.5)
        .to(accent, { scaleY: 1, duration: 0.2, ease: 'power1.out' }, 0.52)
        .to(
          reveal,
          {
            clipPath: `circle(140% at ${origin})`,
            duration: 0.22,
            ease: 'power1.inOut',
          },
          0.62,
        )
        .to(media, { y: -16, duration: 0.22, ease: 'power1.inOut' }, 0.7)
        .to(
          media,
          { x: 0, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' },
          0.98,
        );

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top top+=72px',
        end: 'bottom top+=72px',
        invalidateOnRefresh: true,
        onEnter: () => autoplayTimeline.play(),
        onLeaveBack: () => {
          autoplayTimeline.reverse();
        },
      });

      if (trigger.progress > 0) autoplayTimeline.play();

      return () => {
        trigger.kill();
        autoplayTimeline.kill();
      };
    },
  );

  matchMedia.add(
    {
      compact: '(max-width: 900px), (max-height: 719px)',
      reduce: '(prefers-reduced-motion: reduce)',
    },
    ({ conditions }) => {
      if (!conditions.compact || conditions.reduce) return undefined;

      gsap.set([title, number, media], { opacity: 0 });
      const compactTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      compactTimeline.to([title, number, media], {
        opacity: 1,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power2.out',
      });

      return () => compactTimeline.kill();
    },
  );

  return () => {
    matchMedia.revert();
  };
}

function fallbackMotion({
  root,
  motion,
  q,
  number,
  media,
  reveal,
  info,
  title,
  dot,
  accent,
  interruption,
  secondary,
}) {
  const {
    archetype,
    mirror,
    canonical = false,
    intensity = 1,
    finalNumberX = 0,
    end = 1800,
    secondaryCue = false,
    playback,
  } = motion;

  const origin = mirror ? '22% 27%' : '78% 27%';
  const startNumberX = (mirror ? -120 : 120) * intensity;
  const midNumberX = (mirror ? 82 : -82) * intensity;
  const interruptionStartX = (mirror ? 150 : -150) * intensity;
  const mediaMidX = (mirror ? -18 : 18) * intensity;
  const interruptionMidX = (mirror ? -18 : 18) * intensity;
  const quietScale = canonical ? 1 : archetype === 'quiet' ? intensity : 1;
  const firstNumberX = canonical ? (mirror ? 52 : -52) : finalNumberX;
  const resolvedNumberX = canonical ? (mirror ? 58 : -58) : finalNumberX;
  const resolvedNumberY = canonical ? 56 : 0;
  const initialRadius = canonical ? 14 : 14 + 18 * (1 - quietScale);
  const smallRadius = canonical ? 36 : 36 + 18 * (1 - quietScale);
  const mediumRadius = canonical
    ? 140
    : 140 * quietScale + 80 * (1 - quietScale);
  const largeRadius = canonical
    ? 340
    : 340 * quietScale + 180 * (1 - quietScale);

  if (playback === 'autoplay-hold') {
    return autoplayMotion({
      root,
      title,
      number,
      media,
      reveal,
      dot,
      accent,
      mirror,
      origin,
      startNumberX,
      resolvedNumberX,
      resolvedNumberY,
    });
  }

  gsap.set(number, {
    x: startNumberX,
    y: -36 * quietScale,
    rotation: (mirror ? -2 : 2) * quietScale,
    scale: 0.92 + 0.08 * (1 - quietScale),
    opacity: 1,
  });
  gsap.set(media, {
    y: 72 * quietScale,
    scale: 1 - 0.05 * quietScale,
    x: 0,
  });
  gsap.set(reveal, {
    clipPath: `circle(${initialRadius}px at ${origin})`,
  });
  gsap.set(dot, {
    scale: 1,
    opacity: 1,
    left: mirror ? '22%' : '78%',
    top: '27%',
  });
  gsap.set(accent, {
    scaleY: 0.15,
    transformOrigin: canonical
      ? mirror
        ? 'left center'
        : 'right center'
      : 'bottom',
  });

  if (canonical) {
    gsap.set(title, { yPercent: 112 });
  } else {
    gsap.set(info, { y: 28 * quietScale });
  }

  if (interruption.length) {
    gsap.set(interruption, {
      x: interruptionStartX,
      y: 90 * quietScale,
      rotation: (mirror ? 3 : -3) * quietScale,
      opacity: 1,
    });
  }

  if (secondary.length && secondaryCue) {
    gsap.set(secondary, {
      x: (mirror ? -130 : 130) * intensity,
      y: 110 * intensity,
      rotation: (mirror ? -5 : 5) * intensity,
      opacity: 0,
    });
  }

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top+=8%',
      end: `+=${end}`,
      scrub: 1.1,
      pin: canonical
        ? motion.completeFrame
          ? root
          : q(selector('project-row__pin'))[0]
        : true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  if (canonical) {
    tl.to(title, { yPercent: 0, duration: 0.12 }, 0);
  }

  tl.to(
    number,
    {
      x: firstNumberX,
      y: 58 * quietScale,
      rotation: 0,
      scale: 1,
      duration: 0.74,
    },
    0,
  )
    .to(media, { y: 12 * quietScale, scale: 1, duration: 0.18 }, 0.08)
    .to(dot, { scale: 1.15, duration: 0.06 }, 0.1)
    .to(
      reveal,
      {
        clipPath: `circle(${smallRadius}px at ${origin})`,
        duration: 0.08,
      },
      0.1,
    )
    .to(
      reveal,
      {
        clipPath: `circle(${mediumRadius}px at ${origin})`,
        duration: 0.14,
      },
      0.18,
    )
    .to(
      reveal,
      {
        clipPath: `circle(${largeRadius}px at ${origin})`,
        duration: 0.16,
      },
      0.32,
    )
    .to(dot, { opacity: 0, duration: 0.08 }, 0.4)
    .to(accent, { scaleY: 1, duration: 0.12 }, 0.44)
    .to(reveal, { clipPath: `circle(140% at ${origin})`, duration: 0.18 }, 0.48)
    .to(media, { y: -22 * quietScale, x: mediaMidX, duration: 0.22 }, 0.58)
    .to(number, { x: midNumberX, y: 92 * quietScale, duration: 0.22 }, 0.58);

  if (!canonical) {
    tl.to(info, { y: 0, duration: 0.2 }, 0.1);
  }

  if (interruption.length) {
    tl.to(interruption, { x: 0, y: 0, rotation: 0, duration: 0.18 }, 0.62).to(
      interruption,
      { x: interruptionMidX, y: -8 * quietScale, duration: 0.18 },
      0.78,
    );
  }

  if (secondary.length && secondaryCue) {
    if (canonical) {
      tl.to(
        secondary,
        { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.22 },
        0.66,
      );
    } else {
      tl.to(
        secondary,
        {
          x: -12 * intensity,
          y: 12 * intensity,
          rotation: -1 * intensity,
          opacity: 1,
          duration: 0.2,
        },
        0.66,
      ).to(
        secondary,
        { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.18 },
        0.84,
      );
    }
  }

  tl.to(media, { x: 0, y: 0, scale: 1, duration: 0.18 }, 0.86).to(
    number,
    {
      x: resolvedNumberX,
      y: resolvedNumberY,
      rotation: 0,
      scale: 1,
      opacity: 1,
      duration: 0.18,
    },
    0.86,
  );

  if (interruption.length) {
    tl.to(interruption, { x: 0, y: 0, rotation: 0, duration: 0.18 }, 0.86);
  }
}

export function useProjectMotion(rootRef, motion) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motion) return undefined;

    const matchMedia = gsap.matchMedia();
    matchMedia.add(
      {
        desktop: '(min-width: 901px) and (min-height: 720px)',
        compact: '(max-width: 900px), (max-height: 719px)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        if (conditions.reduce) return undefined;
        if (
          conditions.compact &&
          motion.canonical &&
          motion.playback !== 'autoplay-hold'
        ) {
          return compactMotion(root);
        }

        const q = gsap.utils.selector(root);
        const number = q(selector('project-row__number'));
        const media = q(selector('project-row__media'));
        const reveal = q(selector('project-row__media-reveal'));
        const info = q(selector('project-row__info'));
        const title = q('[data-motion-target="title"]');
        const dot = q(selector('project-row__motion-dot'));
        const accent = q(selector('project-row__motion-accent'));
        const interruption = q(selector('project-row__interruption'));
        const secondary = q(selector('project-row__secondary-media'));
        const targets = {
          root,
          motion,
          conditions,
          q,
          number,
          media,
          reveal,
          info,
          title,
          dot,
          accent,
          interruption,
          secondary,
        };
        const studies = {
          'repair-v2': repairMotion,
          'finance-v1': financeMotion,
          'dreamzone-v2': dreamzoneMotion,
          contact: contactMotion,
        };
        return (studies[motion.study] ?? fallbackMotion)(targets);
      },
    );

    return () => matchMedia.revert();
  }, [motion, rootRef]);
}
