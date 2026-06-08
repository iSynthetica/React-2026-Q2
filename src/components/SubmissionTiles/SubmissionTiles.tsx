import { useEffect } from 'react';
import {
  useFormSubmissionsStore,
  useHighlightedSubmissionId,
  useSubmissions,
} from '../../store/formSubmissionsStore';
import SubmissionTile from '../SubmissionTile/SubmissionTile';
import './SubmissionTiles.css';

const HIGHLIGHT_DURATION_MS = 3000;

function SubmissionTiles() {
  const submissions = useSubmissions();
  const highlightedId = useHighlightedSubmissionId();
  const clearHighlight = useFormSubmissionsStore(
    (state) => state.clearHighlight
  );

  useEffect(() => {
    if (!highlightedId) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      clearHighlight();
    }, HIGHLIGHT_DURATION_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [highlightedId, clearHighlight]);

  if (submissions.length === 0) {
    return (
      <p className="submission-tiles__empty" role="status">
        No submissions yet.
      </p>
    );
  }

  return (
    <div className="submission-tiles">
      {submissions.map((submission) => (
        <SubmissionTile
          key={submission.id}
          submission={submission}
          isHighlighted={submission.id === highlightedId}
        />
      ))}
    </div>
  );
}

export default SubmissionTiles;
