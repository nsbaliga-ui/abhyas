import { AlertTriangle, CheckCircle2, Lightbulb, Target } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { LessonBlock } from '../types';
import { getTopic, lessonFor, topicHasPractice, unitLabel } from '../content';
import { update, useAppState } from '../lib/store';
import { Rich } from '../components/Rich';
import { Tiler } from '../components/Tiler';
import { TopBar } from '../components/ui';

function Example({ b }: { b: Extract<LessonBlock, { type: 'example' }> }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="card example lesson-block">
      <strong>{b.title}</strong>
      <Rich text={b.problem} />
      <div className="steps">
        {b.steps.slice(0, shown).map((s, i) => (
          <div key={i} className="step"><Rich inline text={s} /></div>
        ))}
      </div>
      <div className="actions" style={{ marginTop: 10 }}>
        {shown < b.steps.length ? (
          <>
            <button className="btn small primary" onClick={() => setShown(shown + 1)}>{shown === 0 ? 'Show first step' : 'Next step'}</button>
            {shown === 0 && <span className="muted small">Try it yourself first!</span>}
            {shown > 0 && <button className="btn small ghost" onClick={() => setShown(b.steps.length)}>Show all</button>}
          </>
        ) : (
          <button className="btn small ghost" onClick={() => setShown(0)}>Hide steps</button>
        )}
      </div>
    </div>
  );
}

export function Block({ b }: { b: LessonBlock }) {
  switch (b.type) {
    case 'text':
      return <div className="card lesson-block"><Rich text={b.text} /></div>;
    case 'example':
      return <Example b={b} />;
    case 'tip':
      return (
        <div className="card tipbox lesson-block">
          <div className="label"><Lightbulb size={16} style={{ verticalAlign: '-3px' }} /> Tip</div>
          <Rich text={b.text} />
        </div>
      );
    case 'mistake':
      return (
        <div className="card mistakebox lesson-block">
          <div className="label"><AlertTriangle size={16} style={{ verticalAlign: '-3px' }} /> Common mistake</div>
          <Rich text={b.text} />
        </div>
      );
    case 'figure':
      return (
        <div className="card figure-block lesson-block">
          <div className="figure" dangerouslySetInnerHTML={{ __html: b.svg }} />
          {b.caption && <div className="cap">{b.caption}</div>}
        </div>
      );
    case 'tiler':
      return <div className="lesson-block"><Tiler /></div>;
  }
}

export function Lesson() {
  const { topicId } = useParams();
  const s = useAppState();
  const t = getTopic(topicId!);
  const blocks = lessonFor(topicId!);
  if (!t || !blocks) return <div className="empty">Lesson not found.</div>;
  const read = !!s.lessonsRead[t.topic.id];

  return (
    <div style={{ maxWidth: 760 }}>
      <TopBar back={`/unit/${t.unit.id}`} title={`${t.topic.code !== 'P3' ? t.topic.code + ' ' : ''}${t.topic.title}`} crumb={`${unitLabel(t.unit)} · ${t.unit.title}`} />
      {blocks.map((b, i) => <Block key={i} b={b} />)}
      <div className="card lesson-block center">
        <p style={{ fontWeight: 700 }}>Finished reading?</p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          {!read && (
            <button className="btn" onClick={() => update((st) => { st.lessonsRead[t.topic.id] = Date.now(); })}>
              <CheckCircle2 size={18} /> Mark as read
            </button>
          )}
          {topicHasPractice(t.topic.id, s.customQuestions) && (
            <Link to={`/practice/topic/${t.topic.id}`} className="btn primary big" onClick={() => !read && update((st) => { st.lessonsRead[t.topic.id] = Date.now(); })}>
              <Target size={20} /> Practise this topic
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
