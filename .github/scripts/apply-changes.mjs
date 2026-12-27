// Copia para o repositório só os .md de areas/ editados pelo Copilot, depois de conferir o conteúdo.
// Uso: node apply-changes.mjs <cópia editada> <approved.json>
import { existsSync, lstatSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { extractUrls, linkKey } from './check-links.mjs';

export function findProblems(before, after, approved) {
  const problems = [];
  const allowed = new Set([...extractUrls(before), ...approved].map(linkKey));
  const current = new Set(extractUrls(after).map(linkKey));
  for (const url of extractUrls(after)) if (!allowed.has(linkKey(url))) problems.push(`link não validado: ${url}`);
  for (const url of extractUrls(before)) if (!current.has(linkKey(url))) problems.push(`link existente removido: ${url}`);

  const oldLines = new Set(before.split(/\r?\n/));
  for (const line of after.split(/\r?\n/).filter((l) => !oldLines.has(l))) {
    // O .md vira página no GitHub Pages: HTML e Liquid novos rodariam no site.
    if (/<[a-z!/?]|\{[{%]/i.test(line)) problems.push(`HTML ou Liquid não permitido: ${line}`);
    if (/\]\((?!https:\/\/)|^\s*\[[^\]]+\]:/i.test(line)) problems.push(`link fora do padrão: ${line}`);
  }
  return problems;
}

function main([workDir, approvedFile]) {
  const approved = JSON.parse(readFileSync(approvedFile, 'utf8')).map((link) => link.url);
  const changes = [];
  const problems = [];
  for (const name of readdirSync(join(workDir, 'areas')).filter((f) => f.endsWith('.md'))) {
    const file = `areas/${name}`;
    if (!lstatSync(join(workDir, file)).isFile()) continue;
    const before = existsSync(file) ? readFileSync(file, 'utf8') : '';
    const after = readFileSync(join(workDir, file), 'utf8');
    if (before === after) continue;
    changes.push([file, after]);
    problems.push(...findProblems(before, after, approved).map((problem) => `${file}: ${problem}`));
  }
  if (problems.length) {
    for (const problem of problems) console.log(`::error::${problem}`);
    process.exit(1);
  }
  for (const [file, content] of changes) writeFileSync(file, content);
  console.log(`${changes.length} arquivo(s) alterado(s)`);
}

if (process.argv[1] === import.meta.filename) main(process.argv.slice(2));
