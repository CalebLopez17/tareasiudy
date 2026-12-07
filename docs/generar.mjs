import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function existe(p) {
  try { return fs.existsSync(p); } catch { return false; }
}

function encontrar(candidatos, comando) {
  for (const c of candidatos) {
    if (existe(c)) return c;
  }
  return comando; // confiar en el PATH
}

// 1) Generar el Markdown unificado (lee docs/datos-personales.json)
execFileSync(process.execPath, [path.join('docs', 'build-informe.mjs')], { stdio: 'inherit', cwd: root });

// 2) Localizar Pandoc
const pandoc = encontrar(
  [
    path.join(process.env.LOCALAPPDATA || '', 'Pandoc', 'pandoc.exe'),
    'C:\\Program Files\\Pandoc\\pandoc.exe',
  ],
  'pandoc'
);

// 3) DOCX y HTML
execFileSync(pandoc, [
  'docs/informe-final.md', '-o', 'docs/informe-final.docx',
  '--toc', '--toc-depth=3', '--resource-path=docs',
], { stdio: 'inherit', cwd: root });

execFileSync(pandoc, [
  'docs/informe-final.md', '-o', 'docs/informe-final.html',
  '--standalone', '--toc', '--toc-depth=3', '--css=informe.css', '--resource-path=docs',
], { stdio: 'inherit', cwd: root });

// 4) Localizar Edge/Chrome para imprimir PDF
const edge = encontrar(
  [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ],
  null
);

function fileUrl(p) {
  return 'file:///' + path.resolve(root, p).replace(/\\/g, '/');
}

if (edge) {
  const imprimir = (src, out, extra = []) => {
    execFileSync(edge, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer',
      ...extra,
      `--print-to-pdf=${path.resolve(root, out)}`,
      fileUrl(src),
    ], { stdio: 'ignore', cwd: root });
  };
  imprimir('docs/informe-final.html', 'docs/informe-final.pdf');
  // Los diagramas se regeneran solo si existe su HTML fuente; el entregable
  // final conserva unicamente los PDF.
  if (existe('docs/diagrama-gantt.html')) {
    imprimir('docs/diagrama-gantt.html', 'docs/diagrama-gantt.pdf');
  } else {
    console.warn('Se omite diagrama-gantt.pdf: falta docs/diagrama-gantt.html.');
  }
  if (existe('docs/diagrama-er.html')) {
    imprimir('docs/diagrama-er.html', 'docs/diagrama-er.pdf', ['--virtual-time-budget=10000']);
  } else {
    console.warn('Se omite diagrama-er.pdf: falta docs/diagrama-er.html.');
  }
  console.log('PDFs generados con Edge/Chrome.');
} else {
  console.warn('No se encontro Edge/Chrome. Se generaron DOCX y HTML; exporta el PDF manualmente.');
}

console.log('Listo: docs/informe-final.docx, informe-final.html, informe-final.pdf y PDFs de diagramas.');
