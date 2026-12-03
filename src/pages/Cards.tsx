import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { UNITS, cardsFor, getUnit, unitLabel } from '../content';
import { Rich } from '../components/Rich';
import { TopBar } from '../components/ui';

export function Cards() {
  const { unitId } = useParams();
  const u = getUnit(unitId!);
  const cards = cardsFor(unitId!);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const withCards = UNITS.filter((x) => cardsFor(x.id).length > 0);

  const toggle = (i: number) => {
    const n = new Set(flipped);
    n.has(i) ? n.delete(i) : n.add(i);
    setFlipped(n);
  };

  return (
    <div>
      <TopBar back={u ? `/unit/${u.id}` : '/'} title="Revision cards" crumb={u ? `${unitLabel(u)} · ${u.title}` : ''} />
      <div className="row" style={{ marginBottom: 14 }}>
        {withCards.map((x) => (
          <Link key={x.id} to={`/cards/${x.id}`} className={`btn small ${x.id === unitId ? 'primary' : ''}`}>{x.kind === 'skills' ? 'A&R' : unitLabel(x)}</Link>
        ))}
        <span className="spacer" />
        <button className="btn small" onClick={() => setFlipped(flipped.size === cards.length ? new Set() : new Set(cards.map((_, i) => i)))}>
          {flipped.size === cards.length ? 'Hide all' : 'Show all'}
        </button>
      </div>
      <p className="muted small">Tap a card to flip it. Try to remember the answer first!</p>
      <div className="grid two">
        {cards.map((c, i) => (
          <div key={i} className={`flash ${flipped.has(i) ? 'flipped' : ''}`} onClick={() => toggle(i)} role="button" aria-pressed={flipped.has(i)}>
            <div className="inner">
              <div className="face front"><Rich text={c.front} /></div>
              <div className="face back"><Rich text={c.back} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
