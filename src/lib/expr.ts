/**
 * Tiny, safe expression evaluator for answers like "3n + 2", "2(x + 3)", "28 - 3n".
 * Supports + - * / ^, brackets, decimals and implied multiplication (3n, 2(x+1), (n+1)(n+2)).
 */
type Tok = { t: 'num'; v: number } | { t: 'var'; v: string } | { t: 'op'; v: string };

function tokenize(src: string): Tok[] | null {
  const s = src
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, '');
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) return null;
      out.push({ t: 'num', v });
      i = j;
    } else if (/[a-zA-Z]/.test(c)) {
      out.push({ t: 'var', v: c.toLowerCase() });
      i++;
    } else if ('+-*/^()'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
    } else return null;
  }
  // insert implied multiplication
  const res: Tok[] = [];
  for (const tok of out) {
    const prev = res[res.length - 1];
    const prevEndsValue = prev && (prev.t === 'num' || prev.t === 'var' || (prev.t === 'op' && prev.v === ')'));
    const curStartsValue = tok.t === 'num' || tok.t === 'var' || (tok.t === 'op' && tok.v === '(');
    if (prevEndsValue && curStartsValue) res.push({ t: 'op', v: '*' });
    res.push(tok);
  }
  return res;
}

/** Compile into a function of the variables; returns null if the text cannot be read. */
export function compile(src: string): ((vars: Record<string, number>) => number) | null {
  const toks: Tok[] | null = tokenize(src);
  if (!toks || toks.length === 0) return null;
  const T: Tok[] = toks;
  let p = 0;
  const peek = (): Tok | undefined => T[p];
  const isOp = (v: string) => peek()?.t === 'op' && peek()!.v === v;

  type Node = (vars: Record<string, number>) => number;
  function expr(): Node | null {
    let left = term();
    if (!left) return null;
    while (isOp('+') || isOp('-')) {
      const op = T[p++].v;
      const right = term();
      if (!right) return null;
      const l: Node = left;
      left = op === '+' ? (v) => l(v) + right(v) : (v) => l(v) - right(v);
    }
    return left;
  }
  function term(): Node | null {
    let left = power();
    if (!left) return null;
    while (isOp('*') || isOp('/')) {
      const op = T[p++].v;
      const right = power();
      if (!right) return null;
      const l: Node = left;
      left = op === '*' ? (v) => l(v) * right(v) : (v) => l(v) / right(v);
    }
    return left;
  }
  function power(): Node | null {
    const base = unary();
    if (!base) return null;
    if (isOp('^')) {
      p++;
      const ex = power();
      if (!ex) return null;
      return (v) => Math.pow(base(v), ex(v));
    }
    return base;
  }
  function unary(): Node | null {
    if (isOp('-')) {
      p++;
      const u = unary();
      return u ? (v) => -u(v) : null;
    }
    if (isOp('+')) {
      p++;
      return unary();
    }
    return atom();
  }
  function atom(): Node | null {
    const tok = peek();
    if (!tok) return null;
    if (tok.t === 'num') {
      p++;
      return () => tok.v;
    }
    if (tok.t === 'var') {
      p++;
      return (v) => (tok.v in v ? v[tok.v] : NaN);
    }
    if (tok.v === '(') {
      p++;
      const e = expr();
      if (!e || !isOp(')')) return null;
      p++;
      return e;
    }
    return null;
  }
  const root = expr();
  if (!root || p !== T.length) return null;
  return root;
}

/** True when two expressions in `variable` give the same value for several test values. */
export function sameExpression(a: string, b: string, variable: string): boolean {
  const fa = compile(a), fb = compile(b);
  if (!fa || !fb) return false;
  for (const val of [0, 1, 2, 3, 5, 7.5, 11, -4]) {
    const va = fa({ [variable]: val });
    const vb = fb({ [variable]: val });
    if (!Number.isFinite(va) || !Number.isFinite(vb)) return false;
    if (Math.abs(va - vb) > 1e-9 * Math.max(1, Math.abs(va))) return false;
  }
  return true;
}
