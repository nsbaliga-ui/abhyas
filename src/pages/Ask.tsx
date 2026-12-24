import { useEffect } from 'react';
import { AskBox, QuestionList, markAnswersSeen } from '../components/Ask';
import { getState } from '../lib/store';
import { TopBar } from '../components/ui';

export function AskPage() {
  useEffect(() => () => markAnswersSeen(getState().reports), []);
  return (
    <div style={{ maxWidth: 760 }}>
      <TopBar title="My questions" crumb="Ask anything about your school work" />
      <div className="card section">
        <AskBox />
      </div>
      <h2>Asked so far</h2>
      <QuestionList />
    </div>
  );
}
