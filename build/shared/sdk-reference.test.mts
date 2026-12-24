/**
 * @file Tests for reading the reference pages.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/sdk-reference.test
 */

import { deepStrictEqual, match, ok, strictEqual } from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  callSignatures,
  describeLists,
  importedNames,
  kindOf,
  liftFacts,
  liftStability,
  linkCode,
  linkedTypes,
  linkHeadings,
  membersOf,
  nameIn,
  numberOverloads,
  outlineOf,
  plainText,
  summaryOf,
} from '@openinf/portal/build/sdk-reference';

const blob = 'https://github.com/OpenINF/sdk/blob/abc/packages/util/src/a.ts';
const defined = (line: number) =>
  `Defined in: [packages/util/src/a.ts:${line}](${blob}#L${line})`;
const fence = (code: string, flag = 'ts') => `\`\`\`${flag}\n${code}\n\`\`\``;

describe('kindOf and nameIn', () => {
  test('read the kind from the directory and the name from the title', () => {
    strictEqual(kindOf('@openinf/util/type-aliases/Guard.md'), 'Type');
    strictEqual(kindOf('@openinf/util/README.md'), '');
    strictEqual(nameIn('Function: isString()'), 'isString()');
    strictEqual(nameIn('Type Alias: Tag<T *extends* `string`>'), 'Tag');
    strictEqual(nameIn('@openinf/util'), '@openinf/util');
  });
});

describe('liftFacts', () => {
  test('takes the source and the release out of the body', () => {
    const { content, since, source } = liftFacts(
      `${fence('function a(): void;')}\n\n${defined(3)}\n\nDoes a.\n\n## Since\n\n3.0.0\n\n## Example\n\nx`
    );
    strictEqual(
      content,
      `${fence('function a(): void;', 'ts signature')}\n\nDoes a.\n\n## Example\n\nx`
    );
    strictEqual(since, '3.0.0');
    deepStrictEqual(source, {
      label: 'packages/util/src/a.ts:3',
      url: `${blob}#L3`,
    });
  });

  test('keeps a member’s source, and a release of its own', () => {
    const { content } = liftFacts(
      `${defined(1)}\n\n## Since\n\n3.0.0\n\n## Methods\n\n### b()\n\n${defined(9)}\n\n#### Since\n\n3.1.0\n`
    );
    match(content, /<p class="sdk-api-source"><a href="[^"]+#L9">a\.ts:9<\/a>/);
    match(content, /#### Since\n\n3\.1\.0/);
  });

  test('does not repeat for each overload what holds for all', () => {
    const overload = `## Call Signature\n\n${defined(2)}\n\nDoes a.\n\n### Since\n\n3.0.0\n\n`;
    const { content, since } = liftFacts(overload.repeat(2));
    strictEqual(since, '3.0.0');
    strictEqual(content, '## Call Signature\n\nDoes a.\n\n'.repeat(2));
  });

  test('keeps the source of an overload that is written elsewhere', () => {
    const overload = (line: number) =>
      `## Call Signature\n\n${defined(line)}\n\nDoes a.\n\n`;
    const { content, source } = liftFacts(overload(2) + overload(5));
    match(source?.url ?? '', /#L2$/);
    match(content, /<a href="[^"]+#L5">a\.ts:5<\/a>/);
    strictEqual(content.includes('#L2'), false);
  });

  test('links to nothing but the SDK’s own source', () => {
    const line = 'Defined in: [a.ts:1](https://example.com/a.ts#L1)\n';
    deepStrictEqual(liftFacts(line), {
      content: line,
      since: '',
      source: undefined,
    });
  });
});

describe('liftStability', () => {
  const code = fence('function a(): void;');

  test('takes a deprecation out from under the parameters', () => {
    deepStrictEqual(
      liftStability(
        `${code}\n\nDoes a.\n\n## Deprecated\n\nUse [b](b.md)\ninstead.\n\n## Example\n\nx`
      ),
      {
        content: `${code}\n\nDoes a.\n\n## Example\n\nx`,
        stability: 'Deprecated',
        notice: '**Deprecated.** Use [b](b.md)\ninstead.',
      }
    );
    strictEqual(
      liftStability('Does a.\n\n## Deprecated\n\nUse b.\n').content,
      'Does a.\n\n'
    );
  });

  test('takes out the line above what an experiment does', () => {
    const { content, stability } = liftStability(
      `${code}\n\n**\`Experimental\`**\n\nDoes a.\n`
    );
    strictEqual(content, `${code}\n\nDoes a.\n`);
    strictEqual(stability, 'Experimental');
  });

  test('says once what holds for every overload', () => {
    const overload = (rest: string) =>
      `## Call Signature\n\n${code}\n\n${rest}\n\n`;
    const old = overload('Does a.\n\n### Deprecated\n\nUse b.');
    const fresh = overload('**`Experimental`**\n\nDoes a.');
    const plain = overload('Does a.');

    strictEqual(liftStability(old + old).stability, 'Deprecated');
    strictEqual(liftStability(old + old).content.includes('Use b.'), false);
    strictEqual(liftStability(fresh + fresh).content, plain + plain);
    for (const page of [old + plain, fresh + plain]) {
      deepStrictEqual(liftStability(page), {
        content: page,
        stability: '',
        notice: '',
      });
    }
  });

  test('leaves with a member what is about that member', () => {
    for (const page of [
      'Is a.\n\n## Methods\n\n### b()\n\n**`Experimental`**\n\nDoes b.\n',
      'Is a.\n\n## Methods\n\n### b()\n\n#### Deprecated\n\nUse c.\n',
    ]) {
      deepStrictEqual(liftStability(page), {
        content: page,
        stability: '',
        notice: '',
      });
    }

    const both =
      '**`Experimental`**\n\nIs a.\n\n## Methods\n\n### b()\n\n**`Experimental`**\n\nDoes b.\n';
    strictEqual(
      liftStability(both).content,
      'Is a.\n\n## Methods\n\n### b()\n\n**`Experimental`**\n\nDoes b.\n'
    );
  });

  test('points to a deprecation that says more than one paragraph', () => {
    for (const more of [
      `\n${code}\n`,
      `\nMigration steps:\n\n${code}\n`,
      '\nIt is faster.\n\n## Example\n\nx\n',
      '\n- One.\n- Two.\n',
    ]) {
      const page = `Does a.\n\n## Deprecated\n\nUse b.\n${more}`;
      const { content, stability, notice } = liftStability(page);
      strictEqual(content, page);
      strictEqual(stability, 'Deprecated');
      match(notice, /\(#deprecated\)/);
    }
  });
});

test('numberOverloads numbers several and leaves one alone', () => {
  const one = '## Call Signature\n\na\n\n';
  strictEqual(numberOverloads(one), one);
  strictEqual(
    numberOverloads(one + one),
    '## Overload 1 of 2\n\na\n\n## Overload 2 of 2\n\na\n\n'
  );
});

describe('summaryOf', () => {
  test('is the first sentence, past the signature and any heading', () => {
    strictEqual(
      summaryOf(
        `## Call Signature\n\n${fence('f(): void;')}\n\n${defined(1)}\n\nReads a\n[\`Map\`](x.md). Then more.\n`
      ),
      'Reads a `Map`.'
    );
  });

  test('is not ended by a stop inside code or an abbreviation', () => {
    strictEqual(
      summaryOf('Names `a. B` of it, i.e. the first. Rest.'),
      'Names `a. B` of it, i.e. the first.'
    );
  });

  test('is empty for a page that says no more than its facts', () => {
    const facts = '## Returns\n\n`boolean`\n\n## Since\n\n3.0.0\n';
    strictEqual(summaryOf(facts), '');
    strictEqual(summaryOf(`## Overload 1 of 2\n\n#${facts}`), '');
    strictEqual(
      summaryOf(`${facts}\n## Overload 2 of 2\n\nReads it. Then more.\n`),
      'Reads it.'
    );
  });

  test('ends where a list starts', () => {
    strictEqual(
      summaryOf('The result:\n* `0` if equal.\n* `1` if greater.\n'),
      'The result.'
    );
    strictEqual(
      summaryOf('The result:\n1. `0` if equal.\n2. `1` if greater.\n'),
      'The result.'
    );
  });

  test('is not a line across the page', () => {
    for (const rule of ['---', '***', '___', '- - -']) {
      strictEqual(summaryOf(`${rule}\n\nReads values.\n`), 'Reads values.');
    }
    strictEqual(summaryOf('***Reads*** values.\n'), '***Reads*** values.');
  });

  test('is not the line that marks an experiment', () => {
    strictEqual(summaryOf('**`Experimental`**\n\nReads it.\n'), 'Reads it.');
  });

  test('is empty for a page that opens on a table', () => {
    strictEqual(summaryOf('| a |\n| - |\n'), '');
  });
});

test('plainText leaves what a reader would see', () => {
  strictEqual(
    plainText('<code class="sdk-type">[Guard](g.md)\\<T \\| `null`\\></code>'),
    'Guard<T | null>'
  );
  strictEqual(
    plainText('the `is*` guards and `__proto__`'),
    'the is* guards and __proto__'
  );
  strictEqual(
    plainText('Use `a * b * c`, *not* \\*this\\*.'),
    'Use a * b * c, not *this*.'
  );
  strictEqual(
    plainText('[`Guard`](g.md) `"[a](b)"` ``a`b`` `\\[` `&lt;` `\\|` \\`x\\`'),
    'Guard "[a](b)" a`b \\[ &lt; \\| `x`'
  );
});

test('plainText drops marks that are bold and italic at once', () => {
  strictEqual(plainText('***Runs*** ___once___.'), 'Runs once.');
  strictEqual(plainText('\\*\\*\\*Runs `***once***`.'), '***Runs ***once***.');
});

test('plainText drops marks that stand inside one another', () => {
  for (const [markdown, text] of [
    ['Reads **a *nested* value**.', 'Reads a nested value.'],
    ['***a** b* and *a **b***.', 'a b and a b.'],
    ['_uses a snake_case_name_ __*so*__.', 'uses a snake_case_name so.'],
    ['Takes *in*put and a_b_c.', 'Takes input and a_b_c.'],
    ['*a**b*', 'a**b'],
    ['a*`b`*c', 'a*b*c'],
    ['**a*b*c**', 'abc'],
    ['a*"b"*c', 'a*"b"*c'],
    ['2 * 3 * 4 and is* for *all*.', '2 * 3 * 4 and is* for all.'],
  ] as const) {
    strictEqual(plainText(markdown), text);
  }
});

test('plainText drops underscores that mark emphasis and no others', () => {
  strictEqual(
    plainText('_Runs_ __once__, a snake_case_name, \\_so\\_ and `_x_`.'),
    'Runs once, a snake_case_name, _so_ and _x_.'
  );
});

test('plainText stands in for a character that does not exist', () => {
  strictEqual(
    plainText('&#65; &#0; &#55296; &#1114112;'),
    'A \uFFFD \uFFFD \uFFFD'
  );
  strictEqual(plainText('`&#1114112;`'), '&#1114112;');
});

test('callSignatures reads the types of every overload', () => {
  const overload = (type: string) =>
    `### Parameters\n\n| Parameter | Type |\n| ------ | ------ |\n| \`a\` | ${type} |\n\n### Returns\n\n\`boolean\`\n\nWhether.\n\n`;
  deepStrictEqual(
    callSignatures(
      `## Overload 1 of 2\n\n${overload('`string \\| Date`')}## Overload 2 of 2\n\n${overload('<code class="sdk-type">A \\| B</code>')}`
    ),
    [
      { takes: ['string | Date'], gives: 'boolean' },
      { takes: ['A | B'], gives: 'boolean' },
    ]
  );
});

test('membersOf lists what a class declares and not what it inherits', () => {
  deepStrictEqual(
    membersOf(
      '## Constructors\n\n### Constructor\n\n## Properties\n\n### log?\n\nThe log.\n\n### code\n\n#### Inherited from\n\nX\n\n## Methods\n\n### run()\n\nRuns.\n\n#### Parameters\n\n| Parameter | Type |\n| --- | --- |\n| `a` | `string` |\n\n#### Returns\n\n`number`\n'
    ),
    [
      { name: 'log', anchor: 'log', summary: 'The log.', calls: [] },
      {
        name: 'run()',
        anchor: 'run',
        summary: 'Runs.',
        calls: [{ takes: ['string'], gives: 'number' }],
      },
    ]
  );
});

test('describeLists says what a listed symbol is', () => {
  const source = '@openinf/util/functions/a.md';
  const card = {
    name: 'a()',
    kind: 'Function',
    package: '@openinf/util',
    source,
    url: '/a/',
    summary: 'Does `a`.',
  };
  strictEqual(
    describeLists(
      '- [a](functions/a.md)\n- [b](functions/b.md)',
      '@openinf/util/README.md',
      new Map([[source, card]])
    ),
    '- <span class="sdk-api-symbol sdk-kind-function">[a](functions/a.md)</span> <span class="sdk-api-summary">Does `a`.</span>\n- [b](functions/b.md)'
  );
});

test('a line of an example is not taken for a part of the page', () => {
  const example = [
    '```md',
    'Defined in: [a.ts:1](https://github.com/OpenINF/sdk/blob/abc/a.ts#L1)',
    '',
    '## Call Signature',
    '',
    '## Since',
    '',
    '9.9.9',
    '',
    '- [a](a.md)',
    '```',
  ].join('\n');
  const page = `One.\n\n${example}\n\n## Call Signature\n\n## Since\n\n1.0.0\n`;
  const facts = liftFacts(page);

  strictEqual(facts.source, undefined);
  strictEqual(facts.since, '1.0.0');
  strictEqual(facts.content.includes(example), true);
  strictEqual(numberOverloads(page), page);
  strictEqual(
    describeLists(
      example,
      'x.md',
      new Map([
        [
          'a.md',
          {
            name: 'a',
            kind: '',
            package: '',
            source: '',
            url: '',
            summary: '',
          },
        ],
      ])
    ),
    example
  );
});

test('a signature is marked when its type holds a backtick', () => {
  match(
    liftFacts(
      '```ts\ntype A = `${string}b`;\n```\n\nDefined in: [a.ts:1](https://github.com/OpenINF/sdk/blob/abc/a.ts#L1)\n'
    ).content,
    /^```ts signature\n/
  );
});

test('a block of code may be fenced in any way Markdown allows', () => {
  const heading = '## Call Signature';
  for (const block of [
    `~~~ts\n${heading}\n~~~`,
    `\`\`\`\`md\n\`\`\`ts\n${heading}\n\`\`\`\n${heading}\n\`\`\`\``,
    `\`\`\`ts\n~~~\n${heading}\n\`\`\``,
  ]) {
    const page = `${block}\n\nIt adds.\n\n${heading}\n`;
    strictEqual(numberOverloads(page), page);
    strictEqual(summaryOf(page), 'It adds.');
  }
  strictEqual(summaryOf('```a``` is code.\n'), '```a``` is code.');
});

test('a name two examples import from two packages leads nowhere', () => {
  const exports = new Map([
    ['@openinf/one a', '/1/a/'],
    ['@openinf/two a', '/2/a/'],
    ['@openinf/one b', '/1/b/'],
  ]);
  const from = (names: string, name: string) =>
    `import { ${names} } from '@openinf/${name}';`;
  deepStrictEqual(
    importedNames(
      [from('a, b', 'one'), from('a', 'two'), from('a, b', 'one')].join('\n'),
      exports
    ),
    new Map([['b', '/1/b/']])
  );
});

test('a signature shown inside an example is part of the example', () => {
  const page = `~~~md\n${fence('const a = 1;')}\n\n${defined(1)}\n~~~\n`;
  strictEqual(liftFacts(page).content, page);
});

test('the first overload names the release unless another disagrees', () => {
  const overload = (release: string) =>
    `## Call Signature\n\n### Since\n\n${release}\n\n`;
  const untagged = '## Call Signature\n\nText.\n\n';
  strictEqual(liftFacts(overload('1.0.0').repeat(2)).since, '1.0.0');
  strictEqual(liftFacts(`${overload('1.0.0')}${untagged}`).since, '1.0.0');
  for (const page of [
    `${overload('1.0.0')}${overload('2.0.0')}`,
    `${untagged}${overload('2.0.0')}`,
  ]) {
    const { content, since } = liftFacts(page);
    strictEqual(since, '');
    strictEqual(content, page);
  }
});

test('an import is known by its local name and a foreign one is not', () => {
  const exports = new Map([
    ['@openinf/one a', '/1/a/'],
    ['@openinf/one join', '/1/join/'],
  ]);
  deepStrictEqual(
    importedNames(
      [
        'import { a as z, join } from "@openinf/one";',
        "import { join } from 'node:path';",
      ].join('\n'),
      exports
    ),
    new Map([['z', '/1/a/']])
  );
});

test('a sentence does not end inside code of any fence', () => {
  strictEqual(
    summaryOf('Names ``a. B`` here. Next.\n'),
    'Names ``a. B`` here.'
  );
  strictEqual(summaryOf('A stray ` mark. Next.\n'), 'A stray ` mark.');
  strictEqual(summaryOf('It ends. `Next` one.\n'), 'It ends.');
  strictEqual(
    summaryOf('Has `[a](b)` and [`c[]`](d.md).\n'),
    'Has `[a](b)` and `c[]`.'
  );
  strictEqual(summaryOf('**One. Two.** Three.\n'), '**One. Two.** Three.');
  strictEqual(summaryOf('*One* is 2 * 3. Two.\n'), '*One* is 2 * 3.');
  strictEqual(
    summaryOf('**One *a*. Two.** Three.\n'),
    '**One *a*. Two.** Three.'
  );
  strictEqual(summaryOf('**a *b***. Two.\n'), '**a *b***.');
  strictEqual(summaryOf('Is it `a? B`? Then.\n'), 'Is it `a? B`?');
  strictEqual(summaryOf('Runs! Then.\n'), 'Runs!');
  strictEqual(
    summaryOf('See ![it](a.svg), \\![it](a.md) and `![it](a.svg)`. Next.\n'),
    'See it, \\!it and `![it](a.svg)`.'
  );
  strictEqual(
    summaryOf('Use \\[x](y) or \\\\[x](y) or [\\[z\\]](y). Next.\n'),
    'Use \\[x](y) or \\\\x or \\[z\\].'
  );
  strictEqual(
    summaryOf('Use `&#91;` or [`&amp;[]`](a.md). Next.\n'),
    'Use `&#91;` or `&amp;[]`.'
  );
  strictEqual(
    summaryOf('Accepts e.g. `string` values. Then.\n'),
    'Accepts e.g. `string` values.'
  );
  for (const next of ['**Two**', '*Two*', '_Two_', '**`two`**']) {
    strictEqual(summaryOf(`One. ${next} more.\n`), 'One.');
  }
});

describe('linkCode', () => {
  const example = (code: string) =>
    `<pre><code class="language-ts">${code}</code></pre>`;

  test('links an imported name and not a word, a key or a member', () => {
    const names = { a: '/a/' };
    strictEqual(
      linkCode(
        example(
          'a(1); x.a; { a: 1 } <span class="token string">\'a\'</span> <span class="token comment">// a</span>'
        ),
        {},
        names
      ),
      example(
        '<a href="/a/">a</a>(1); x.a; { a: 1 } <span class="token string">\'a\'</span> <span class="token comment">// a</span>'
      )
    );
  });

  test('sees what is beside a name through the tags around it', () => {
    const mark = (text: string) =>
      `<span class="token punctuation">${text}</span>`;
    const code = (name: string) =>
      `x${mark('.')}a; ${mark('{')} a${mark(':')} 1 ${mark('}')}; f${mark('(')}${mark('...')}${name}${mark(')')}; b ? ${name} ${mark(':')} c`;
    strictEqual(
      linkCode(example(code('a')), {}, { a: '/a/' }),
      example(code('<a href="/a/">a</a>'))
    );
  });

  test('leaves an optional key alone when each of its marks has a tag', () => {
    const mark = (text: string) =>
      `<span class="token operator">${text}</span>`;
    const code = example(`{ a${mark('?')}${mark(':')} string }`);
    strictEqual(linkCode(code, {}, { a: '/a/' }), code);
  });

  test('links types in a signature and leaves them in an example', () => {
    const signature =
      '<pre class="sdk-api-signature"><code class="language-ts">Guard&lt;T&gt;</code></pre>';
    strictEqual(
      linkCode(
        signature + example('Guard'),
        Object.fromEntries([['Guard', '/g/']])
      ),
      signature.replace('Guard', '<a href="/g/">Guard</a>') + example('Guard')
    );
  });

  test('is not misled by a name the object prototype has', () => {
    const code = example('constructor toString');
    strictEqual(linkCode(code), code);
  });
});

test('linkedTypes and importedNames resolve to pages that exist', () => {
  deepStrictEqual(
    linkedTypes(
      '[`Guard`](../type-aliases/Guard.md) [`Gone`](Gone.md)',
      '@openinf/util/functions/a.md',
      new Map([['@openinf/util/type-aliases/Guard.md', '/g/']])
    ),
    new Map([['Guard', '/g/']])
  );
  deepStrictEqual(
    importedNames(
      "import { a, type B, c } from '@openinf/util';\nimport { a as z } from 'x';",
      new Map([
        ['@openinf/util a', '/a/'],
        ['@openinf/util B', '/b/'],
      ])
    ),
    new Map([
      ['a', '/a/'],
      ['B', '/b/'],
    ])
  );
});

test('linkHeadings and outlineOf agree on a page’s headings', () => {
  const html =
    '<h2 id="methods">Methods</h2><h3 id="run">run()</h3><h3 id="since">Since</h3><h2 id="one">Overload 1 of 2</h2><h3 id="returns">Returns</h3><h2 id="see"><a href="/x/">X</a></h2>';
  const linked = linkHeadings(html);
  match(
    linked,
    /<h3 id="run"><a class="sdk-api-anchor" href="#run">run\(\)<\/a><\/h3>/
  );
  match(linked, /<h2 id="see"><a href="\/x\/">X<\/a><\/h2>/);
  deepStrictEqual(outlineOf(linked), [
    { id: 'methods', text: 'Methods', depth: 1 },
    { id: 'run', text: 'run()', depth: 2 },
    { id: 'since', text: 'Since', depth: 2 },
    { id: 'one', text: 'Overload 1 of 2', depth: 1 },
    { id: 'see', text: 'X', depth: 1 },
  ]);
});

test('outlineOf reads a heading Markdown made focusable', () => {
  deepStrictEqual(outlineOf('<p>x</p><h2 id="a" tabindex="-1">A</h2>'), [
    { id: 'a', text: 'A', depth: 1 },
  ]);
});

test('a heading or a code block that never ends does not slow a page', () => {
  const headings = '<h2 id="">a'.repeat(50_000);
  const blocks = '<pre><code class="language-ts">a'.repeat(50_000);
  const start = performance.now();

  strictEqual(linkHeadings(headings), headings);
  deepStrictEqual(outlineOf(headings), []);
  strictEqual(linkCode(blocks), blocks);
  ok(performance.now() - start < 2000);
});
