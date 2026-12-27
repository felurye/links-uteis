// node --test .github/scripts/check-links.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findProblems } from './apply-changes.mjs';
import { extractUrls, linkKey, unsafeReason } from './check-links.mjs';

test('extrai vários links de texto, Markdown e listas, sem repetir', () => {
  assert.deepEqual(
    extractUrls('Veja https://a.com/x, [b](https://b.com/y) e **https://c.com**.\n- https://pt.wikipedia.org/wiki/Go_(jogo)\n- http://www.a.com/x/?utm_source=z'),
    ['https://a.com/x', 'https://b.com/y', 'https://c.com', 'https://pt.wikipedia.org/wiki/Go_(jogo)'],
  );
  assert.deepEqual(extractUrls('sem link'), []);
});

test('parâmetros que mudam a página não contam como duplicados', () => {
  assert.notEqual(linkKey('https://youtube.com/watch?v=1'), linkKey('https://youtube.com/watch?v=2'));
  assert.equal(linkKey('https://youtube.com/watch?v=1&feature=youtu.be'), linkKey('https://www.youtube.com/watch?v=1'));
});

test('recusa URLs suspeitas', () => {
  for (const url of ['https://google.com@evil.com/', 'https://1.2.3.4/', 'https://[::1]/', 'https://a.com:8443/', 'ftp://a.com/']) {
    assert.ok(unsafeReason(url), url);
  }
  assert.equal(unsafeReason('https://a.com/'), undefined);
});

test('só aceita acréscimos com links aprovados, sem HTML nem Liquid', () => {
  const before = '# Git\n\n### [A](https://a.com)\n';
  const check = (added) => findProblems(before, before + added, ['https://b.com/x']).length;
  assert.equal(check('\n### [B](https://b.com/x)\n\n**Tags:** [Git]\n\n> _Prévia_\n'), 0);
  for (const added of ['### [C](https://c.com)', '<script>alert(1)</script>', '{{ site.x }}', '{% include x %}', '[x](javascript:alert(1))', '[x]: //c.com']) {
    assert.ok(check(added), added);
  }
  assert.ok(findProblems(before, '# Git\n', []).length, 'remoção');
});
