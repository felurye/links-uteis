# Links Úteis

Links de tecnologia e programação organizados por área. O GitHub Pages publica o repositório com Jekyll a cada push na `main`: https://felurye.github.io/links-uteis/

## Estrutura

- `areas/*.md`: os links, com um arquivo por área. Todo `.md` nessa pasta vira uma página e aparece na página inicial.
- `index.html`, `_layouts/default.html`, `assets/`: página inicial, layout, estilos e busca.
- `_config.yml`: mantém os endereços sem a pasta (`/java.html`) e deixa fora do site os arquivos de instruções para agentes.
- `.github/workflows/link-curator.yml` e `.github/scripts/`: validam os links de uma issue com a label `add-link` e abrem um pull request.

## Regras

- Para adicionar, revisar ou organizar links, siga `.agents/skills/link-curator/SKILL.md`.
- Escreva conteúdo, textos do site e documentação em português do Brasil.
- Os arquivos de `areas/` devem continuar legíveis como Markdown puro: sem front matter, HTML ou Liquid. A apresentação fica no layout.
- O layout depende do formato das recomendações (`##` para seção, `###` para link, `**Tags:** [a, b]`, `**Previa:**`). Ao mudar o formato, ajuste também o layout, a skill e `.github/TEMPLATE.md`.
- Renomear um arquivo de `areas/` muda o endereço público da página.
- Links externos do site abrem em nova aba.
- O site não tem build nem dependências para instalar. Mantenha assim.
- Commits em inglês, no formato Conventional Commits.

## Testes

Ao mudar `.github/scripts/`, rode com Node 24:

```bash
node --test .github/scripts/check-links.test.mjs
```
