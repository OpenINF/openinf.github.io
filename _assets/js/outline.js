/**
 * @file Marks where a reader is in the list of what is on the page.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 *
 * The list is links and works without this. The last heading above the middle
 * of the upper half of the window is the one being read.
 */

(() => {
  const links = [...document.querySelectorAll('[data-outline] a')];

  if (links.length === 0) return;

  const headings = links.map((link) =>
    document.getElementById(decodeURIComponent(link.hash.slice(1)))
  );
  let current = null;

  /**
   * Moves the mark to the section being read, if that has changed.
   */
  const update = () => {
    const line = innerHeight / 4;
    const index = headings.findLastIndex(
      (heading) =>
        heading !== null && heading.getBoundingClientRect().top < line
    );
    const next = links[index] ?? null;

    if (next === current) return;
    current?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'true');
    current = next;
  };

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
