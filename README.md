<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo/simbolo-fundo-escuro.svg">
  <img src="assets/logo/simbolo-cor.svg" alt="" width="96" height="96">
</picture>

# Links Úteis

Artigos, vídeos, cursos, livros e ferramentas de tecnologia e programação, organizados por área.

**[Acessar o site](https://felurye.github.io/links-uteis/)**, com busca por título, tag ou texto, ou navegue pelos arquivos na pasta [`areas/`](areas/).

## Como contribuir

**Por issue:** [abra uma issue](https://github.com/felurye/links-uteis/issues/new) com os links que quer sugerir. Pode ser mais de um (até 10 por issue). Quando a label `add-link` é aplicada, os links são validados, o Copilot escreve as recomendações e um pull request é aberto para revisão.

**Por pull request:**

1. Confira se o link já não está no repositório.
2. Adicione a recomendação no arquivo da área, em [`areas/`](areas/), dentro da seção certa (Artigos/Tutoriais, Cursos etc.), seguindo o formato abaixo.
3. Prefira links oficiais ou de fontes reconhecidas.

```markdown
### [Curso de CSS Moderno](https://exemplo.com/css)

**Tags:** [CSS, Front-end, Curso]
**Nível:** Iniciante
**Gratuito:** Sim
**Data:** 2026-03-15

**Previa:**

> _Curso completo sobre CSS, abordando layouts responsivos, flexbox e grid._
```

O [template](.github/TEMPLATE.md) traz todas as seções prontas para copiar.

**Área nova:** crie um `nome-da-area.md` em `areas/`, com o título na primeira linha (ex: `# 🦀 Rust`). Ela aparece no site automaticamente.

## Como o site funciona

O GitHub Pages converte os `.md` de `areas/` com Jekyll a cada push na `main`, sem build nem dependências para instalar.

| Arquivo | Função |
| --- | --- |
| `areas/` | Os links, com um arquivo por área |
| `_config.yml` | Mantém os endereços do site sem a pasta `areas/` e deixa os arquivos para agentes fora do site |
| `index.html` | Página inicial com a lista de áreas |
| `_layouts/default.html` | Estrutura das páginas e dos cards |
| `assets/` | Estilos e filtro de busca |
| `AGENTS.md` | Instruções do projeto para agentes de IA (`CLAUDE.md` aponta para ele) |
| `.agents/skills/link-curator/SKILL.md` | Regras para agentes de IA adicionarem links |
| `.github/workflows/link-curator.yml` | Valida os links da issue e abre o pull request (requisitos no início do arquivo) |
