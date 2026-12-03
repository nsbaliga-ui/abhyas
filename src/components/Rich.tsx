import katex from 'katex';
import { memo, useMemo } from 'react';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(s: string): string {
  // split on $...$ (maths); \$ is a literal dollar
  const parts = s.replace(/\\\$/g, '\u0000').split(/\$([^$]+)\$/g);
  return parts
    .map((p, i) => {
      if (i % 2 === 1) {
        try {
          return katex.renderToString(p, { throwOnError: false, output: 'html' });
        } catch {
          return esc(p);
        }
      }
      return esc(p.replace(/\u0000/g, '$')).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    })
    .join('');
}

/** Renders our small text format: **bold**, $maths$, lines starting "- " become bullet lists. */
export function richHtml(text: string): string {
  const lines = text.split('\n');
  let html = '';
  let inList = false;
  for (const line of lines) {
    if (line.startsWith('- ')) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }
      html += `<li>${inline(line.slice(2))}</li>`;
    } else {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      if (line.trim()) html += `<p>${inline(line)}</p>`;
    }
  }
  if (inList) html += '</ul>';
  return html;
}

export const Rich = memo(function Rich({ text, inline: asInline, className }: { text: string; inline?: boolean; className?: string }) {
  const html = useMemo(() => (asInline ? inline(text) : richHtml(text)), [text, asInline]);
  return asInline ? <span className={className} dangerouslySetInnerHTML={{ __html: html }} /> : <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});
