/**
 * @file What the API reference does beyond being a page.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 */

// The pages work without any of this: the sidebar, the outline, the drawer on
// a phone and every link are markup. This adds the search, and the comforts
// for whoever spends the day here. Text from the index only ever reaches the
// page as text, never as markup.

(() => {
  const shell = document.querySelector('.sdk-shell');
  const nav = document.querySelector('#sdk-nav');
  if (shell === null || nav === null) return;

  const root = shell.dataset.root;

  /**
   * Makes an element.
   * @param {string} name Its tag.
   * @param {object} [properties] Properties to set on it.
   * @param {(Node | string)[]} [children] What goes in it.
   * @returns {HTMLElement} The element.
   */
  const make = (name, properties = {}, children = []) => {
    const element = Object.assign(document.createElement(name), properties);
    element.append(...children);
    return element;
  };

  /**
   * Reads what an earlier visit left. A browser may refuse to keep anything,
   * in which case everything still works and nothing is remembered.
   */
  const recall = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  /** Keeps something for the next visit, or forgets it when it is `null`. */
  const remember = (key, value) => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // Not remembered, then.
    }
  };

  const status = document.querySelector('.sdk-status');
  let clearing = null;
  /** Says something in passing, on the screen and to a screen reader. */
  const announce = (text) => {
    clearTimeout(clearing);
    status.textContent = text;
    clearing = setTimeout(() => {
      status.textContent = '';
    }, 2500);
  };

  /* --- The index --------------------------------------------------------- */

  let loading = null;
  let hasFailed = false;
  /** Fetches what ranks the symbols. */
  const loadSearch = async () => {
    try {
      return await (hasFailed
        ? import('/assets/js/sdk-search.mjs?retry')
        : import('/assets/js/sdk-search.mjs'));
    } catch (error) {
      // A browser may keep a module that failed to load, and answer the next
      // import of that address with the same failure. A second address asks
      // again.
      hasFailed = true;
      throw error;
    }
  };
  /**
   * Fetches the symbols and then what ranks them. While there is no connection
   * the first fails, and the address of the second is not spent on finding out.
   */
  const loadIndex = async () => {
    const response = await fetch(`${root}search.json`);
    if (!response.ok) throw new Error(`${response.status}`);
    const entries = await response.json();
    const { search } = await loadSearch();

    return { entries, search };
  };
  /** The symbols and their search, fetched once, when first wanted. */
  const load = () => {
    loading ??= loadIndex();
    // A lost connection should not be remembered as the answer.
    loading.catch(() => {
      loading = null;
    });

    return loading;
  };
  /** Has the index on its way before it is asked for. */
  const warm = async () => {
    try {
      await load();
    } catch {
      // Whoever goes on to ask for it is told.
    }
  };

  /* --- Theme ------------------------------------------------------------- */

  const themeButton = document.querySelector('.sdk-theme');
  const themes = [undefined, 'light', 'dark'];
  const themeNames = ['automatic', 'light', 'dark'];

  /** Says on the button which theme is on. */
  const labelTheme = () => {
    const at = themes.indexOf(document.documentElement.dataset.theme);
    themeButton.setAttribute(
      'aria-label',
      `Color theme: ${themeNames[Math.max(at, 0)]}`
    );
  };
  labelTheme();

  themeButton.addEventListener('click', () => {
    const { dataset } = document.documentElement;
    const at = (themes.indexOf(dataset.theme) + 1) % themes.length;
    if (themes[at] === undefined) delete dataset.theme;
    else dataset.theme = themes[at];
    remember('sdk-theme', themes[at] ?? null);
    labelTheme();
    announce(`Color theme: ${themeNames[at]}`);
  });

  /* --- Sidebar ----------------------------------------------------------- */

  addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem('sdk-nav-scroll', String(nav.scrollTop));
    } catch {
      // The list then opens where the page's own entry is.
    }
  });

  // The drawer was not on the screen when the page placed the list, so it is
  // placed as it opens.
  nav.addEventListener('toggle', (event) => {
    if (event.newState !== 'open') return;
    const link = nav.querySelector('[aria-current=page]');
    if (link !== null) link.scrollIntoView({ block: 'center' });
  });

  // Turning a tablet makes the drawer a column, and an open popover would
  // hang over the page it is now part of.
  matchMedia('(width >= 900px)').addEventListener('change', ({ matches }) => {
    if (matches && nav.matches(':popover-open')) nav.hidePopover();
  });

  /** Draws the arrow on the button that opens a package. */
  const chevron = () => {
    const space = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(space, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(space, 'path');
    path.setAttribute('d', 'm5.5 3 5 5-5 5');
    svg.append(path);
    return svg;
  };

  const items = [...nav.querySelectorAll('.sdk-nav-package')].map((item) => ({
    item,
    name: item.dataset.package,
    list: item.querySelector('.sdk-nav-symbols'),
    toggle: undefined,
  }));

  /** Writes the symbols of a package the page came without. */
  const fill = (entry, entries) => {
    if (entry.list !== null) return;
    const links = entries
      .filter(
        ({ kind, name, package: from }) =>
          from === entry.name && kind !== 'Package' && !name.includes('.')
      )
      .map(({ kind, name, url, deprecated }) =>
        make('li', {}, [
          make('a', {
            className: `sdk-kind-${kind.toLowerCase()}${deprecated ? ' is-deprecated' : ''}`,
            href: url,
            textContent: name.replace(/\(\)$/, ''),
          }),
        ])
      );
    entry.list = make('div', { className: 'sdk-nav-symbols', hidden: true }, [
      make('ul', {}, links),
    ]);
    entry.item.append(entry.list);
  };

  /** Opens or closes the list of a package. */
  const setOpen = (entry, open) => {
    if (entry.list !== null) entry.list.hidden = !open;
    entry.toggle?.setAttribute('aria-expanded', String(open));
  };

  const filter = nav.querySelector('.sdk-nav-filter');
  const none = nav.querySelector('.sdk-nav-none');
  // What was open before filtering began, to put back once it ends.
  let openBefore = null;

  /** Hides the symbols of a package that do not fit, and counts the rest. */
  const narrow = ({ list }, wanted) => {
    if (list === null) return 0;
    let here = 0;
    for (const link of list.querySelectorAll('a')) {
      const fits = link.textContent.toLowerCase().includes(wanted);
      link.parentElement.hidden = !fits;
      if (fits) here += 1;
    }
    for (const group of list.querySelectorAll('.sdk-nav-group')) {
      const rest = group.nextElementSibling;
      group.hidden = rest.querySelector('li:not([hidden])') === null;
    }
    return here;
  };

  /** Narrows the sidebar to what is typed in its filter. */
  const applyFilter = async () => {
    const wanted = filter.value.trim().toLowerCase();

    let isPartial = false;

    if (wanted !== '') {
      openBefore ??= new Set(
        items.filter(({ list }) => list !== null && !list.hidden)
      );
      try {
        const { entries } = await load();
        for (const entry of items) fill(entry, entries);
      } catch {
        isPartial = true;
      }
      // Something else may have been typed while that was on its way.
      if (wanted !== filter.value.trim().toLowerCase()) return;
    }

    let found = 0;
    for (const entry of items) {
      const here = narrow(entry, wanted);
      const named = entry.name.toLowerCase().includes(wanted);

      found += here;
      // One that could not be looked through is not one without a match.
      const isUnread = isPartial && entry.list === null;
      entry.item.hidden = wanted !== '' && here === 0 && !named && !isUnread;
      if (wanted !== '') setOpen(entry, here > 0);
      else if (openBefore !== null) setOpen(entry, openBefore.has(entry));
    }
    if (wanted === '') openBefore = null;

    none.hidden = wanted === '';
    none.textContent =
      found === 0
        ? 'No symbol has that in its name.'
        : `${found} symbol${found === 1 ? '' : 's'}`;
    if (isPartial) {
      none.textContent =
        'Only the packages opened so far can be filtered while offline.';
    }
  };

  for (const entry of items) {
    if (entry.item.querySelector('.sdk-nav-count') === null) continue;
    const name = entry.name.replace('@openinf/', '');
    entry.toggle = make('button', {
      type: 'button',
      className: 'sdk-nav-toggle',
      ariaLabel: `Symbols in ${name}`,
    });
    entry.toggle.append(chevron());
    entry.toggle.setAttribute('aria-expanded', String(entry.list !== null));
    entry.toggle.addEventListener('click', async () => {
      if (entry.list === null) {
        try {
          fill(entry, (await load()).entries);
        } catch {
          announce('The list could not be loaded. Try again.');
          return;
        }
        if (filter.value.trim() !== '') {
          // The filter could not look through this one until now.
          await applyFilter();
          return;
        }
      }
      setOpen(entry, entry.list.hidden);
    });
    entry.item.querySelector('.sdk-nav-row').prepend(entry.toggle);
  }

  filter.addEventListener('focus', warm, { once: true });
  filter.addEventListener('input', applyFilter);
  filter.addEventListener('keydown', (event) => {
    // The input method has these keys to itself while it is composing.
    if (event.isComposing) return;
    if (event.key === 'Escape' && filter.value !== '') {
      // Spent on the filter, and not on the drawer around it.
      event.preventDefault();
      filter.value = '';
      applyFilter();
    } else if (event.key === 'ArrowDown' || event.key === 'Enter') {
      // The list may still be waiting for the index, and so not be filtered.
      const wanted = filter.value.trim().toLowerCase();
      const first = [...nav.querySelectorAll('.sdk-nav-symbols a')].find(
        (link) =>
          link.checkVisibility() &&
          link.textContent.toLowerCase().includes(wanted)
      );
      if (first === undefined || wanted === '') return;
      event.preventDefault();
      if (event.key === 'Enter') first.click();
      else first.focus();
    }
  });

  // Up and down through the list, the way a list is expected to move.
  nav.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    if (!event.target.matches('a')) return;
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const links = [...nav.querySelectorAll('a')].filter((link) =>
      link.checkVisibility()
    );
    event.preventDefault();
    const next = links[links.indexOf(event.target) + step];
    (next ?? (step === -1 ? filter : event.target)).focus();
  });

  /* --- Outline ----------------------------------------------------------- */

  /** The heading an address names, which anyone may have typed. */
  const decode = (hash) => {
    try {
      return decodeURIComponent(hash.slice(1));
    } catch {
      return hash.slice(1);
    }
  };

  const outline = [
    ...document.querySelectorAll('.sdk-toc .sdk-toc-list a'),
  ].flatMap((link) => {
    const heading = document.getElementById(decode(link.hash));
    return heading === null ? [] : [{ link, heading }];
  });

  if (outline.length > 0) {
    let current = null;
    // A heading near the end of a page can never reach the top. The one that
    // was asked for is marked anyway, until the reader scrolls on.
    let asked = null;

    /** Marks the section being read. */
    const mark = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const left = scrollHeight - clientHeight - scrollY;
      // The line a heading has to pass sits just under the bar, and slides to
      // the foot of the window over the last screenful, so that the last
      // sections each get their turn.
      const top = 96;
      const slide = Math.max(0, 1 - left / clientHeight);
      const line =
        scrollY === 0 ? top : top + slide * (clientHeight - top) * 0.8;

      /** How far down the window the heading of an entry is. */
      const topOf = ({ heading }) => heading.getBoundingClientRect().top;
      // A scrollbar says nothing when it is dragged, so what was asked for
      // counts only while it is on the screen.
      const isAskedInView =
        asked !== null && topOf(asked) >= 0 && topOf(asked) < clientHeight;
      let next = isAskedInView
        ? asked
        : outline.findLast((entry) => topOf(entry) <= line);
      next ??= outline[0];
      if (next === current) return;

      current?.link.removeAttribute('aria-current');
      next.link.setAttribute('aria-current', 'true');
      current = next;

      // Kept in sight in an outline longer than the window, without
      // `scrollIntoView`, which would move the page as well.
      const pane = next.link.closest('nav');
      const box = pane.getBoundingClientRect();
      const at = next.link.getBoundingClientRect();
      if (at.top < box.top + 48 || at.bottom > box.bottom - 48) {
        pane.scrollTop += at.top - box.top - box.height / 2;
      }
    };

    let waiting = false;
    /** Marks once for however many events come before the next frame. */
    const soon = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        mark();
      });
    };
    /** Takes the heading in the address for the one that was asked for. */
    const followHash = () => {
      const id = decode(location.hash);
      asked = outline.find(({ heading }) => heading.id === id) ?? null;
      soon();
    };
    /** Goes back to following the scrolling. */
    const release = () => {
      asked = null;
    };

    addEventListener('scroll', soon, { passive: true });
    addEventListener('resize', soon, { passive: true });
    addEventListener('hashchange', followHash);
    addEventListener('wheel', release, { passive: true });
    addEventListener('touchmove', release, { passive: true });
    addEventListener('keydown', release);
    for (const { link } of outline) link.addEventListener('click', followHash);
    followHash();
  }

  const inline = document.querySelector('.sdk-toc-inline');
  inline?.addEventListener('click', (event) => {
    if (event.target.closest('a') !== null) inline.open = false;
  });

  const versions = document.querySelector('.sdk-versions');
  if (versions !== null) {
    addEventListener('click', (event) => {
      if (!versions.contains(event.target)) versions.open = false;
    });
    versions.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !versions.open) return;
      versions.open = false;
      versions.querySelector('summary').focus();
    });
  }

  /* --- Copying ----------------------------------------------------------- */

  /**
   * Puts text on the clipboard.
   * @param {string | Promise<string>} text The text, or a promise of it. Safari
   *   only allows a copy that starts with the press, so what still has to be
   *   fetched is handed over as a promise rather than waited for.
   * @param {string} done What to say once it is there.
   */
  const copy = async (text, done) => {
    try {
      if (typeof text === 'string') await navigator.clipboard.writeText(text);
      else {
        const blob = text.then(
          (content) => new Blob([content], { type: 'text/plain' })
        );
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/plain': blob }),
        ]);
      }
      announce(done);
      return true;
    } catch {
      announce('Could not copy');
      return false;
    }
  };

  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', () =>
      copy(button.dataset.copy, button.dataset.copied)
    );
  }
  for (const button of document.querySelectorAll('[data-copy-from]')) {
    button.addEventListener('click', () => {
      const text = fetch(button.dataset.copyFrom).then((response) => {
        if (!response.ok) throw new Error(`${response.status}`);
        return response.text();
      });
      return copy(text, button.dataset.copied);
    });
  }

  for (const pre of document.querySelectorAll('.doc-prose pre')) {
    const button = make('button', {
      type: 'button',
      className: 'sdk-code-copy',
      textContent: 'Copy',
    });
    button.addEventListener('click', async () => {
      const text = pre.textContent.replace(/\n$/, '');
      if (!(await copy(text, 'Code copied'))) return;
      button.textContent = 'Copied';
      button.classList.add('is-done');
      setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('is-done');
      }, 2000);
    });
    const frame = make('div', { className: 'sdk-code' });
    pre.replaceWith(frame);
    frame.append(pre, button);

    // A block that scrolls sideways has to be reachable to be scrolled by
    // anyone without a pointer.
    if (pre.scrollWidth > pre.clientWidth) pre.tabIndex = 0;
  }
  for (const table of document.querySelectorAll('.doc-prose table')) {
    if (table.scrollWidth > table.clientWidth) table.tabIndex = 0;
  }

  /* The command to install a package, in the reader's own package manager. */
  const managers = new Map([
    ['npm', (name) => `npm install ${name}`],
    ['pnpm', (name) => `pnpm add ${name}`],
    ['yarn', (name) => `yarn add ${name}`],
    ['bun', (name) => `bun add ${name}`],
    ['deno', (name) => `deno add npm:${name}`],
  ]);

  // Every command on the page follows the one choice.
  const commands = [];
  /** Writes every command for one package manager. */
  const chooseManager = (manager) => {
    for (const { code, name, inputs } of commands) {
      code.textContent = managers.get(manager)(name);
      inputs.get(manager).checked = true;
    }
  };

  for (const code of document.querySelectorAll('.sdk-code code')) {
    const [, name] =
      code.textContent.trim().match(/^npm install (@openinf\/[\w-]+)$/) ?? [];
    if (name === undefined) continue;

    const inputs = new Map();
    const field = make('fieldset', { className: 'sdk-managers' }, [
      make('legend', {
        className: 'visually-hidden',
        textContent: 'Package manager',
      }),
      ...[...managers.keys()].map((manager) => {
        const input = make('input', {
          type: 'radio',
          name: `sdk-manager-${commands.length}`,
          value: manager,
        });
        input.addEventListener('change', () => {
          remember('sdk-manager', manager);
          chooseManager(manager);
        });
        inputs.set(manager, input);
        return make('label', {}, [input, manager]);
      }),
    ]);
    code.closest('.sdk-code').before(field);
    commands.push({ code, name, inputs });
  }
  const savedManager = recall('sdk-manager');
  chooseManager(managers.has(savedManager) ? savedManager : 'npm');

  /* --- Search ------------------------------------------------------------ */

  const dialog = document.querySelector('.sdk-search');
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.sdk-results');
  const heading = dialog.querySelector('.sdk-search-heading');
  const opener = document.querySelector('.sdk-search-open');
  // Enough to choose from. Past this a longer query beats a longer list.
  const limit = 40;
  let selected = -1;

  /** The pages last opened from here or anywhere, newest first. */
  const recent = () => {
    try {
      const saved = JSON.parse(recall('sdk-recent') ?? '[]');
      return Array.isArray(saved) ? saved.filter((url) => url !== null) : [];
    } catch {
      return [];
    }
  };
  if (document.querySelector('.sdk-kicker') !== null) {
    const { pathname } = location;
    remember(
      'sdk-recent',
      JSON.stringify(
        [pathname, ...recent().filter((url) => url !== pathname)].slice(0, 9)
      )
    );
  }

  /** Moves the selection to a result, or to none when there is none there. */
  const select = (index) => {
    const options = [...results.children];
    options[selected]?.setAttribute('aria-selected', 'false');
    selected = index;
    const option = options[index];
    if (option === undefined) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    option.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', option.id);
    option.scrollIntoView({ block: 'nearest' });
  };

  /** A name with the part of it that was typed marked. */
  const marked = (name, query) => {
    const at = query === '' ? -1 : name.toLowerCase().indexOf(query);
    if (at === -1) return [name];
    const end = at + query.length;
    return [
      name.slice(0, at),
      make('mark', { textContent: name.slice(at, end) }),
      name.slice(end),
    ];
  };

  /** Lists results under a title, with the first one selected. */
  const show = (entries, query, title) => {
    results.replaceChildren(
      ...entries.map((entry, index) => {
        const where =
          entry.kind === 'Package'
            ? 'Package'
            : `${entry.kind} in ${entry.package}`;
        const option = make(
          'a',
          {
            id: `sdk-result-${index}`,
            className: `sdk-result sdk-kind-${entry.kind.toLowerCase()}`,
            href: entry.url,
            role: 'option',
            // The field keeps the focus. The list is moved through from there.
            tabIndex: -1,
          },
          [
            make('span', { className: 'sdk-result-text' }, [
              make(
                'span',
                { className: 'sdk-result-name' },
                marked(entry.name, query)
              ),
              make('span', { className: 'sdk-result-where' }, [where]),
              make('span', { className: 'sdk-result-summary' }, [
                entry.summary,
              ]),
            ]),
          ]
        );
        option.setAttribute('aria-selected', 'false');
        option.addEventListener('pointermove', () => {
          if (selected !== index) select(index);
        });
        return option;
      })
    );
    heading.textContent = title;
    input.setAttribute('aria-expanded', String(entries.length > 0));
    selected = -1;
    results.scrollTop = 0;
    select(entries.length > 0 ? 0 : -1);
  };

  /** Searches for what is typed, or offers a start when nothing is. */
  const run = async () => {
    const query = input.value;
    let index = null;
    try {
      index = await load();
    } catch {
      show([], '', 'The index could not be loaded. Check the connection.');
      return;
    }
    if (query !== input.value) return;

    const { entries, search } = index;
    if (query.trim() === '') {
      const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
      const last = recent()
        .filter((url) => url !== location.pathname)
        .flatMap((url) => byUrl.get(url) ?? []);
      show(
        last.length > 0
          ? last
          : entries.filter(({ kind }) => kind === 'Package'),
        '',
        last.length > 0 ? 'Recent' : 'Packages'
      );
      return;
    }

    const found = search(entries, query);
    let count = `${found.length} result${found.length === 1 ? '' : 's'}`;
    if (found.length === 0) {
      count =
        'Nothing matches. Try part of a name, or a type such as -> boolean.';
    } else if (found.length > limit) {
      count += `, first ${limit} shown`;
    }
    show(
      found.slice(0, limit),
      query
        .replace(/^[a-z]+:\s*/i, '')
        .trim()
        .toLowerCase(),
      count
    );
  };

  /** Opens the search with what was typed before selected. */
  const openSearch = () => {
    if (dialog.open) return;
    if (nav.matches(':popover-open')) nav.hidePopover();
    dialog.showModal();
    input.select();
    run();
  };

  opener.addEventListener('click', openSearch);
  // On the way to a press is soon enough to have the index there by then.
  opener.addEventListener('pointerenter', warm, { once: true });
  input.addEventListener('input', run);
  dialog.querySelector('.sdk-search-close').addEventListener('click', () => {
    dialog.close();
  });

  input.addEventListener('keydown', (event) => {
    // Enter and the arrows belong to the input method while it is composing.
    if (event.isComposing) return;
    const count = results.children.length;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (count === 0) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      select((selected + step + count) % count);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const option = results.children[selected];
      if (option === undefined) return;
      // As the same keys do on any link.
      if (event.metaKey || event.ctrlKey) open(option.href, '_blank');
      else option.click();
    }
  });
  // A result on this very page moves to it, and leaves nothing to close the
  // dialog on the way.
  results.addEventListener('click', (event) => {
    const plain = !(event.metaKey || event.ctrlKey || event.shiftKey);
    if (plain && event.target.closest('a') !== null) dialog.close();
  });

  const help = document.querySelector('.sdk-help');
  for (const box of [dialog, help]) {
    box.addEventListener('click', (event) => {
      // Only the space around it is the dialog itself with nothing in between.
      if (event.target !== box) return;
      const { top, right, bottom, left } = box.getBoundingClientRect();
      const { clientX: x, clientY: y } = event;
      if (x < left || x > right || y < top || y > bottom) box.close();
    });
  }

  /* --- Keys --------------------------------------------------------------
   * Single letters get in the way of speech input and of some assistive
   * technology, so they can be turned off. The search keeps Ctrl+K.
   */

  const toggle = help.querySelector('.sdk-help-toggle');
  toggle.checked = recall('sdk-keys') !== 'off';
  toggle.addEventListener('change', () => {
    remember('sdk-keys', toggle.checked ? null : 'off');
  });
  /** Opens the list of keys. */
  const openHelp = () => help.showModal();
  document.querySelector('.sdk-help-open').addEventListener('click', openHelp);

  /** Goes to the next or the previous page, where there is one. */
  const follow = (rel) =>
    document.querySelector(`.sdk-pager [rel=${rel}]`)?.click();
  const keys = new Map([
    ['/', openSearch],
    [
      'f',
      () => {
        if (!nav.checkVisibility()) nav.showPopover();
        filter.focus();
        filter.select();
      },
    ],
    ['n', () => follow('next')],
    ['p', () => follow('prev')],
    ['?', openHelp],
  ]);

  /** Whether a single letter is a shortcut just now, and not typing. */
  const listening = (target) =>
    toggle.checked &&
    !dialog.open &&
    !help.open &&
    !target.closest?.('input, textarea, select, [contenteditable]');

  addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.isComposing || event.altKey) return;
    const { metaKey, ctrlKey } = event;
    const key = event.key.toLowerCase();

    if (key === 'k' && metaKey !== ctrlKey) {
      event.preventDefault();
      if (!help.open) openSearch();
      return;
    }

    const action = keys.get(key);
    if (metaKey || ctrlKey || action === undefined) return;
    if (!listening(event.target)) return;
    event.preventDefault();
    action();
  });
})();
