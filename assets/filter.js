const input = document.querySelector('#filter');
const status = document.querySelector('#filter-status');
const main = document.querySelector('main');
const areas = [...document.querySelectorAll('.grid a')];

// Minúsculas, sem acento e sem pontuação; o espaço inicial permite casar só começo de palavra ("ia" não acha "tecnologia").
const normalize = (text) =>
  ' ' + text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// Na home, traz os links das páginas de cada área na primeira busca.
let loading;
async function loadAreas() {
  const sections = await Promise.all(areas.map(async (area) => {
    const response = await fetch(area.href);
    if (!response.ok) throw new Error(`${area.href}: ${response.status}`);
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = area.textContent;
    section.append(title, ...page.querySelectorAll('article.card, section > ul'));
    return section;
  }));
  main.append(...sections);
}

async function filter() {
  if (areas.length && input.value.trim()) {
    try {
      await (loading ??= loadAreas());
    } catch {
      loading = undefined;
      status.textContent = 'Não foi possível carregar os links. Tente de novo.';
      return;
    }
  }
  const terms = normalize(input.value).split(' ').filter(Boolean);
  let found = 0;
  for (const item of main.querySelectorAll('article.card, section li, .grid li')) {
    const text = normalize(item.textContent);
    item.hidden = !terms.every((term) => text.includes(' ' + term));
    if (!item.hidden) found++;
  }
  for (const section of main.querySelectorAll('section')) {
    section.hidden = terms.length ? !section.querySelector('article:not([hidden]), li:not([hidden])') : areas.length > 0;
  }
  main.querySelector(':scope > .chips')?.toggleAttribute('hidden', terms.length > 0);
  status.textContent = !terms.length ? '' : found ? `${found} resultado${found > 1 ? 's' : ''}` : 'Nenhum resultado.';
}

input.addEventListener('input', filter);
main.addEventListener('click', ({ target }) => {
  if (!target.matches('.chips button')) return;
  input.value = target.textContent;
  filter();
  input.focus();
});
if (input.value) filter(); // o navegador pode restaurar o texto ao voltar
