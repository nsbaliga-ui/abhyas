// Tables, timelines and simple diagrams for the social science lessons.
// They are plain HTML with classes from styles.css, so they follow light and dark mode and the text size setting.

const b = (s: string) => s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/** A table. The first column is bold. Keep to 2–3 columns so it fits on a phone. */
export const table = (head: string[], rows: string[][]) =>
  `<table class="ltable"><thead><tr>${head.map((h) => `<th>${b(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i ? `<td>${b(c)}</td>` : `<th>${b(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;

/** A vertical timeline: [date, what happened]. */
export const timeline = (rows: [string, string][]) =>
  `<ol class="tline">${rows.map(([d, t]) => `<li><span class="d">${b(d)}</span><span>${b(t)}</span></li>`).join('')}</ol>`;

/** Boxes on top of each other, e.g. layers or levels: [name, note, colour?]. */
export const stack = (rows: [string, string, string?][]) =>
  `<div class="lstack">${rows.map(([n, t, c]) => `<div style="border-left-color:${c ?? 'var(--primary)'}"><strong>${b(n)}</strong><span>${b(t)}</span></div>`).join('')}</div>`;

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
/** A 12-month strip. Each bar lists its month numbers (1–12). */
export const months = (bars: [string, number[], string][]) =>
  `<div class="months"><span></span>${MONTHS.map((m) => `<b>${m}</b>`).join('')}${bars
    .map(([n, on, c]) => `<span>${n}</span>${MONTHS.map((_, i) => `<i${on.includes(i + 1) ? ` style="background:${c}"` : ''}></i>`).join('')}`).join('')}</div>`;
