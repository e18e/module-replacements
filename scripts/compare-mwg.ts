import {readFileSync, readdirSync} from 'node:fs';
import {join, dirname, basename, sep} from 'node:path';
import {features} from 'web-features';
import type {ManifestModule} from '../src/types.js';

// Legacy APIs without a Baseline date can look like emerging features.
const excludedReplacements = ['String.prototype.substr'];

// Show the specific method covered by the matching guide.
const guideDisplayNames = new Map<string, string>([
  ['ClipboardAPI', 'navigator.clipboard.writeText']
]);

// Shared labels group related replacements into one proposed guidance topic.
const guidanceGapNames = new Map<string, string>([
  ['unicodeClassEscape', 'RGI_Emoji with the RegExp v flag'],
  ['Array.prototype.at', 'Array and String .at()'],
  ['String.prototype.at', 'Array and String .at()'],
  ['class_field_arrow_functions', 'Arrow functions in class fields'],
  ['CompressionStream', 'CompressionStream and DecompressionStream']
]);

function featureStatus(id: string | undefined) {
  const feature = id ? features[id] : undefined;
  return feature?.kind === 'feature' ? feature.status : undefined;
}

const rootPath = process.argv[2] ?? '../modern-web-guidance-src';
const guidesPath = join(rootPath, 'guides');
const featureIndex = new Map<string, string[]>();
const guidanceBodies = new Map<string, string>();
for (const file of readdirSync(guidesPath, {
  recursive: true,
  encoding: 'utf8'
}).sort()) {
  if (basename(file) !== 'guide.md') {
    continue;
  }
  const [, header, body] =
    readFileSync(join(guidesPath, file), 'utf8').match(
      /^---\r?\n(.*?)\r?\n---\r?\n(.*)$/s
    ) ?? [];
  if (!body?.trim() || /^draft:/m.test(header)) {
    continue;
  }
  const guide = dirname(file).split(sep).join('/');
  guidanceBodies.set(guide, body);
  // MWG currently uses one unquoted ID per line.
  const list = (header + '\n').match(
    /^web-feature-ids:[ \t]*\n((?:[ \t]*- .+\n?)+)/m
  );
  for (const line of list?.[1].trim().split('\n') ?? []) {
    const id = line.trim().slice(2).trim();
    if (!featureIndex.has(id)) {
      featureIndex.set(id, []);
    }
    featureIndex.get(id)!.push(guide);
  }
}
const pages = new Map<string, Set<string>>();
const gaps = new Map<string, Set<string>>();
const cutoff = 2022;

// Basically exclude some special cases that cause false positives
function isGuideRelevantToReplacement(
  id: string,
  page: string | undefined,
  guide: string
): boolean {
  if (id === 'Temporal' && guide.startsWith('js/')) {
    if (page === 'moment') {
      return guide === 'js/capture-location-agnostic-data';
    }
    if (page === 'timezone-support') {
      return guide === 'js/coordinate-global-events';
    }
  }
  if (id === 'ClipboardAPI' && guide === 'ui-components/toolbar') {
    return false;
  }
  if (id === 'URL' && guide === 'js/js') {
    return false;
  }
  if (
    id === 'fetch' &&
    guide === 'performance/deprioritize-background-fetches'
  ) {
    return false;
  }
  if (id === 'Math.f16round' || id === 'crypto.randomUUID') {
    return guidanceBodies.get(guide)?.includes(id) ?? false;
  }
  if (
    id.startsWith('crypto') &&
    id !== 'crypto.subtle' &&
    ['security/client-side-encryption', 'security/digital-signatures'].includes(
      guide
    )
  ) {
    return false;
  }
  return true;
}

function addGuidanceGap(
  task: string,
  packages: string[],
  support: {baseline_low_date?: string} | undefined
): void {
  const year = support?.baseline_low_date?.slice(0, 4);
  if (year && Number(year) < cutoff) {
    return;
  }
  if (!gaps.has(task)) {
    gaps.set(task, new Set());
  }
  for (const name of packages) gaps.get(task)!.add(name);
}

const code = (value: string) => '`' + value + '`';

for (const manifest of readdirSync('manifests')
  .filter((file) => file.endsWith('.json'))
  .sort()) {
  const {replacements, mappings}: ManifestModule = JSON.parse(
    readFileSync(join('manifests', manifest), 'utf8')
  );
  for (const entry of Object.values(replacements)) {
    if (
      entry.type !== 'native' ||
      (!entry.webFeatureId &&
        (typeof entry.url === 'string' || entry.url.type !== 'mdn'))
    ) {
      continue;
    }
    const matches = Object.values(mappings).filter((m) =>
      m.replacements.includes(entry.id)
    );
    const {featureId, compatKey} = entry.webFeatureId ?? {};
    const status = featureStatus(featureId);
    const support =
      (compatKey ? status?.by_compat_key?.[compatKey] : undefined) ?? status;
    if (!matches.length || excludedReplacements.includes(entry.id)) {
      continue;
    }
    const id = entry.id;
    const candidates = featureId ? (featureIndex.get(featureId) ?? []) : [];
    const packages = matches.map((m) => m.moduleName);
    for (const mapping of matches) {
      if (typeof mapping.url === 'string' || mapping.url?.type !== 'e18e') {
        continue;
      }
      const page = mapping.url.id;
      const file = 'docs/modules/' + page + '.md';
      const text = readFileSync(file, 'utf8');
      for (const guide of candidates) {
        if (
          !isGuideRelevantToReplacement(id, page, guide) ||
          text.includes('/guides/' + guide + '/') ||
          text.includes('/guides/' + guide + '.md')
        ) {
          continue;
        }
        if (!pages.has(file)) {
          pages.set(file, new Set());
        }
        const api = guideDisplayNames.get(id) ?? id;
        pages
          .get(file)!
          .add(
            '  - ' +
              code(api) +
              ' - [' +
              guide +
              '](https://github.com/GoogleChrome/modern-web-guidance-src/blob/main/guides/' +
              guide +
              '/guide.md)'
          );
      }
    }

    // The guidance for the clipboard API only covers copying today
    if (
      id === 'ClipboardAPI' &&
      !candidates.some((g) => guidanceBodies.get(g)?.includes('readText('))
    ) {
      addGuidanceGap(
        'navigator.clipboard.readText',
        ['clipboardy'],
        status?.by_compat_key?.['api.Clipboard.readText']
      );
    }
    // The guidance for Temporal doesn't cover timezones yet
    if (
      id === 'Temporal' &&
      matches.some((m) => m.moduleName === 'timezone-support') &&
      ![...guidanceBodies.values()].some((body) =>
        /supportedValuesOf\(['"]timeZone/.test(body)
      )
    ) {
      addGuidanceGap(
        'Intl.supportedValuesOf("timeZone")',
        ['timezone-support'],
        featureStatus('intl')?.by_compat_key?.[
          'javascript.builtins.Intl.supportedValuesOf'
        ]
      );
    }
    // The guidance for Object.hasOwn exists in the js/js guide but doesn't
    // declare it
    if (
      id === 'Object.hasOwn' &&
      guidanceBodies.get('js/js')?.includes('Object.hasOwn(')
    ) {
      continue;
    }
    if (
      candidates.some((guide) =>
        isGuideRelevantToReplacement(id, undefined, guide)
      )
    ) {
      continue;
    }
    const task = guidanceGapNames.get(id) ?? id;
    addGuidanceGap(task, packages, support);
  }
}

const report = ['## Possible additions to module-replacements', ''];
for (const file of [...pages.keys()].sort()) {
  report.push(
    '- [' +
      file +
      '](https://github.com/e18e/module-replacements/blob/main/' +
      file +
      ')',
    ...pages.get(file)!
  );
}
if (!pages.size) {
  report.push('No link candidates found.');
}
report.push('', '## Possible additions to MWG', '');
for (const task of [...gaps.keys()].sort()) {
  report.push(
    '- ' + code(task) + ' - ' + [...gaps.get(task)!].sort().map(code).join(', ')
  );
}
if (!gaps.size) {
  report.push('No gaps found.');
}
console.log(report.join('\n'));
