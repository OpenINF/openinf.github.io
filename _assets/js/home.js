/**
 * @file The home page's one moving part: a guard's words, becoming the error's.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 *
 * Every answer is in the page, and the styles show the one that is chosen, so
 * this only adds the movement. Without it, or for a reader who asked for less
 * motion, each answer is simply there.
 */

(() => {
  const proof = document.querySelector('#proof');

  if (!proof?.animate) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const answers = [...proof.querySelectorAll('.proof-answer')];
  const choices = [...proof.querySelectorAll('.proof-value input')];
  let running = [];

  /**
   * Adds one paused animation, which holds its start until it is played.
   * @param {Element} element What moves.
   * @param {Keyframe[]} keyframes Where it goes.
   * @param {KeyframeAnimationOptions} options How long it takes.
   */
  const move = (element, keyframes, options) => {
    const animation = element.animate(keyframes, {
      fill: 'backwards',
      ...options,
    });

    animation.pause();
    running.push(animation);
  };

  /** Drops every animation, which leaves the answer as the styles show it. */
  const stop = () => {
    for (const animation of running) animation.cancel();
    running = [];
  };

  /**
   * Carries the words from the guard down into the error, and leaves the
   * animations paused.
   * @param {Element} answer The answer on show.
   * @param {number} wait How long the guard's words are alone, in milliseconds.
   */
  const prepare = (answer, wait) => {
    stop();
    if (still.matches) return;

    const [source, target] = answer.querySelectorAll('.same');

    move(source, [{ opacity: 0.35 }, { opacity: 1 }], {
      duration: 240,
      easing: 'ease-out',
    });
    for (const rest of answer.querySelectorAll('.rest')) {
      move(rest, [{ opacity: 0.25 }, { opacity: 1 }], {
        delay: wait + (target ? 420 : 0),
        duration: 360,
        easing: 'ease-out',
      });
    }
    // Nothing is thrown for a value that passes.
    if (!target) return;

    const start = source.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const across = start.left - end.left;
    const down = start.top - end.top;

    move(
      target,
      [
        {
          opacity: 0,
          transform: `translate(${across}px, ${down}px) scale(${
            start.width / end.width
          }, ${start.height / end.height})`,
        },
        { opacity: 1, offset: 0.08 },
        { opacity: 1, transform: 'none' },
      ],
      { delay: wait, duration: 760, easing: 'cubic-bezier(0.6, 0, 0.1, 1)' }
    );
  };

  /** Runs what is ready. */
  const play = () => {
    for (const animation of running) animation.play();
  };

  for (const [index, choice] of choices.entries()) {
    choice.addEventListener('change', () => {
      prepare(answers[index], 120);
      play();
    });
  }

  // The setting can change while the page is open, even halfway through.
  still.addEventListener('change', stop);

  // A reload can bring back an earlier choice.
  const first = choices.findIndex((choice) => choice.checked);

  prepare(answers[Math.max(first, 0)], 450);
  // Once, when its top is far enough up the screen for the rest to be seen.
  // A share of the demonstration could be more than a short screen ever shows.
  const seen = new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play();
    },
    { rootMargin: '0px 0px -40%' }
  );

  seen.observe(proof);
})();
