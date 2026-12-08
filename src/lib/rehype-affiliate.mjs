// 1) Turns {{aff:product-id}} into an affiliate link from src/data/affiliates.json.
// 2) Removes editorial placeholder boxes ([YOUR TEST], [EMAIL CAPTURE] ...) so they never go live.
// 3) Replaces the [CALCULATOR EMBED] box with the calculator mount point.
import { readFileSync } from 'node:fs';

const affiliates = JSON.parse(readFileSync(new URL('../data/affiliates.json', import.meta.url), 'utf8'));
const TOKEN = /\{\{aff:([a-z0-9-]+)\}\}/g;
const HIDE = ['[YOUR', '[EMAIL CAPTURE]', '[LEAD-GEN BOX]'];

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function affLink(id) {
  const a = affiliates[id];
  if (!a) throw new Error(`Unknown affiliate id "${id}". Add it to src/data/affiliates.json`);
  return {
    type: 'element',
    tagName: 'a',
    properties: {
      href: a.url || a.fallback,
      className: ['aff'],
      rel: ['sponsored', 'nofollow', 'noopener'],
      target: '_blank',
      dataAff: id,
    },
    children: [{ type: 'text', value: `${a.name} ` }, { type: 'element', tagName: 'span', properties: { className: ['aff-cta'] }, children: [{ type: 'text', value: 'Check price' }] }],
  };
}

function walk(node) {
  if (!node.children) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'element' && child.tagName === 'blockquote') {
      const t = textOf(child).trim();
      if (t.startsWith('[CALCULATOR EMBED]')) {
        out.push({ type: 'element', tagName: 'div', properties: { id: 'calculator-mount' }, children: [] });
        continue;
      }
      if (HIDE.some((h) => t.startsWith(h))) continue;
    }
    if (child.type === 'text' && TOKEN.test(child.value)) {
      TOKEN.lastIndex = 0;
      let last = 0, m;
      while ((m = TOKEN.exec(child.value))) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        out.push(affLink(m[1]));
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
      continue;
    }
    walk(child);
    out.push(child);
  }
  node.children = out;
}

export default function rehypeAffiliate() {
  return (tree) => walk(tree);
}
