import { AlertTriangle, CheckCircle2, Lightbulb, Target } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { LessonBlock } from '../types';
import { getTopic, lessonFor, topicHasPractice, unitLabel } from '../content';
import { update, useAppState } from '../lib/store';
import { Rich } from '../components/Rich';
import { Tiler } from '../components/Tiler';
import { TopBar } from '../components/ui';
import { Speak, speakLangFor } from '../components/Speak';
import type { SpeakLang } from '../lib/speak';

/** Voice for the 🔊 on every lesson block: Maths and Hindi. Marathi lessons place their own buttons. */
export const blockVoice = (topicId: string): SpeakLang | undefined => {
  const l = speakLangFor(topicId);
  return l === 'en' || l === 'hi' ? l : undefined;
};
import { ReportButton, lessonTarget } from '../components/Report';
import { AskButton } from '../components/Ask';

function Example({ b, say }: { b: Extract<LessonBlock, { type: 'example' }>; say?: SpeakLang }) {
  const [shown, setShown] = useState(0);
  return (
    <div className="card example lesson-block">
      <div className="prompt-row"><strong style={{ flex: 1 }}>{b.title}</strong>{say && <Speak lang={say} text={[b.title, b.problem, ...b.steps.slice(0, shown)].join('. ')} />}</div>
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

export function QA({ b, say = 'mr' }: { b: Extract<LessonBlock, { type: 'qa' }>; say?: SpeakLang }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div className="card lesson-block">
      {b.title && <h3 style={{ marginTop: 0 }}>{b.title}</h3>}
      <p className="small muted" style={{ marginTop: 0 }}>Try to answer in your notebook first, then tap to see a model answer.</p>
      {b.items.map((it, i) => (
        <div key={i} className="qa-item">
          <div className="prompt-row"><Rich className="lang-mr" text={`**${i + 1}.** ${it.q}`} /><Speak lang={say} text={it.q} /></div>
          {open[i] ? (
            <div className="qa-a">
              <div className="prompt-row"><Rich className="lang-mr" text={it.a} /><Speak lang={say} text={it.a} /></div>
              {it.en && <Rich className="lang-en" text={it.en} />}
            </div>
          ) : (
            <button className="btn small" onClick={() => setOpen({ ...open, [i]: true })}>Show model answer</button>
          )}
        </div>
      ))}
    </div>
  );
}

/** say: show 🔊 read-aloud buttons on every block in this voice (Maths: en, Hindi: hi). Marathi blocks have their own. */
export function Block({ b, say }: { b: LessonBlock; say?: SpeakLang }) {
  switch (b.type) {
    case 'text':
      return <div className="card lesson-block">{say ? <div className="prompt-row"><Rich className={`prompt ${say === 'hi' ? 'lang-mr' : ''}`} text={b.text} /><Speak lang={say} text={b.text} /></div> : <Rich text={b.text} />}</div>;
    case 'example':
      return <Example b={b} say={say} />;
    case 'tip':
      return (
        <div className="card tipbox lesson-block">
          <div className="label prompt-row"><span style={{ flex: 1 }}><Lightbulb size={16} style={{ verticalAlign: '-3px' }} /> Tip</span>{say && <Speak lang={say} text={say === 'en' ? `Tip. ${b.text}` : b.text} />}</div>
          <Rich text={b.text} />
        </div>
      );
    case 'mistake':
      return (
        <div className="card mistakebox lesson-block">
          <div className="label prompt-row"><span style={{ flex: 1 }}><AlertTriangle size={16} style={{ verticalAlign: '-3px' }} /> Common mistake</span>{say && <Speak lang={say} text={say === 'en' ? `Common mistake. ${b.text}` : b.text} />}</div>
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
    case 'vocab':
      return (
        <div className="card lesson-block">
          <h3 style={{ marginTop: 0 }}>{b.title ?? 'शब्दार्थ — Word meanings'}</h3>
          <div className="vocab">
            {b.words.map((w) => (
              <div key={w.mr} className="vocab-item">
                <div style={{ flex: 1 }}>
                  <div className="w">{w.mr}</div>
                  {w.mrm && <div className="lang-mr" style={{ fontSize: '0.95rem' }}>{w.mrm}</div>}
                  <div className="m">{w.en}</div>
                </div>
                <Speak lang={say ?? 'mr'} text={w.mr} />
              </div>
            ))}
          </div>
        </div>
      );
    case 'bi':
      return (
        <div className="card lesson-block">
          {b.title && <h3 style={{ marginTop: 0 }}>{b.title}</h3>}
          <div className="bi">
            <div>
              <div className="prompt-row"><Rich className="lang-mr" text={b.mr} /><Speak lang={say ?? 'mr'} text={b.mr} /></div>
            </div>
            <Rich className="lang-en" text={b.en} />
          </div>
        </div>
      );
    case 'qa':
      return <QA b={b} say={say ?? 'mr'} />;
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
      <TopBar back={`/unit/${t.unit.id}`} title={`${t.topic.code !== 'P3' && !t.topic.title.startsWith(t.topic.code) ? t.topic.code + ' ' : ''}${t.topic.title}`} crumb={`${unitLabel(t.unit)} · ${t.unit.title}`} />
      {blocks.map((b, i) => <Block key={i} b={b} say={blockVoice(t.topic.id)} />)}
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
        <p className="small muted" style={{ marginTop: 14, marginBottom: 4 }}>A question about this lesson, or something wrong in it?</p>
        <div className="actions" style={{ justifyContent: 'center', marginTop: 0 }}>
          <AskButton target={lessonTarget(t.topic.id, `${unitLabel(t.unit)} · ${t.topic.title}`)} label="Ask a question" className="btn small" />
          <ReportButton target={lessonTarget(t.topic.id, `${unitLabel(t.unit)} · ${t.topic.title}`)} label="Report a mistake" className="btn small" />
        </div>
      </div>
    </div>
  );
}
